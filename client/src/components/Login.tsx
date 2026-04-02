import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import styles from './Login.module.css';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('SARDE RAGHAVA MANIKANTA');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const response = await fetch('http://localhost:5000/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            token: tokenResponse.access_token,
            isAccessToken: true 
          })
        });
        
        const data = await response.json();
        if (data.success) {
          localStorage.setItem('user', JSON.stringify(data.researcher));
          navigate('/home');
        }
      } catch (err) {
        setError('Google Authentication Failed');
      }
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('user', JSON.stringify(data.researcher));
        navigate('/home');
      } else {
        setError(data.error || 'Identity Verification Failed');
      }
    } catch (err) {
      setError('Connection to Identity Vault broken');
    }
  };

  const loginWithGithub = async () => {
     try {
       const response = await fetch('http://localhost:5000/api/auth/github', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ 
           githubData: {
             id: 'GH-' + Math.floor(Math.random() * 100000),
             name: 'SARDE RAGHAVA MANIKANTA',
             login: 'sarderaghavamanikanta',
             avatar_url: 'https://github.com/identicons/app/hub/sarderaghavamanikanta'
           }
         })
       });
       
       const data = await response.json();
       if (data.success) {
         localStorage.setItem('user', JSON.stringify(data.researcher));
         navigate('/home');
       }
     } catch (err) {
       setError('GitHub Identity Sync Failed');
     }
  };

  return (
    <div className={styles.container}>
      <div className="noise-overlay" />
      <div className={styles.lightRay} />
      
      {/* 🏔️ Parallax Background Glows */}
      <motion.div 
        animate={{ scale: [1, 1.25, 1], rotate: [0, 90, 180, 270, 360], x: [0, 50, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className={styles.bgGlow1} 
      />
      <motion.div 
        animate={{ scale: [1.25, 1, 1.25], rotate: [360, 270, 180, 90, 0], x: [0, -50, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className={styles.bgGlow2} 
      />
      <div className={styles.dotGrid} />
      
      {/* 🏷️ Left Section: Brand & HUGE Impact */}
      <div className={styles.leftSection}>
        <motion.h1 
          className={styles.mainTitle}
          initial={{ opacity: 0, x: -150, filter: 'blur(20px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Crystal<br />Paradigm
        </motion.h1>
        
        <motion.p 
          className={styles.tagline}
          style={{ originX: 0 }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          WHERE AI MEETS MATERIAL SCIENCE.
        </motion.p>
      </div>

      {/* 🏷️ Right Section: Interactive Card (BIGGER) */}
      <div className={styles.rightSection}>
        <motion.div 
          className={styles.loginCard}
          initial={{ opacity: 0, x: 200, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, type: "spring", damping: 15 }}
        >
          <div className={styles.cardBorderGlow} />
          
          <h2 className={styles.cardTitle}>Personnel Access</h2>
          
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{ color: '#ff4444', textAlign: 'center', marginBottom: '3rem', fontWeight: 900, fontSize: '1.4rem' }}
              >
                🚨 CRITICAL FAULT: {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label>Personnel Identification</label>
              <input 
                type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)}
                placeholder="RAGHAVA MANIKANTA"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Biometric Key</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••••••"
                required
              />
            </div>

            <motion.button 
              whileHover={{ 
                scale: 1.05, 
                letterSpacing: "12px",
                backgroundImage: 'linear-gradient(135deg, #7c3aed 0%, #f59e0b 100%)' 
              }}
              whileTap={{ scale: 0.95 }}
              type="submit" 
              className={styles.loginButton}
            >
              AUTHENTICATE IDENTITY
            </motion.button>
          </form>

          <div className={styles.separator}>
             <span>FEDERATED LOGIN</span>
          </div>

          <div className={styles.socialButtons}>
            <motion.button 
              whileHover={{ y: -10, backgroundColor: 'rgba(255,255,255,0.08)' }}
              className={styles.socialBtn} 
              type="button" 
              onClick={() => loginWithGoogle()}
            >
               <svg viewBox="0 0 24 24" width="36" height="36" xmlns="http://www.w3.org/2000/svg">
                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
               </svg>
               GOOGLE CORE
            </motion.button>
            
            <motion.button 
              whileHover={{ y: -10, backgroundColor: 'rgba(255,255,255,0.08)' }}
              className={styles.socialBtn} 
              type="button" 
              onClick={() => loginWithGithub()}
            >
               <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                 <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
               </svg>
               GITHUB VAULT
            </motion.button>
          </div>

          <p className={styles.footerLink}>
            Missing Neural ID? <Link to="/signup">Initialize Identity →</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
