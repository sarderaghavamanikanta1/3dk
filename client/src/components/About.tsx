import React from 'react';
import styles from './About.module.css';

const About: React.FC = () => {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <span className={styles.eyebrow}>About</span>
        <h2 className={styles.title}>
          Redefining the <br />
          <span className={styles.accent}>Digital Frontier</span>
        </h2>
        <div className={styles.content}>
          <div className={styles.textColumn}>
            <p className={styles.lead}>
              Crystal Paradigm exists at the intersection of cinematic design and bleeding-edge technology. We don't just build websites; we craft immersive digital ecosystems.
            </p>
            <p className={styles.description}>
              By blurring the lines between 3D art and web development, we create experiences that foster genuine connection and wonder in an increasingly flat digital world.
            </p>
          </div>
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>150+</span>
              <span className={styles.statLabel}>Experiences Delivered</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>12k</span>
              <span className={styles.statLabel}>Neural Nodes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
