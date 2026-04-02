import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Spline from '@splinetool/react-spline';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [cta, setCta] = useState({ label: 'Get Started', href: '/team' });
  const navigate = useNavigate();

  // Ensuring "Get Started" always targets the Research Hub (Page 2)
  useEffect(() => {
    setCta({ label: 'Get Started', href: '/team' });
  }, []);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;
    const handleClick = (e: MouseEvent) => {
      // Ripple
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = styles.ripple;
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());

      // Navigate after brief delay to let ripple show
      setTimeout(() => navigate(cta.href), 150);
    };
    btn.addEventListener('click', handleClick);
    return () => btn.removeEventListener('click', handleClick);
  }, [navigate, cta.href]);

  return (
    <section id="hero" className={styles.hero}>
      {/* 3D Background */}
      <div className={`${styles.heroBg} ${isLoaded ? styles.isLoaded : ''}`} id="hero-bg">
        <Spline 
          scene="https://prod.spline.design/l58rj4w4pwR7LM69/scene.splinecode" 
          onLoad={() => setIsLoaded(true)}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {!isLoaded && (
        <div className={styles.loader}>
          <span className={styles.loaderText}>Loading 3D Experience...</span>
        </div>
      )}

      <div className={styles.heroOverlay} />

      <div className={styles.heroContent}>
        <div className={styles.heroActions}>
          <button
            ref={btnRef}
            className={styles.btnPrimary}
          >
            <span>{cta.label}</span>
            <span className={styles.btnIcon}>→</span>
          </button>
        </div>
      </div>


      <div className={styles.scrollCue} aria-hidden="true">
        <span className={styles.scrollLine} />
        <span className={styles.scrollLabel}>Scroll</span>
      </div>
    </section>
  );
};

export default Hero;

