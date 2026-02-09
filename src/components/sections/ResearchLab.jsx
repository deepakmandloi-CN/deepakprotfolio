import React from 'react';
import { Zap, Globe, Shield, RefreshCw, Atom } from 'lucide-react';

const ResearchLab = () => {
    const theories = [
        {
            title: 'Negative Mass',
            desc: 'Hypothetical matter with negative inertial mass. Could be used to stabilize wormholes or create "push" gravity fields.',
            icon: Atom
        },
        {
            title: 'Zero-Point Energy',
            desc: 'Harvesting the quantum vacuum fluctuations. A potential limitless energy source required for high-energy propulsion.',
            icon: Zap
        },
        {
            title: 'Space-Time Warping',
            desc: 'Contracting space in front of a vessel and expanding it behind. The theoretical basis of the Alcubierre Drive.',
            icon: Globe
        }
    ];

    const useCases = [
        {
            title: 'Interstellar Transport',
            desc: 'Reducing travel time to Proxima Centauri from 6,000 years to 4 years.',
            icon: RefreshCw
        },
        {
            title: 'Planetary Defense',
            desc: 'Deflecting near-Earth objects using gravitational tractors without physical impact.',
            icon: Shield
        }
    ];

    return (
        <section className="research-section" id="research">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Antigravity <span className="text-gradient">Research</span></h2>
                    <p className="section-subtitle">Exploring the theoretical foundations of mass manipulation.</p>
                </div>

                <div className="research-grid">
                    <div className="vision-block">
                        <h3>The Vision</h3>
                        <p>
                            Current aerospace technology is limited by the tyranny of the rocket equation.
                            My research focuses on propellant-less propulsion systems that exploit
                            loopholes in General Relativity and Quantum Field Theory.
                        </p>
                        <div className="stat-row">
                            <div className="stat">
                                <span className="stat-val">0</span>
                                <span className="stat-label">Propellant</span>
                            </div>
                            <div className="stat">
                                <span className="stat-val">99%</span>
                                <span className="stat-label">Light Speed</span>
                            </div>
                            <div className="stat">
                                <span className="stat-val">∞</span>
                                <span className="stat-label">Range</span>
                            </div>
                        </div>
                    </div>

                    <div className="theories-container">
                        <h3>Core Theories</h3>
                        <div className="cards-grid">
                            {theories.map((theory, idx) => (
                                <div key={idx} className="theory-card card-glass">
                                    <div className="card-icon-wrapper">
                                        <theory.icon size={28} />
                                    </div>
                                    <h4>{theory.title}</h4>
                                    <p>{theory.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="use-cases-container">
                    <h3>Applied Antigravity</h3>
                    <div className="use-cases-grid">
                        {useCases.map((useCase, idx) => (
                            <div key={idx} className="use-case-card">
                                <useCase.icon size={24} className="uc-icon" />
                                <div>
                                    <h4>{useCase.title}</h4>
                                    <p>{useCase.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ResearchLab;
