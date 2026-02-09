import React from 'react';
import { Mail, Github, Linkedin, Twitter, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section className="contact-section" id="contact">
            <div className="container contact-container">
                <div className="contact-content">
                    <h2 className="section-title">Initialize <span className="text-gradient">Uplink</span></h2>
                    <p className="contact-text">
                        Ready to collaborate on the future of propulsion?
                        Transmit your frequency.
                    </p>

                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <input type="text" placeholder="Identity (Name)" className="form-input" />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="Signal Origin (Email)" className="form-input" />
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Transmission Content..." className="form-input form-textarea"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-block">
                            Send Transmission <Send size={18} />
                        </button>
                    </form>

                    <div className="social-links">
                        <a href="#" className="social-link"><Github size={24} /></a>
                        <a href="#" className="social-link"><Linkedin size={24} /></a>
                        <a href="#" className="social-link"><Twitter size={24} /></a>
                        <a href="mailto:contact@antigravity.lab" className="social-link"><Mail size={24} /></a>
                    </div>
                </div>

                <footer className="footer">
                    <p>© 2026 Antigravity Lab. All rights reserved.</p>
                    <p className="footer-small">Clearance Code: OMEGA-9</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
