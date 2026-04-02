import React, { useEffect } from 'react';
import { User } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import styles from './LithiumIon.module.css';
import { ArrowLeft } from 'lucide-react';

const LithiumTeamPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const coreTeam = [
    { name: 'S.RAGHAVA MANIKANTA', role: 'AI Research Intern', image: '', linkedin: '#', github: '#' },
    { name: 'M.A Raza', role: 'AI Research Intern', image: '', linkedin: '#', github: '#' },
    { name: 'A.Ashreta', role: 'AI Research Intern', image: '', linkedin: '#', github: '#' },
    { name: 'B.Adarsh', role: 'AI Research Intern', image: '', linkedin: '#', github: '#' },
  ];


  return (
    <div className={styles.pageWrapper}>
      <Navbar />
      <div className={styles.container} style={{ padding: '10px 10px', maxWidth: '1400px', margin: '4rem auto' }}>
        {/* Back Button */}
        <Link to="/team" className={styles.backBtn}>
          <ArrowLeft size={20} />
          <span>Back to Menu</span>
        </Link>

        {/* Header */}
        <header className={styles.header}>
          <h1 className={styles.title}>The Lithium Ion Core Team</h1>
        </header>

        {/* Leadership Hub */}
        <motion.section 
          className={styles.leadershipCard}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className={styles.leaderImageArea}>
            <div className={styles.photoPlaceholder}>LEADERSHIP PORTRAIT</div>
          </div>
          <div className={styles.leaderContent}>
            <div className={styles.leaderBadge}>Leadership Hub</div>
            <h2 className={styles.leaderName}>Mr. Neil Gogte</h2>
            <p className={styles.leaderRole}>Founder & Chairman</p>

            <p className={styles.leaderBio}>
              Neil Gogte graduated in Bachelors of Engineering with Electronics & Communication from Osmania University in 1985.
              He went on to pursue his Masters in Computer Science from IIT Mumbai in 1987.
            </p>

            <blockquote className={styles.leaderQuote}>
              "Starting his career with CMC Ltd. and Sun Microsystems in the USA, he played a pivotal role in developing critical ERP interfaces."
            </blockquote>

            <div className={styles.leaderCurrent}>
              Currently, Mr. Gogte serves as the Founder and Chairman of three premier engineering institutes in Hyderabad:
              Keshav Memorial Institute of Technology, Neil Gogte Institute of Technology, and Keshav Memorial Engineering College.
            </div>
          </div>
          </motion.section>

        {/* Leadership Hub - Shilpa */}
        <motion.section 
          className={styles.leadershipCard}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className={styles.leaderContent}>
            <div className={styles.leaderBadge}>Leadership Hub</div>
            <h2 className={styles.leaderName}>Shilpa Mam</h2>
            <p className={styles.leaderRole}>Role Authentication Pending</p>
            
            <p className={styles.leaderBio}>
              Details regarding background and specialized scientific authority are currently awaiting uplink validation.
            </p>

            <blockquote className={styles.leaderQuote}>
              "Awaiting authorization to decrypt mission statement..."
            </blockquote>
          </div>
          <div className={styles.leaderImageArea} style={{ borderRight: 'none', borderLeft: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div className={styles.photoPlaceholder}>PHOTO ENCRYPTION [SHILPA]</div>
          </div>
          </motion.section>

        {/* Leadership Hub - Chemistry Sir */}
        <motion.section 
          className={styles.leadershipCard}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className={styles.leaderImageArea}>
            <div className={styles.photoPlaceholder}>PHOTO ENCRYPTION [CHEMISTRY SIR]</div>
          </div>
          <div className={styles.leaderContent}>
            <div className={styles.leaderBadge}>Leadership Hub</div>
            <h2 className={styles.leaderName}>Chemistry Sir</h2>
            <p className={styles.leaderRole}>Role Authentication Pending</p>
            
            <p className={styles.leaderBio}>
              Details regarding background and specialized scientific authority are currently awaiting uplink validation.
            </p>

            <blockquote className={styles.leaderQuote}>
              "Awaiting authorization to decrypt mission statement..."
            </blockquote>
          </div>
        </motion.section>

        {/* Core Team Grid */}
        <section className={styles.personnelSection}>
          <h2 className={styles.sectionTitle}>
            <User className={styles.sectionIcon} /> Core Team
          </h2>
          <div className={styles.personnelGrid}>
            {coreTeam.map((member, i) => (
              <motion.div 
                key={i} 
                className={styles.personCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              >
                <div className={styles.photoArea}>
                  {member.image ? (
                    <img src={member.image} alt={member.name} />
                  ) : (
                    <div className={styles.photoPlaceholder}>PHOTO ENCRYPTION [0{i + 1}]</div>
                  )}
                </div>
                <div className={styles.personInfo}>
                  <h3 className={styles.personName}>{member.name}</h3>
                  <p className={styles.personRole}>{member.role}</p>
                  <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '15px', paddingBottom: '10px' }}>
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255, 255, 255, 0.5)', transition: 'color 0.3s' }} 
                       onMouseEnter={(e) => e.currentTarget.style.color = '#00e5ff'} 
                       onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.5)'}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </a>
                    <a href={member.github} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255, 255, 255, 0.5)', transition: 'color 0.3s' }} 
                       onMouseEnter={(e) => e.currentTarget.style.color = '#00e5ff'} 
                       onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.5)'}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.5 5.5 0 0 0-1.5-3.89 5.1 5.1 0 0 0-.15-3.82s-1.18-.38-3.9 1.47a13.38 13.38 0 0 0-7 0C4.38 1.5 3.2 1.88 3.2 1.88a5.1 5.1 0 0 0-.15 3.82A5.5 5.5 0 0 0 1.5 9.5c0 5.22 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4"></path>
                        <path d="M3 19c-3 .5-3-2-3-2"></path>
                      </svg>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>


      </div>
      <Footer />
    </div>
  );
};

export default LithiumTeamPage;
