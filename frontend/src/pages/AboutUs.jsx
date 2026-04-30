import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

const AboutUs = () => {
    useEffect(() => {
        const handleScroll = () => {
            const elements = document.querySelectorAll('.animate-on-scroll');
            elements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if(rect.top < window.innerHeight * 0.85) {
                    el.classList.add('is-visible');
                }
            });
        };
        window.addEventListener('scroll', handleScroll);
        // Trigger once on mount
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="about-page">
            <section className="about-hero animate-fade-in">
                <div className="about-hero-bg">
                    <div className="blob blob-1"></div>
                    <div className="blob blob-2"></div>
                </div>
                <div className="container about-hero-content">
                    <h1>Our Story</h1>
                    <p>We are a movement of ordinary people doing extraordinary things to end hunger in India. Discover why we started and where we are heading.</p>
                </div>
            </section>

            <section className="mission-vision container">
                <div className="mv-card animate-on-scroll slide-up">
                    <div className="mv-image">
                        <img src="/images/about_mission.png" alt="Our Mission" />
                    </div>
                    <h2>Our Mission</h2>
                    <p>To ensure that no surplus food gets wasted and instead reaches the plates of undernourished children and vulnerable communities safely and efficiently.</p>
                </div>
                <div className="mv-card animate-on-scroll slide-up delay-200">
                    <div className="mv-image">
                        <img src="/images/about_vision.png" alt="Our Vision" />
                    </div>
                    <h2>Our Vision</h2>
                    <p>A malnutrition-free India where every individual has access to daily nutritious meals, and food wastage is completely eliminated through technology and community effort.</p>
                </div>
            </section>

            <section className="about-stats container animate-on-scroll fade-in">
                <div className="stat-box">
                    <h3>23 Cr+</h3>
                    <p>Meals Served</p>
                </div>
                <div className="stat-box delay-100">
                    <h3>150+</h3>
                    <p>Cities Covered</p>
                </div>
                <div className="stat-box delay-200">
                    <h3>2,300+</h3>
                    <p>Partner NGOs</p>
                </div>
            </section>

            <section className="core-values container">
                <h2 className="text-center animate-on-scroll fade-in">Our Core Values</h2>
                <div className="values-grid">
                    {[
                        { title: 'Empathy', desc: 'Putting ourselves in the shoes of those we serve.' },
                        { title: 'Transparency', desc: 'Clear tracking of every meal from donor to receiver.' },
                        { title: 'Innovation', desc: 'Using tech to solve the complex logistics of food delivery.' },
                        { title: 'Community', desc: 'We are powered by thousands of local hunger heroes.' }
                    ].map((val, idx) => (
                        <div key={idx} className="value-item animate-on-scroll zoom-in" style={{ transitionDelay: `${idx * 100}ms` }}>
                            <h3>{val.title}</h3>
                            <p>{val.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="about-cta animate-fade-in delay-300">
                <div className="container text-center">
                    <h2>Ready to make an impact?</h2>
                    <p>Join thousands of donors and volunteers already making a difference.</p>
                    <Link to="/login" className="btn btn-white btn-lg mt-4 animated-btn">Join the Movement</Link>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
