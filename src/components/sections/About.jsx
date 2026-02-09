import React from 'react';
import { Rocket, Brain, Code, Terminal, Layers, Atom } from 'lucide-react';

const About = () => {
    const skills = [
        { name: 'Aerospace Systems', icon: Rocket, level: 'Advanced' },
        { name: 'Neural Architectures', icon: Brain, level: 'Advanced' },
        { name: 'React & Three.js', icon: Code, level: 'Expert' },
        { name: 'Physics Simulation', icon: Terminal, level: 'Intermediate' },
        { name: 'System Design', icon: Layers, level: 'Expert' },
        { name: 'Quantum Theory', icon: Atom, level: 'Research' },
    ];

    const timeline = [
        { year: '2023', title: 'The Spark', desc: 'Synthesized aerospace concepts with AI models.' },
        { year: '2024', title: 'Prototype 1', desc: 'Developed first EM propulsion simulation engine.' },
        { year: '2025', title: 'Antigravity Lab', desc: 'Founded the digital research facility.' },
        { year: 'Future', title: 'Orbital Test', desc: 'Planned deployment of scale model.' },
    ];

    return (
        <section className="about-section" id="about">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Innovator <span className="text-gradient">Mindset</span></h2>
                    <p className="section-subtitle">Bridging the gap between theoretical physics and digital reality.</p>
                </div>

                <div className="about-grid">
                    <div className="bio-card card-glass">
                        <h3>Mission Statement</h3>
                        <p>
                            I am a creative technologist obsessed with the impossible. My work combines
                            rigorous scientific research with cutting-edge software engineering to build
                            tools, simulations, and narratives that push humanity forward.
                        </p>
                        <p className="highlight-text">
                            "To define the future, one must first defy the constraints of the present."
                        </p>
                    </div>

                    <div className="skills-grid">
                        {skills.map((skill) => (
                            <div key={skill.name} className="skill-card card-hover">
                                <skill.icon size={24} className="skill-icon" />
                                <span className="skill-name">{skill.name}</span>
                                <span className="skill-level">{skill.level}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="timeline-container">
                    <h3 className="timeline-header">Trajectory</h3>
                    <div className="timeline">
                        {timeline.map((item, index) => (
                            <div key={index} className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-year">{item.year}</div>
                                <div className="timeline-content">
                                    <h4>{item.title}</h4>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
