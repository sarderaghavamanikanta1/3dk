import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { ArrowLeft, Database, Cpu, Activity, FlaskConical, CheckCircle2, FileText, Share2, Hexagon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./Pipeline.css";

/* ─── Effect: Energy Particle Stream Background ─── */
const ParticleBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animRef = useRef<number>(0);
    
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        
        const resize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resize();
        window.addEventListener("resize", resize);
        
        type P = {
            x: number;
            y: number;
            vx: number;
            vy: number;
            life: number;
            size: number;
            cyan: boolean;
        };
        
        const N = 300;
        const particles: P[] = Array.from({ length: N }, () => ({
            x: Math.random() * (canvas.width || 800),
            y: Math.random() * (canvas.height || 1200),
            vx: (Math.random() - 0.5) * 0.5,
            vy: -(1 + Math.random() * 2.8),
            life: Math.random(),
            size: 0.8 + Math.random() * 2,
            cyan: Math.random() > 0.35,
        }));
        
        const tick = () => {
            const W = canvas.width;
            const H = canvas.height;
            ctx.fillStyle = "rgba(4,6,14,0.01)";
            ctx.fillRect(0, 0, W, H);
            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                p.life += 0.003;
                if (p.y < 0 || p.life > 1) {
                    p.y = H;
                    p.x = Math.random() * W;
                    p.life = 0;
                }
                const alpha = (1 - p.life) * 0.05;
                ctx.globalAlpha = alpha;
                ctx.strokeStyle = p.cyan ? "rgba(0, 229, 255, 1)" : "rgba(0, 229, 255, 0.4)";
                ctx.lineWidth = p.size;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p.x - p.vx * 6, p.y - p.vy * 6);
                ctx.stroke();
            });
            ctx.globalAlpha = 1;
            animRef.current = requestAnimationFrame(tick);
        };
        tick();
        return () => {
            cancelAnimationFrame(animRef.current);
            window.removeEventListener("resize", resize);
        };
    }, []);
    
    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 0,
            }}
        />
    );
};

const pipelineSteps = [
    {
        id: 1,
        title: "LITERATURE MINING",
        desc: "Automated extraction of 1,400+ data points from validated academic papers using NLP.",
        icon: <FileText size={24} />,
        status: "complete",
        stats: { papers: "50+", entities: "15k+" }
    },
    {
        id: 2,
        title: "DATA CURATION",
        desc: "Normalizing precursor chemistry, synthesis temperatures, and specific capacity values.",
        icon: <Database size={24} />,
        status: "complete",
        stats: { validated: "98.2%", outliers: "1.8%" }
    },
    {
        id: 3,
        title: "ML MODEL INGESTION",
        desc: "Training Random Forest and XGBoost regressors to identify non-linear material properties.",
        icon: <Cpu size={24} />,
        status: "active",
        stats: { accuracy: "0.92 R²", epoch: "450/500" }
    },
    {
        id: 4,
        title: "GENERATIVE PREDICTION",
        desc: "Synthesizing novel latent energy-density lattice configurations.",
        icon: <Share2 size={24} />,
        status: "pending",
        stats: { generated: "0", targeted: "1M+" }
    },
    {
        id: 5,
        title: "EXPERIMENTAL VALIDATION",
        desc: "Cross-referencing generative models with real-world lab synthesis viability.",
        icon: <FlaskConical size={24} />,
        status: "pending",
        stats: { ready: "FALSE", queue: "0" }
    }
];

const LithiumPipelinePage: React.FC = () => {
    const navigate = useNavigate();
    const { scrollYProgress } = useScroll();
    const [activeNode, setActiveNode] = useState<number>(3);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="scp-pipeline-wrapper">
            <Navbar />
            <ParticleBackground />
            
            <header className="pipeline-header">
                <div className="back-btn" onClick={() => navigate('/lithium-ion')}>
                    <ArrowLeft size={24} />
                    <span>BACK TO MENU</span>
                </div>
                <div className="p-title">
                    <Hexagon className="rotate-slow" size={24} color="#00e5ff" />
                    <h2 style={{ color: '#00e5ff' }}>DATA_PIPELINE // LI-01</h2>
                </div>
            </header>

            <main className="pipeline-main" style={{ marginTop: '80px' }}>
                <div className="pipeline-container">
                    {/* SVG Connector Line */}
                    <div className="pipeline-svg-container">
                        <svg className="pipeline-svg" preserveAspectRatio="none">
                            <motion.line 
                                x1="50%" y1="0%" 
                                x2="50%" y2="100%" 
                                stroke="var(--border-light)" 
                                strokeWidth="2" 
                                strokeDasharray="10 10" 
                            />
                            <motion.line 
                                x1="50%" y1="0%" 
                                x2="50%" y2="100%" 
                                stroke="var(--accent-cyan)" 
                                strokeWidth="4"
                                style={{ pathLength: scrollYProgress, filter: 'drop-shadow(0 0 8px var(--accent-cyan))' }}
                            />
                        </svg>
                        
                        {/* Flowing Data Packets */}
                        {[1, 2, 3, 4, 5].map((i) => (
                            <motion.div
                                key={i}
                                className="data-packet"
                                animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
                                transition={{ duration: 4, repeat: Infinity, delay: i * 0.8, ease: "linear" }}
                            />
                        ))}
                    </div>

                    <div className="pipeline-nodes">
                        {pipelineSteps.map((step, index) => (
                            <motion.div 
                                className={`pipeline-node ${step.status} ${activeNode === step.id ? 'focused' : ''}`}
                                key={step.id}
                                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: false, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                onMouseEnter={() => setActiveNode(step.id)}
                            >
                                <div className="node-content">
                                    <div className="node-icon-wrapper">
                                        <div className="icon-glow"></div>
                                        {step.icon}
                                    </div>
                                    <div className="node-details">
                                        <div className="node-meta">
                                            <span className="step-num">STEP 0{step.id}</span>
                                            <span className={`status-badge ${step.status}`}>
                                                {step.status.toUpperCase()}
                                            </span>
                                        </div>
                                        <h3>{step.title}</h3>
                                        <p>{step.desc}</p>
                                        
                                        {/* Dynamic Stats Grid */}
                                        <div className="node-stats">
                                            {Object.entries(step.stats).map(([k, v], i) => (
                                                <div className="stat-pill" key={i}>
                                                    <span className="s-label">{k.toUpperCase()}</span>
                                                    <span className="s-val">{v as React.ReactNode}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* HUD Overlay for detail view */}
                <AnimatePresence>
                    {activeNode === 3 && (
                        <motion.div 
                            className="active-hud-overlay"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                        >
                            <div className="hud-header">LIVE_TRAINING_MONITOR</div>
                            <div className="hud-chart">
                                {[...Array(20)].map((_, i) => (
                                    <motion.div 
                                        key={i} 
                                        className="hud-bar" 
                                        animate={{ height: [`${Math.random() * 40 + 20}%`, `${Math.random() * 80 + 20}%`, `${Math.random() * 40 + 20}%`] }}
                                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                                    />
                                ))}
                            </div>
                            <div className="hud-metrics">
                                <span>LOSS: 0.041</span>
                                <span>VAL_LOSS: 0.045</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
            <Footer />
        </div>
    );
};

export default LithiumPipelinePage;
