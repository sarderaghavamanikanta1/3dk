import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import styles from './SignUp.module.css';

const SignUpPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const signupWithGoogle = useGoogleLogin({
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
        setError('Google signup failed');
      }
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          username: formData.username,
          email: formData.email,
          password: formData.password
        })
      });
      
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('user', JSON.stringify(data.researcher));
        navigate('/home');
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('Connection to Identity Vault broken');
    }
  };

  return (
    <div className={styles.container}>
      <div className="noise-overlay" />
      <div className={styles.lightRay} />
      
      {/* 🏔️ Parallax Background Glows */}
      <motion.div 
        animate={{ scale: [1, 1.4, 1], rotate: [0, -90, -180, -270, -360], x: [-50, 50, -50] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className={styles.bgGlow1} 
      />
      <motion.div 
        animate={{ scale: [1.4, 1, 1.4], rotate: [-360, -270, -180, -90, 0], x: [50, -50, 50] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className={styles.bgGlow2} 
      />
      <div className={styles.dotGrid} />

      {/* 💎 Floating Crystals (HUGE) */}
      <motion.div 
        animate={{ y: [0, 150, 0], x: [0, -100, 0], rotate: [0, -60, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className={styles.crystal} 
        style={{ top: '10%', left: '5%' }}
      />
      <motion.div 
        animate={{ y: [0, -150, 0], x: [0, 100, 0], rotate: [0, 60, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className={styles.crystal} 
        style={{ bottom: '10%', right: '8%' }}
      />
      
      {/* 🏷️ Left Section: Brand & HUGE Impact */}
      <div className={styles.leftSection}>
        <motion.h1 
          className={styles.mainTitle}
          initial={{ opacity: 0, scale: 0.8, x: -100 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.5, type: 'spring', damping: 20 }}
        >
          CRYSTAL<br />PARADIGM
        </motion.h1>
        
        <motion.p 
          className={styles.tagline}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          WHERE AI MEETS MATERIAL SCIENCE.
        </motion.p>
      </div>

      {/* 🏷️ Right Section: Interactive Card (HUGE) */}
      <div className={styles.rightSection}>
        <motion.div 
          className={styles.signupCard}
          initial={{ opacity: 0, x: 300, rotateY: -30 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1.5, delay: 0.2, type: "spring" }}
        >
          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                style={{ color: '#ff4444', textAlign: 'center', marginBottom: '3rem', fontWeight: 950, fontSize: '1.5rem' }}
              >
                ⚠️ DEPLOYMENT FAILED: {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label>Define Handle</label>
              <input 
                type="text" 
                name="username"
                value={formData.username} 
                onChange={handleChange}
                placeholder="SARDE MANIKANTA"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Neural Link (Email)</label>
              <input 
                type="email" 
                name="email"
                value={formData.email} 
                onChange={handleChange}
                placeholder="sarde@crystalhub.sci"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Master Cipher</label>
              <input 
                type="password" 
                name="password"
                value={formData.password} 
                onChange={handleChange}
                placeholder="DECRYPT KEY"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Verify Master Cipher</label>
              <input 
                type="password" 
                name="confirmPassword"
                value={formData.confirmPassword} 
                onChange={handleChange}
                placeholder="RE-ENTER KEY"
                required
              />
            </div>

            <p className={styles.passwordHint}>📦 Minimum Bit-Length: 128 (8 chars) | SECURED BY QUANTUM VAULT</p>

            <motion.button 
              whileHover={{ 
                scale: 1.05, 
                letterSpacing: "14px",
                backgroundImage: 'linear-gradient(135deg, #7c3aed 0%, #f59e0b 100%)' 
              }}
              whileTap={{ scale: 0.95 }}
              type="submit" 
              className={styles.signupButton}
            >
              INITIALIZE IDENTITY LINK
            </motion.button>
          </form>

          <div className={styles.separator}>
             <span>CORE ARCHIVE SYNC</span>
          </div>

          <motion.button 
            whileHover={{ y: -12, backgroundColor: 'rgba(255,255,255,0.08)' }}
            className={styles.socialBtn} 
            type="button" 
            onClick={() => signupWithGoogle()}
          >
               <svg viewBox="0 0 24 24" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
                 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
               </svg>
               GOOGLE QUANTUM SYNC
          </motion.button>

          <p className={styles.footerLink}>
            Identity Active? <Link to="/login">Access Secure Core →</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SignUpPage;
