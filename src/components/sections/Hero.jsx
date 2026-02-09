import React from 'react';
import { ArrowRight, Atom } from 'lucide-react';

const Hero = () => {
    return (
        <section className="hero-section" id="mission">
            <div className="container hero-content">
                <div className="hero-text">
                    <div className="badge">
                        <span className="pulse-dot"></span>
                        System Online: v2.0.4
                    </div>
                    <h1 className="hero-title">
                        Defying <span className="text-gradient">Gravity.</span><br />
                        Designing the <span className="text-outline">Future.</span>
                    </h1>
                    <p className="hero-subtitle">
                        Exploring the boundaries of propulsion physics and aerospace engineering through
                        code, simulation, and radical imagination.
                    </p>
                    <div className="hero-actions">
                        <a href="#research" className="btn btn-primary">
                            Explore Research <ArrowRight size={18} />
                        </a>
                        <a href="#about" className="btn btn-secondary">
                            View Profile
                        </a>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="floating-sphere">
                        <div className="sphere-grid"></div>
                        <div className="orbital-ring ring-1"></div>
                        <div className="orbital-ring ring-2"></div>
                        <div className="core-glow">
                            <Atom size={64} className="core-icon" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="scroll-indicator">
                <span>SCROLL TO INITIALIZE</span>
                <div className="line"></div>
            </div>
        </section>
    );
};

export default Hero;
