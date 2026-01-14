import logo from '../assets/images/logo.png';
import phoneIcon from '../assets/images/phoneIcon.png';
import { useState } from 'react';


export default function Header() {
  const [active, setActive] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="Plumbing Services Logo" />
      </div>
      <div className="burger" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '☰'}
      </div>
      <nav className={`nav desktop-nav`}>
        <a
          href="#"
          onClick={() => setActive('home')}
          className={active === 'home' ? 'active' : ''}
        >
          Home
        </a>
        <a
          href="#"
          onClick={() => setActive('about')}
          className={active === 'about' ? 'active' : ''}
        >
          About
        </a>
        <a
          href="#"
          onClick={() => setActive('services')}
          className={active === 'services' ? 'active' : ''}
        >
          Services
        </a>
        <a
          href="#"
          onClick={() => setActive('pricing')}
          className={active === 'pricing' ? 'active' : ''}
        >
          Pricing
        </a>
      </nav>
      <div className="header-actions desktop-actions">
        <div className="phone-block">
          <img src={phoneIcon} alt="Phone" className="phone-icon" />
          <div className="phone-text">
            <span className="phone-top">24/7 Emergency Call</span>
            <span className="phone-number">123-456-7890</span>
          </div>
        </div>
        <button className="btn orange">Get a Quote</button>
      </div>
      <nav className={`mobile-menu ${isOpen ? 'show' : ''}`}>
        <a
          href="#"
          onClick={() => { setActive('home'); setIsOpen(false); }}
          className={active === 'home' ? 'active' : ''}
        >
          Home
        </a>
        <a
          href="#"
          onClick={() => { setActive('about'); setIsOpen(false); }}
          className={active === 'about' ? 'active' : ''}
        >
          About
        </a>
        <a
          href="#"
          onClick={() => { setActive('services'); setIsOpen(false); }}
          className={active === 'services' ? 'active' : ''}
        >
          Services
        </a>
        <a
          href="#"
          onClick={() => { setActive('pricing'); setIsOpen(false); }}
          className={active === 'pricing' ? 'active' : ''}
        >
          Pricing
        </a>
        <div className="mobile-call">
          <img src={phoneIcon} alt="Phone" className="phone-icon" />
          <div className="phone-text">
            <span className="phone-top">24/7 Emergency Call</span>
            <span className="phone-number">123-456-7890</span>
          </div>
        </div>
        <button className="btn orange">Get a Quote</button>
      </nav>
    </header>
  );
}