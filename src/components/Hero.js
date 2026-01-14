import { motion } from "framer-motion";
import plumber from '../assets/images/plumber.png';

export default function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-text"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>
          <p>Reliable Plumbing </p>
          <p>Services</p>
        </h1>
        <p className="paragraph">Your Trusted Local Plumber</p>
        <div className="hero-content">
          <div className="hero-buttons">
            <button className="btn blue">
              Request Service
            </button>
            <button className="btn dark call-btn">
              <div className="call-inner">
                <span className="call-icon">📞</span>
                <span className="call-text">
                  <span className="call-title">Call Now</span>
                  <span className="call-number">123-456-7890</span>
                </span>
              </div>
            </button>
          </div>
        </div>
      </motion.div>
      <motion.div
        className="hero-image"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src={plumber}
          alt="Plumber"
        />
      </motion.div>
    </section>
  );
}