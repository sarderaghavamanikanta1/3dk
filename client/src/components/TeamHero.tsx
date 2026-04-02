import React, { useState, useEffect } from 'react';
import Spline from '@splinetool/react-spline';
import styles from './TeamHero.module.css';

const TeamHero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cinematic Scroll Values
  const parallaxOffset = scrollY * 0.4;
  const scale = 1 + scrollY * 0.0006;
  const rotation = Math.min(15, scrollY * 0.05); // Tilts back up to 15deg
  const horizontalSplit = scrollY * 0.25; // How much they split apart
  const opacity = Math.max(0, 1 - scrollY / 600);

  return (
    <section id="architect" className={styles.hero}>
      {/* 3D Scene */}
      <div className={`${styles.heroBg} ${isLoaded ? styles.isLoaded : ''}`}>
        <Spline
          scene="https://prod.spline.design/FZ7d4OrkA5zqk4en/scene.splinecode"
          onLoad={() => setIsLoaded(true)}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {!isLoaded && (
        <div className={styles.loader}>
          <span className={styles.loaderText}>Initializing 3D World...</span>
        </div>
      )}

      <div className={styles.heroOverlay} />

      <div 
        className={styles.heroContent}
        style={{ 
          transform: `translateY(${-parallaxOffset}px) scale(${scale}) perspective(1000px) rotateX(${-rotation}deg)`,
          opacity: opacity,
          transition: 'transform 0.1s ease-out'
        }}
      >
        <h1 className={styles.title}>
          <span 
            className={styles.welcomePart}
            style={{ transform: `translateX(${-horizontalSplit}px)` }}
          >
            Welcome to
          </span>
          <span 
            className={styles.accent}
            style={{ transform: `translateX(${horizontalSplit}px)` }}
          >
            Crystal Paradigm
          </span>
        </h1>
      </div>
    </section>
  );
};



export default TeamHero;

