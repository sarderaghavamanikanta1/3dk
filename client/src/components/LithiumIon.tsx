import React, { useEffect } from 'react';
import { Battery, Zap, Shield, Microscope, ArrowLeft, Layers, FlaskConical, Network } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './LithiumIon.module.css';

const LithiumIon: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        {/* Back Button */}
        <Link to="/team" className={styles.backBtn}>
          <ArrowLeft size={20} />
          <span>Back to Menu</span>
        </Link>
        {/* Header Section */}
        <header className={styles.header}>
          <div className={styles.badge}>ENERGY STORAGE SECTOR [01]</div>
          <h1 className={styles.title}>Lithium-Ion Breakthrough Architecture</h1>
          <p className={styles.lead}>
            Engineering the next generation of high-density energy storage through advanced crystal lattice manipulation and magnetic nanoparticle integration.
          </p>
        </header>

        {/* Technical Grid Placeholder */}
        <div className={styles.technicalGrid}>
          <div className={styles.dataCard}>
            <Battery className={styles.icon} />
            <h3>Energy Density</h3>
            <p>Targeting +45% increase through nano-structural crystalline optimization.</p>
          </div>
          
          <div className={styles.dataCard}>
            <Zap className={styles.icon} />
            <h3>Charging Rate</h3>
            <p>Ultrafast 80% SOC in under 8 minutes using magnetic-assisted ion transport.</p>
          </div>

          <div className={styles.dataCard}>
            <Shield className={styles.icon} />
            <h3>Thermodynamics</h3>
            <p>Next-gen safety protocols with zero-thermal-runaway ceramic barriers.</p>
          </div>

          <div className={styles.dataCard}>
            <Microscope className={styles.icon} />
            <h3>Lattice Phase</h3>
            <p>Real-time crystalline monitoring during high-discharge cycles.</p>
          </div>
        </div>

        {/* ── Technical Research Sections ── */}
        
        {/* Component Deep-Dive */}
        <section className={styles.researchSection}>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            className={styles.sectionHeader}
          >
            <Layers className={styles.sectionIcon} />
            <h2 className={styles.sectionTitle}>Electrochemical Components</h2>
          </motion.div>
          
          <div className={styles.researchGrid}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className={styles.researchCard}
            >
              <div className={styles.cardHighlight}>CATHODE</div>
              <h3>Positive Electrode</h3>
              <p>Specializing in <strong>High-Nickel NMC (Lithium Nickel Manganese Cobalt)</strong> for maximum energy density. Our research focuses on stabilizing the oxygen lattice under high voltage to prevent capacity fade.</p>
              <ul className={styles.specList}>
                <li>Chemistry: Li[Ni<sub>x</sub>Mn<sub>y</sub>Co<sub>z</sub>]O<sub>2</sub></li>
                <li>Voltage Window: 3.0V - 4.2V</li>
              </ul>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={styles.researchCard}
            >
              <div className={styles.cardHighlight}>ANODE</div>
              <h3>Negative Electrode</h3>
              <p>Transitioning from pure graphite to <strong>Silicon-Carbon Compositess</strong>. Silicon provides 10x the theoretical capacity of graphite, and we use nano-structuring to manage its 300% volume expansion.</p>
              <ul className={styles.specList}>
                <li>Composition: Si-C Hybrid Lattice</li>
                <li>Specific Capacity: 600-1200 mAh/g</li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Operational Mechanism */}
        <section className={styles.researchSection}>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className={styles.mechanismBanner}
          >
            <div className={styles.bannerInfo}>
              <Network className={styles.bannerIcon} />
              <h2>Operational Mechanism</h2>
              <p>During <strong>discharge</strong>, lithium ions traverse the organic electrolyte from the graphite anode, intercalating into the metal-oxide cathode host structure, releasing electrons to the external circuit.</p>
            </div>
            <div className={styles.mechanismVisual}>
              <div className={styles.ionPath} />
            </div>
          </motion.div>
        </section>

        {/* Future Frontiers */}
        <section className={styles.researchSection}>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={styles.sectionHeader}
          >
            <FlaskConical className={styles.sectionIcon} />
            <h2 className={styles.sectionTitle}>Next-Gen Research Frontiers</h2>
          </motion.div>

          <div className={styles.frontierGrid}>
            {[
              { 
                title: "Solid-State Transition", 
                desc: "Replacing liquid electrolytes with non-flammable ceramic solid-state separators for double the energy density.", 
                status: "Prototyping"
              },
              { 
                title: "LMFP Chemistry", 
                desc: "Lithium Manganese Iron Phosphate—combining the safety of LFP with the higher voltage of Manganese systems.", 
                status: "Validation"
              },
              { 
                title: "Circular Informatics", 
                desc: "AI-driven design for recyclability, ensuring cathode recovery exceeds 98% efficiency at end-of-life.", 
                status: "Active"
              }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={styles.frontierCard}
              >
                <div className={styles.frontierStatus}>{f.status}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LithiumIon;
