import React, { useState } from 'react';
import styles from './FAQ.module.css';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`${styles.item} ${isOpen ? styles.isOpen : ''}`}>
      <button 
        className={styles.question}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <span className={styles.icon}>{isOpen ? '━' : '╋'}</span>
      </button>
      <div className={styles.answer}>
        <div className={styles.answerInner}>
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqData = [
    { question: 'What is the Crystal Paradigm?', answer: 'It is a futuristic design philosophy that combines high-fidelity 3D environments with responsive, interactive web technology to create immersive digital brands.' },
    { question: 'How do I start a project with you?', answer: 'Click the "Get Started" button on our home page or reach out through our contact session to schedule a discovery call.' },
    { question: 'Do you offer custom 3D modeling?', answer: 'Yes, our team specializes in bespoke 3D assets optimized for real-time web delivery using tools like Spline and Three.js.' },
    { question: 'Is the platform mobile responsive?', answer: 'Absolutely. Every experience is engineered with an "Adaptive First" mindset, ensuring fluid performance on everything from mobile phones to 4K displays.' }
  ];

  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.container}>
        <div className={styles.layout}>
          {/* Left Column: Title */}
          <div className={styles.header}>
            <span className={styles.eyebrow}>Insights</span>
            <h2 className={styles.title}>Common <br /><span className={styles.accent}>Queries</span></h2>
          </div>

          {/* Right Column: Accordion */}
          <div className={styles.content}>
            {faqData.map((item, i) => (
              <FAQItem key={i} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
