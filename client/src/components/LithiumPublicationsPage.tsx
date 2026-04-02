import React, { useEffect } from 'react';
import { BookOpen, ExternalLink, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import styles from './LithiumIon.module.css';

const LithiumPublicationsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const publications = [
    { title: 'Neural Lattice Optimization in Li-Ion Cathodes', journal: 'Energy Storage Materials', year: '2025' },
    { title: 'Magnetic Assisted Ion Transport in Solid State Horizons', journal: 'Scientific Reports', year: '2024' },
    { title: 'Predictive Thermodynamics of Nano-Structural Barriers', journal: 'Nature Communications', year: '2024' },
  ];

  return (
    <div className={styles.pageWrapper}>
      <Navbar />
      <div className={styles.container} style={{ padding: '10px 50px', maxWidth: '1400px', margin: '4rem auto' }}>
        {/* Back Button */}
        <Link to="/team" className={styles.backBtn}>
          <ArrowLeft size={20} />
          <span>Back to Menu</span>
        </Link>

        {/* Header */}
        <header className={styles.header}>
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Research Publications
          </motion.h1>
        </header>

        {/* Publications Section */}
        <section className={styles.publicationsSection}>
          <motion.h2 
            className={styles.sectionTitle}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <BookOpen className={styles.sectionIcon} /> Core Literature
          </motion.h2>

          <div className={styles.pubList}>
            {publications.map((pub, i) => (
              <motion.div 
                key={i} 
                className={styles.pubCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              >
                <div className={styles.pubInfo}>
                  <h3>{pub.title}</h3>
                  <p>{pub.journal} • {pub.year}</p>
                </div>
                <ExternalLink className={styles.pubLink} size={18} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default LithiumPublicationsPage;
