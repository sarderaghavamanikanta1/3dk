import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Team.module.css';

interface TeamMemberProps {
  name: string;
  role: string;
  image: string;
  index: number;
}

const TeamMember: React.FC<TeamMemberProps> = ({ name, role, image }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      
      const distanceFromCenter = Math.abs(viewportCenter - elementCenter);
      const threshold = window.innerHeight;
      
      const newScale = Math.max(0.7, 1 - (distanceFromCenter / threshold) * 0.4);
      const newOpacity = Math.max(0, 1 - (distanceFromCenter / (threshold * 0.7)));

      setScale(newScale);
      setOpacity(newOpacity);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cardContent = (
    <div 
      className={styles.member} 
      ref={cardRef}
      style={{ 
        transform: `scale(${scale})`,
        opacity: opacity,
        transition: 'transform 0.1s ease-out, opacity 0.3s ease-out'
      }}
    >
      <div className={styles.imageContainer}>
        {image ? (
          <img src={image} alt={name} className={styles.image} />
        ) : (
          <div className={styles.photoPlaceholder}>PHOTO ENCRYPTION [{name.toUpperCase()}]</div>
        )}
        <div className={styles.imageOverlay} />
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.role}>{role}</p>
      </div>
    </div>
  );

  if (name === 'Lithium Ion') {
    return (
      <Link to="/lithium-ion" style={{ textDecoration: 'none', color: 'inherit' }}>
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};

const Team: React.FC = () => {
  const members = [
    { name: 'Lithium Ion', role: '', image: '' },
    { name: 'Solid State Battery', role: '', image: '/assets/solid_state_battery.jpg' },
    { name: 'Magnetic Hyperthermia', role: '', image: '/assets/magnetic_hyperthermia.jpg' },
    { name: 'Super Capacitors', role: '', image: '' }
  ];

  return (
    <section id="team" className={styles.team}>
      <div className={styles.container}>
        {/* Left Column: Sticky Header */}
        <header className={styles.stickyHeader}>
          <div className={styles.headerContent}>
            <span className={styles.eyebrow}>TEAM</span>
            <h2 className={styles.title}>Meet the <br /><span className={styles.accent}>INOVATORY TEAMS</span></h2>
            <p className={styles.subtitle}>
              The visionary team pushing the boundaries of what is possible on the web every single day.
            </p>
          </div>
        </header>

        {/* Right Column: Scrollable Grid with Tunnel Spacing */}
        <div className={styles.gridColumn}>
          <div className={styles.grid}>
            {members.map((m, i) => (
              <TeamMember key={i} index={i} {...m} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
