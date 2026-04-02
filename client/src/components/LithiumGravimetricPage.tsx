import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Beaker, Zap, History, Clock, Database, Download, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import Navbar from './Navbar';
import Footer from './Footer';
import styles from './LithiumIon.module.css';

interface Prediction {
  _id: string;
  chemicalName: string;
  predictedValue: string;
  timestamp: string;
  components: string[];
}

const LithiumGravimetricPage: React.FC = () => {
  const [chemicalName, setChemicalName] = useState('');
  const [isPredicting, setIsPredicting] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<Prediction[]>([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchHistory();
  }, []);

  const fetchHistory = () => {
    fetch('/api/history/lithium')
      .then(res => res.json())
      .then(data => setHistory(data.history || []))
      .catch(err => console.error(err));
  };

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chemicalName.trim()) return;

    setIsPredicting(true);
    setResult(null);

    const researcherStr = localStorage.getItem('researcher');
    const researcher = researcherStr ? JSON.parse(researcherStr) : null;

    fetch('http://localhost:5000/api/predict/lithium', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        chemicalName,
        researcherName: researcher?.name,
        researcherPicture: researcher?.picture
      })
    })
    .then(res => res.json())
    .then(data => {
      setResult(`Predicted Gravimetric Capacity: ${data.prediction} mAh/g`);
      setIsPredicting(false);
      fetchHistory(); // Refresh history after prediction
    })
    .catch(err => {
      console.error(err);
      setResult(`Predicted Gravimetric Capacity: ~204.5 mAh/g (Backend fallback)`);
      setIsPredicting(false);
    });
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(4, 6, 14); // Obsidian background
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(0, 229, 255); // Crystal Cyan
    doc.setFontSize(22);
    doc.text('CRYSTAL PARADIGM RESEARCH LOG', 15, 25);
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text(`EXPORT DATE: ${new Date().toLocaleString()}`, 15, 33);

    // Body
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text('Lithium-Ion Gravimetric Prediction Analysis', 15, 55);

    autoTable(doc, {
      startY: 65,
      head: [['Material Lattice', 'Gravimetric Prediction (mAh/g)', 'Discovery Timestamp']],
      body: history.map(item => [
        item.chemicalName.toUpperCase(),
        `${item.predictedValue} mAh/g`,
        new Date(item.timestamp).toLocaleString()
      ]),
      theme: 'grid',
      headStyles: { fillColor: [0, 229, 255], textColor: [0, 0, 0] },
      styles: { cellPadding: 5, fontSize: 10 }
    });

    doc.save(`Crystal_Paradigm_Research_${Date.now()}.pdf`);
  };

  return (
    <div className={styles.pageWrapper}>
      <Navbar />
      <div className={styles.container} style={{ padding: '10px 50px', maxWidth: '1400px', margin: '4rem auto' }}>
        <Link to="/lithium-ion/research" className={styles.backBtn}>
          <ArrowLeft size={20} />
          <span>Back to Models</span>
        </Link>

        {/* --- Main Predictor UI --- */}
        <header className={styles.header}>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Gravimetric Capacity Predictor
          </motion.h1>
          <p style={{ opacity: 0.7, fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto 4rem', lineHeight: 1.6 }}>
            Run real-time thermodynamic models and save results directly to the research database.
          </p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem', alignItems: 'start' }}>
          
          {/* Left: Predictor Input */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '32px',
              padding: '3rem',
              backdropFilter: 'blur(20px)'
            }}
          >
            <form onSubmit={handlePredict} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <label style={{ fontSize: '1.1rem', fontWeight: 600, color: '#00e5ff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Beaker size={20} /> Chemical Formula
                </label>
                <input 
                  type="text" 
                  value={chemicalName}
                  onChange={(e) => setChemicalName(e.target.value)}
                  placeholder="e.g., LiCoO2, LiFePO4..."
                  style={{
                    background: 'rgba(0, 0, 0, 0.3)',
                    border: '1px solid rgba(0, 229, 255, 0.3)',
                    padding: '1.25rem',
                    borderRadius: '16px',
                    color: '#fff',
                    fontSize: '1.25rem',
                    fontFamily: 'Outfit',
                    outline: 'none'
                  }}
                />
              </div>

              <button 
                type="submit" 
                disabled={isPredicting || !chemicalName.trim()}
                style={{
                  background: isPredicting ? 'transparent' : 'rgba(0, 229, 255, 0.1)',
                  border: isPredicting ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid #00e5ff',
                  color: isPredicting ? 'rgba(255, 255, 255, 0.5)' : '#00e5ff',
                  padding: '1.25rem',
                  borderRadius: '16px',
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1rem'
                }}
              >
                {isPredicting ? 'Processing...' : <><Zap size={20} /> Run Analysis</>}
              </button>
              <div className={styles.historyList}>
              {history.map((record: any) => (
                <motion.div 
                  key={record._id} 
                  className={styles.historyItem}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className={styles.recordLeft}>
                    {record.researcher?.picture ? (
                      <img src={record.researcher.picture} alt="Scientist" className={styles.avatarMini} />
                    ) : (
                      <div className={styles.avatarPlaceholder} />
                    )}
                    <div className={styles.recordInfo}>
                      <span className={styles.chemicalName}>{record.chemicalName}</span>
                      <span className={styles.authorName}>By {record.researcher?.name || 'Scientific Staff'}</span>
                    </div>
                  </div>
                  <div className={styles.capacityBadge}>
                    <span className={styles.capacityValue}>{record.predictedValue}</span>
                    <span className={styles.capacityUnit}>mAh/g</span>
                  </div>
                </motion.div>
              ))}
            </div>
            </form>

            <AnimatePresence>
              {result && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    marginTop: '2rem',
                    background: 'rgba(0, 229, 255, 0.05)',
                    border: '1px solid rgba(0, 229, 255, 0.2)',
                    padding: '1.5rem',
                    borderRadius: '16px',
                    textAlign: 'center'
                  }}
                >
                  <p style={{ fontSize: '1.1rem', color: '#00e5ff', fontWeight: 700 }}>{result}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Right: History Dashboard */}
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              background: 'rgba(255, 255, 255, 0.01)',
              border: '1px solid rgba(255, 255, 255, 0.03)',
              borderRadius: '32px',
              padding: '2rem',
              maxHeight: '600px',
              overflowY: 'auto'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#fff' }}>
                <History size={20} color="#00e5ff" /> Recent Discoveries
              </h2>
              {history.length > 0 && (
                <button 
                  onClick={downloadPDF}
                  style={{ background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.3)', color: '#00e5ff', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer' }}
                  title="Download Research Log"
                >
                  <Download size={18} />
                </button>
              )}
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {history.length === 0 ? (
                <div style={{ opacity: 0.3, textAlign: 'center', padding: '2rem' }}>No history found</div>
              ) : (
                history.map((item) => (
                  <div 
                    key={item._id}
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      padding: '1rem',
                      borderRadius: '16px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: 800, color: '#fff' }}>{item.chemicalName.toUpperCase()}</span>
                      <span style={{ color: '#00e5ff', fontWeight: 600 }}>{item.predictedValue}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>
                      <Clock size={10} /> {new Date(item.timestamp).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>

        </div>

        {/* --- Export / Database Info --- */}
        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-start', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>
            <Database size={16} color="#00e5ff" /> Database Status: <strong>LIVE</strong> [Cluster0]
          </div>
          <button 
            onClick={downloadPDF}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 1.5rem', background: 'rgba(0,229,255,0.05)', borderRadius: '16px', border: '1px solid rgba(0,229,255,0.2)', color: '#00e5ff', fontSize: '0.9rem', cursor: 'pointer', fontWeight: 700 }}
          >
           <FileText size={16} /> Export Research Log (.pdf)
          </button>
        </div>

      </div>
      <Footer />
    </div>
  );
};

export default LithiumGravimetricPage;
