import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="contact-bg-curve"></div>

            <div className="contact-container">
                {/* Header Sub-section */}
                <div className="contact-header fade-in">
                    <h1>Have Some Question?</h1>
                    <p>
                        Thank you for your interest in our services. Please fill out the form below or e-mail us at <a href="mailto:hello@sharefood.com">hello@sharefood.com</a> and we will get back to you promptly regarding your request.
                    </p>
                </div>

                <div className="contact-grid">
                    {/* Left Side: Art and Contact Details */}
                    <div className="contact-info-section slide-up">
                        <img 
                            src="/contact-envelope.png" 
                            alt="Contact Support Details" 
                            className="contact-envelope-img" 
                        />
                        
                        <div className="contact-details">
                            <h2>Get in touch</h2>
                            
                            <div className="info-item">
                                <div className="info-icon">📞</div>
                                <div className="info-text">
                                    <p>+1-760-284-3410</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">✉️</div>
                                <div className="info-text">
                                    <p>hello@sharefood.com</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">📍</div>
                                <div className="info-text">
                                    <p>931 Abia Martin Drive, PA</p>
                                    <span>Pennsylvania - 18104</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: The Contact Form */}
                    <div className="contact-form-section slide-up delay-100">
                        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); }}>
                            
                            <div className="form-group split">
                                <div>
                                    <input type="text" placeholder="👤 First Name *" required />
                                </div>
                                <div>
                                    <input type="text" placeholder="👤 Last Name" />
                                </div>
                            </div>

                            <div className="form-group">
                                <input type="tel" placeholder="📞 Phone *" required />
                            </div>

                            <div className="form-group">
                                <input type="email" placeholder="✉️ Email *" required />
                            </div>

                            <div className="form-group">
                                <textarea placeholder="📝 Message" rows="5"></textarea>
                            </div>

                            <button type="submit" className="btn-send">
                                SEND MESSAGE
                            </button>

                            <p className="privacy-notice">
                                ShareFood will not sell, share, or trade customer information. Your privacy is very important to us.
                            </p>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
