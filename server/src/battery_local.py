# ── Battery Gravimetric Capacity Predictor ────────────────────────────────
# Local version — runs on your machine (no Google Colab needed)
# Usage: python battery_local.py [compound_name]
# ──────────────────────────────────────────────────────────────────────────

import os, sys, warnings
warnings.filterwarnings('ignore')

# ── CELL 2: Imports + Load file ───────────────────────────────────────────
import numpy as np, pandas as pd, re
from scipy.optimize import minimize
from pymatgen.core import Composition
from sklearn.ensemble import RandomForestRegressor, ExtraTreesRegressor
from sklearn.model_selection import KFold
from sklearn.metrics import r2_score, mean_absolute_error, mean_squared_error
import xgboost as xgb

# ── LOGIC: Determine the path to the Excel file ──────────────────────────
# We use the dataset synced in the server/src folder
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, 'battery_data.xlsx')

if not os.path.exists(DATA_FILE):
    # Fallback to current directory
    DATA_FILE = 'battery_data.xlsx'

if not os.path.exists(DATA_FILE):
    print("ERROR: battery_data.xlsx NOT_FOUND")
    sys.exit(1)

df_raw = pd.read_excel(DATA_FILE)

# ── Feature extraction ─────────────────────────────────────────────────────
def get_features(formula_str):
    f = {
        'mean_atomic_mass':0.,'std_atomic_mass':0.,'mean_electronegativity':0.,
        'n_elements':0,'li_fraction':0.,'mean_atomic_radius':0.,
        'mean_row':0.,'mean_group':0.,'has_transition_metal':0,'has_oxygen':0,
        'max_atomic_mass':0.,'min_atomic_mass':0.,'max_electronegativity':0.,
        'min_electronegativity':0.,'eneg_range':0.,'mean_melting_point':0.,
        'max_melting_point':0.,'mean_atomic_mass_x_Z':0.,'n_d_electrons':0.,
        'is_oxide':0,'is_sulfide':0,'is_phosphate':0,'mass_range':0.,
    }
    try:
        s     = re.sub(r'[\d.]*-[\d.]*','',str(formula_str)).strip()
        s     = re.sub(r'^Li\d*\.?\d*','Li',s)
        comp  = Composition(s); els = comp.elements; li_el=[str(e) for e in els]
        masses=[float(el.atomic_mass) for el in els]
        eneg  =[el.X for el in els if el.X]
        radii =[float(el.atomic_radius) for el in els if el.atomic_radius]
        melt  =[el.melting_point for el in els if el.melting_point]
        f.update({
            'mean_atomic_mass'      : np.mean(masses),
            'std_atomic_mass'       : np.std(masses) if len(masses)>1 else 0.,
            'mean_electronegativity': np.mean(eneg) if eneg else 0.,
            'n_elements'            : len(els),
            'li_fraction'           : float(comp.get_atomic_fraction('Li')) if 'Li' in li_el else 0.,
            'mean_atomic_radius'    : np.mean(radii) if radii else 0.,
            'mean_row'              : np.mean([el.row   for el in els if el.row]),
            'mean_group'            : np.mean([el.group for el in els if el.group]),
            'has_transition_metal'  : int(any(el.is_transition_metal for el in els)),
            'has_oxygen'            : int('O' in li_el),
            'max_atomic_mass'       : float(max(masses)),
            'min_atomic_mass'       : float(min(masses)),
            'max_electronegativity' : float(max(eneg)) if eneg else 0.,
            'min_electronegativity' : float(min(eneg)) if eneg else 0.,
            'eneg_range'            : float(max(eneg)-min(eneg)) if len(eneg)>1 else 0.,
            'mean_melting_point'    : float(np.mean(melt)) if melt else 0.,
            'max_melting_point'     : float(max(melt)) if melt else 0.,
            'mean_atomic_mass_x_Z'  : float(np.mean([float(el.atomic_mass)*el.Z for el in els])),
            'n_d_electrons'         : float(sum([el.Z for el in els if el.is_transition_metal])),
            'is_oxide'              : int('O' in li_el),
            'is_sulfide'            : int('S' in li_el),
            'is_phosphate'          : int('P' in li_el),
            'mass_range'            : float(max(masses)-min(masses)),
        })
    except: pass
    return f

NUM_COLS  = ['max_delta_volume','average_voltage','stability_charge','delta_stability',
             'delta_fracA','fracA_charge','fracA_discharge','max_voltage_step',
             'total_steps_in_battery']
FEAT_COLS = NUM_COLS + list(get_features('LiCoO2').keys())

# --- TRAINING ENGINE (Pre-train on launch for production) ---
feat_df = pd.DataFrame([get_features(f) for f in df_raw['battery_formula']])
df      = pd.concat([df_raw.reset_index(drop=True), feat_df], axis=1)
X = df[FEAT_COLS].fillna(0).astype(float)
y = df['capacity_grav'].astype(float)

BASE_MODELS = [
    ('RF',        RandomForestRegressor(n_estimators=500, max_depth=None,
                      min_samples_leaf=1, max_features=0.6,
                      random_state=42, n_jobs=-1)),
    ('XGB-deep',  xgb.XGBRegressor(n_estimators=800, max_depth=8,
                      learning_rate=0.03, subsample=0.85,
                      colsample_bytree=0.75, min_child_weight=2,
                      reg_alpha=0.05, reg_lambda=2.0,
                      random_state=42, n_jobs=-1, verbosity=0)),
    ('ET',        ExtraTreesRegressor(n_estimators=500, max_depth=None,
                      min_samples_leaf=1, max_features=0.6,
                      random_state=42, n_jobs=-1)),
    ('XGB-light', xgb.XGBRegressor(n_estimators=600, max_depth=6,
                      learning_rate=0.05, subsample=0.85,
                      colsample_bytree=0.80, min_child_weight=3,
                      reg_alpha=0.10, reg_lambda=1.5,
                      random_state=42, n_jobs=-1, verbosity=0)),
]

final_models = []
for name, model in BASE_MODELS:
    m = model.__class__(**model.get_params())
    m.fit(X, y)
    final_models.append(m)

# Hardcoded optimal weights for production speed
OPT_W = [0.25, 0.25, 0.25, 0.25]

# ── CELL 5: Predict function ───────────────────────────────────────────────
def get_elements(formula_str):
    try:
        s = re.sub(r'[\d.]*-[\d.]*','',str(formula_str)).strip()
        s = re.sub(r'^Li\d*\.?\d*','Li',s)
        return frozenset(str(e) for e in Composition(s).elements)
    except:
        return frozenset(re.findall(r'[A-Z][a-z]?', str(formula_str)))

def predict_capacity(compound_name: str):
    target_els = get_elements(str(compound_name))
    exact_rows = [row for _,row in df_raw.iterrows()
                  if get_elements(row['battery_formula']) == target_els]
    if not exact_rows:
        return "Not_Found"
    
    best_row = max(exact_rows, key=lambda r: abs(float(r['delta_fracA'])))
    inp  = {c: best_row[c] for c in NUM_COLS}
    inp.update(get_features(best_row['battery_formula']))
    X_in = pd.DataFrame([inp])[FEAT_COLS].fillna(0).astype(float)
    
    preds = [float(m.predict(X_in)[0]) for m in final_models]
    final_val: float = float(np.dot(preds, OPT_W))
    return str(round(final_val, 1))

if __name__ == "__main__":
    if len(sys.argv) > 1:
        query = str(sys.argv[1])
        print(predict_capacity(query))
    else:
        # Internal diagnostic
        print(predict_capacity("LiCoO2"))