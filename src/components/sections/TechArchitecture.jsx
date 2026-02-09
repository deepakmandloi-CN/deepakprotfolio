import React from 'react';
import { Cpu, Wifi, Battery, Server, Activity, Database } from 'lucide-react';

const TechArchitecture = () => {
    const specs = [
        { label: 'Field Strength', value: '45.2 Tesla' },
        { label: 'Refresh Rate', value: '800 THz' },
        { label: 'Core Temp', value: '-271.4 °C' },
        { label: 'Power Draw', value: '4.2 GW' },
    ];

    const modules = [
        { name: 'Propulsion Control', icon: Cpu, status: 'Active' },
        { name: 'Nav Systems', icon: Wifi, status: 'Online' },
        { name: 'Zero-Point Reactor', icon: Battery, status: 'Stable' },
        { name: 'Life Support', icon: Activity, status: 'Nominal' },
        { name: 'Data Core', icon: Database, status: 'Syncing' },
        { name: 'AI Interface', icon: Server, status: 'Standby' },
    ];

    return (
        <section className="tech-section" id="tech">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Technical <span className="text-gradient">Architecture</span></h2>
                    <p className="section-subtitle">System schematics and operational parameters.</p>
                </div>

                <div className="tech-container">
                    {/* Visual Blueprint Area */}
                    <div className="blueprint-visual">
                        <div className="blueprint-grid"></div>
                        <div className="blueprint-content">
                            <div className="engine-schematic">
                                <div className="core-ring"></div>
                                <div className="emitter-nodes">
                                    {[...Array(8)].map((_, i) => (
                                        <div key={i} className="node" style={{ transform: `rotate(${i * 45}deg) translateY(-80px)` }}></div>
                                    ))}
                                </div>
                            </div>
                            <div className="blueprint-labels">
                                <span className="label top-left">EM-DRIVE V4</span>
                                <span className="label bottom-right">CONFIDENTIAL</span>
                            </div>
                        </div>
                    </div>

                    {/* Specs and Modules */}
                    <div className="specs-panel">
                        <div className="specs-grid">
                            {specs.map((spec, idx) => (
                                <div key={idx} className="spec-item">
                                    <span className="spec-label">{spec.label}</span>
                                    <span className="spec-value">{spec.value}</span>
                                </div>
                            ))}
                        </div>

                        <h3 className="modules-header">System Modules</h3>
                        <div className="modules-list">
                            {modules.map((mod, idx) => (
                                <div key={idx} className="module-row">
                                    <div className="module-info">
                                        <mod.icon size={18} className="module-icon" />
                                        <span>{mod.name}</span>
                                    </div>
                                    <span className="module-status">{mod.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechArchitecture;
