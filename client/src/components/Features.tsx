import React from 'react';
import styles from './Features.module.css';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className={styles.card} data-reveal>
    <div className={styles.cardIcon}>{icon}</div>
    <h3 className={styles.cardTitle}>{title}</h3>
    <p className={styles.cardDescription}>{description}</p>
    <div className={styles.cardGlow} />
  </div>
);

const Features: React.FC = () => {
  const features = [
    {
      icon: '✨',
      title: '3D Interaction',
      description: 'Fully immersive WebGL experiences that respond to your touch and movement.'
    },
    {
      icon: '⚡',
      title: 'High Performance',
      description: 'Optimized assets and lighting for smooth 60FPS performance on all devices.'
    },
    {
      icon: '🛡️',
      title: 'Secure & Robust',
      description: 'Built on a scalable TypeScript architecture with secure real-time backend updates.'
    },
    {
      icon: '🌐',
      title: 'Global Delivery',
      description: 'Low-latency global asset delivery powered by our distributed edge network.'
    }
  ];

  return (
    <section id="features" className={styles.features}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Capabilities</span>
          <h2 className={styles.title}>Engineered for the <span className={styles.accent}>Future</span></h2>
          <p className={styles.subtitle}>
            Pushing the boundaries of modern web architecture with cutting-edge 3D tech and performance.
          </p>
        </header>

        <div className={styles.grid}>
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
