import React, { useState } from 'react';
import './Footer.css';

const Footer = ({ onReserveClick }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="my-footer">
      <div className="my-footer__inner">
        <div className="my-footer__top">
          <div className="my-footer__brand">
            <a href="#" className="my-footer__logo">
              MASALA YARD
            </a>
            <p className="my-footer__tagline">
              Regional Indian cuisine, served family-style over open tandoor fire in the heart of Portland, Oregon.
            </p>
            <div className="my-footer__socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                IG
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                FB
              </a>
              <a href="https://google.com" target="_blank" rel="noreferrer" aria-label="Google Maps">
                GM
              </a>
            </div>
          </div>

          <div className="my-footer__newsletter">
            <span className="my-footer__eyebrow">SEASONAL MENU &amp; EVENTS</span>
            <h3 className="my-footer__news-title">Join the Family Table</h3>
            <p className="my-footer__news-desc">
              Get first access to weekend thali specials, Diwali feasts, and chef tasting nights.
            </p>
            {subscribed ? (
              <div className="my-footer__success">
                Welcome to Masala Yard — check your inbox for a table treat.
              </div>
            ) : (
              <form className="my-footer__form" onSubmit={handleSubmit}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit">JOIN</button>
              </form>
            )}
          </div>
        </div>

        <div className="my-footer__grid">
          <div className="my-footer__col">
            <h4>Explore</h4>
            <ul>
              <li><a href="#menu">Dinner Menu</a></li>
              <li><a href="#gallery">Food &amp; Space Gallery</a></li>
              <li><a href="#location">Find Us</a></li>
              <li>
                <button
                  type="button"
                  className="my-footer__link-btn"
                  onClick={() => onReserveClick?.()}
                >
                  Reserve a Table
                </button>
              </li>
            </ul>
          </div>

          <div className="my-footer__col">
            <h4>Location &amp; Contact</h4>
            <p>214 Trestle Row</p>
            <p>Portland, OR 97209</p>
            <a href="tel:+15035550142" className="my-footer__phone">
              (503) 555-0142
            </a>
            <a href="mailto:hello@masalayard.com" className="my-footer__email">
              hello@masalayard.com
            </a>
          </div>

          <div className="my-footer__col my-footer__col--hours">
            <div className="my-footer__hours-header">
              <h4>Dining Hours</h4>
              <span className="my-footer__badge">Walk-ins Welcome</span>
            </div>
            <div className="my-footer__hours-list">
              <div className="my-footer__hours-row">
                <span>Mon – Thu</span>
                <span>5:00 PM – 10:00 PM</span>
              </div>
              <div className="my-footer__hours-row">
                <span>Fri – Sat</span>
                <span>5:00 PM – 11:00 PM</span>
              </div>
              <div className="my-footer__hours-row">
                <span>Sunday</span>
                <span>4:30 PM – 9:30 PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="my-footer__bottom">
          <p>© {new Date().getFullYear()} MASALA YARD. ALL RIGHTS RESERVED.</p>
          <div className="my-footer__legal">
            <a href="#privacy">Privacy Policy</a>
            <span>•</span>
            <a href="#terms">Terms of Service</a>
            <span>•</span>
            <a href="#accessibility">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
