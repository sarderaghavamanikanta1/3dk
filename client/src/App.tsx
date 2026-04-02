import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';

// Components
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import TeamHero from './components/TeamHero.tsx';
import About from './components/About.tsx';
import Team from './components/Team.tsx';
import Contact from './components/Contact.tsx';
import LithiumIon from './components/LithiumIon.tsx';
import Footer from './components/Footer.tsx';

// 🏠 Page 1: Home (Now with Navbar)
const Home: React.FC = () => (
  <>
    {/* Navbar and Features removed for cinematic focus on Page 1 */}
    <Hero />
    <Footer />
  </>
);

// 👥 Page 2: Team (With Navbar)
const TeamPage: React.FC = () => (
  <>
    <Navbar />
    <TeamHero />
    <About />
    <Team />
    <Footer />
  </>
);

// 📧 Page 3: Contact (With Navbar)
const ContactPage: React.FC = () => (
  <>
    <Navbar />
    <Contact />
    <Footer />
  </>
);

// 🔋 Page 4: Lithium Ion Hub Home (With Navbar)
const LithiumIonPage: React.FC = () => (
  <>
    <Navbar />
    <LithiumIon />
    <Footer />
  </>
);

import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import styles from './components/LithiumIon.module.css';
import LithiumTeamPage from './components/LithiumTeamPage';
import LithiumPublicationsPage from './components/LithiumPublicationsPage';
import LithiumGravimetricPage from './components/LithiumGravimetricPage';
import LithiumPipelinePage from './components/LithiumPipelinePage';

// 🔋 Sub-pages for Lithium Ion Hub Layout
const SubPageLayout: React.FC<{ title: string; subtitle: string; children?: React.ReactNode }> = ({ title, subtitle, children }) => (
  <div style={{ background: '#04060e', color: '#fff', minHeight: '100vh', position: 'relative' }}>
    <Navbar />
    <div className={styles.container} style={{ paddingTop: '160px' }}>
      {/* Back Button */}
      <Link to="/team" className={styles.backBtn}>
        <ArrowLeft size={20} />
        <span>Back to Menu</span>
      </Link>
      
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontFamily: 'Outfit', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 900, letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
          {title}
        </h1>
        <p style={{ opacity: 0.5, fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
          {subtitle}
        </p>
      </div>
      {children}
    </div>
    <Footer />
  </div>
);

const LithiumResearch: React.FC = () => (
  <SubPageLayout 
    title="Our Models" 
    subtitle=""
  >
    <section>
      <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#00e5ff', marginBottom: '2rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        ML Models
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <Link 
          to="/lithium-ion/models/gravimetric" 
          style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(0, 229, 255, 0.15)',
            borderRadius: '24px',
            padding: '2.5rem',
            textDecoration: 'none',
            color: '#fff',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.4)';
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.background = 'rgba(0, 229, 255, 0.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.15)';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#00e5ff' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Gravimetric Capacity Predictor</h3>
            <span style={{ fontSize: '1.5rem', fontWeight: 900 }}>→</span>
          </div>
          <p style={{ opacity: 0.7, lineHeight: 1.6, fontSize: '1.1rem' }}>
            Input chemical formulas to calculate specific battery retention capabilities through our Python/Jupyter backend ML architecture.
          </p>
        </Link>
      </div>
    </section>
  </SubPageLayout>
);


import { GoogleOAuthProvider } from '@react-oauth/google';
import LoginPage from './components/Login.tsx';
import SignUpPage from './components/SignUp.tsx';

function App(): React.JSX.Element {
  return (
    <GoogleOAuthProvider clientId="796251991450-q87p57nbkj9m80bi3o5j9fm7kbpo3sjv.apps.googleusercontent.com"> 
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/lithium-ion" element={<LithiumIonPage />} />
          <Route path="/lithium-ion/research" element={<LithiumResearch />} />
          <Route path="/lithium-ion/team" element={<LithiumTeamPage />} />
          <Route path="/lithium-ion/pipeline" element={<LithiumPipelinePage />} />
          <Route path="/lithium-ion/publications" element={<LithiumPublicationsPage />} />
          <Route path="/lithium-ion/models/gravimetric" element={<LithiumGravimetricPage />} />
        </Routes>
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;
