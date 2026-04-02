import React, { useState, useEffect } from 'react';
import styles from './Contact.module.css';

type TabType = 'Partnership' | 'Research' | 'General';

const Contact: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('Partnership');
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const placeholders = {
    Partnership: { name: 'Dr. Julian Vane', org: 'Global Materials Corp' },
    Research: { name: 'Dr. Aisha Patel', org: 'Stanford Quantum Lab' },
    General: { name: 'Operator Alpha', org: 'Individual Explorer' }
  };

  const [formData, setFormData] = useState({ name: '', email: '', organization: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          type: activeTab.toLowerCase()
        })
      });
      const data = await response.json();
      if (data.success) {
        setStatus('sent');
        setFormData({ name: '', email: '', organization: '', message: '' });
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (err) {
      console.error(err);
      setStatus('idle');
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        {/* Hero Section */}
        <header className={styles.hero}>
          <div className={styles.capsuleBadge}>FORGE THE FUTURE</div>
          <h1 className={styles.headline}>
            Let's Collaborate on <span className={styles.gradientText}>Breakthrough Materials</span>
          </h1>
          <p className={styles.subtitle}>
            Initiating secure connection for high-impact industrial partnerships and advanced scientific research programs.
          </p>
        </header>

        {/* Main Grid Interface */}
        <main className={styles.mainGrid}>
          
          {/* Form Forge (Left Column) */}
          <section className={styles.formSection}>
            <div className={styles.glassForm}>
              {/* Tab Switcher */}
              <div className={styles.tabSwitcher}>
                {(['Partnership', 'Research', 'General'] as TabType[]).map((tab) => (
                  <button
                    key={tab}
                    className={`${styles.tabBtn} ${activeTab === tab ? styles.tabActive : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.fieldGroup}>
                  <label>FULL NAME</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder={placeholders[activeTab].name} 
                    required 
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label>EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="scientist@nexus.com" 
                    required 
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label>ORGANIZATION</label>
                  <input 
                    type="text" 
                    value={formData.organization}
                    onChange={(e) => setFormData({...formData, organization: e.target.value})}
                    placeholder={placeholders[activeTab].org} 
                    required 
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label>PROPOSED COLLABORATION</label>
                  <textarea 
                    rows={6} 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder={`Describe your ${activeTab.toLowerCase()} vision...`} 
                    required 
                  />
                </div>

                <div className={styles.actionRow}>
                  <button type="submit" className={styles.primaryBtn} disabled={status === 'sending'}>
                    {status === 'sending' ? 'Transmitting...' : status === 'sent' ? 'Protocol Saved ✓' : 'Initiate Protocol ⚡'}
                  </button>
                  <button 
                    type="reset" 
                    className={styles.ghostBtn}
                    onClick={() => setFormData({ name: '', email: '', organization: '', message: '' })}
                  >
                    Clear Form
                  </button>
                </div>
              </form>
            </div>
          </section>

          {/* Headquarters Sidebar (Right Column) */}
          <aside className={styles.sidebar}>
            <div className={styles.infoCard}>
              <span className={styles.emoji}>🏢</span>
              <div className={styles.infoText}>
                <label>Company</label>
                <p>crystal paradigm</p>
              </div>
            </div>

            <a 
              href="https://www.google.com/maps/place/Teleparadigm+Towers/@17.3941203,78.6214986,17z/data=!4m14!1m7!3m6!1s0x3bcb9fcca00e1c7f:0xf4e90cf1634579fa!2sTeleparadigm+Towers!8m2!3d17.3941203!4d78.6214986!16s%2Fg%2F11y686f1t5!3m5!1s0x3bcb9fcca00e1c7f:0xf4e90cf1634579fa!8m2!3d17.3941203!4d78.6214986!16s%2Fg%2F11y686f1t5" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.infoCardLink}
            >
              <div className={styles.infoCard}>
                <span className={styles.emoji}>📍</span>
                <div className={styles.infoText}>
                  <label>Location</label>
                  <p>Teleparadigm Towers</p>
                </div>
              </div>
            </a>
          </aside>

        </main>
      </div>
    </div>
  );
};

export default Contact;
