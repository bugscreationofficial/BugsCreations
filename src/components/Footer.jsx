import React from 'react';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import BugsCreationLogo from './BugsCreationLogo';
import styles from './Footer.module.css';

const Footer = ({ onOpenGuide }) => {
  return (
    <footer className={styles.footer} id="contact">
      <div className={`container`}>

        {/* Top: Big text */}
        <div className={styles.bigText}>
          <h2>Let's create <span className={styles.green}>together.</span></h2>
        </div>

        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brandCol}>
            <a href="#" className={styles.logo} aria-label="Bugs Creation Home">
              <BugsCreationLogo height={48} variant="full" />
            </a>
            <p className={styles.desc}>
              Building brands with purpose, strategy, and creativity since 2024.
            </p>
            <div className={styles.socials}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Follow Bugs Creation on Facebook"><FaFacebook size={20} /></a>
              <a href="https://www.instagram.com/bugscreationofficial?igsh=OTFkNnp0bTIwZHBr" target="_blank" rel="noopener noreferrer" aria-label="Follow Bugs Creation on Instagram"><FaInstagram size={20} /></a>
              <a href="https://www.linkedin.com/company/bugscreation/posts/" target="_blank" rel="noopener noreferrer" aria-label="Follow Bugs Creation on LinkedIn"><FaLinkedin size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div className={styles.linksCol}>
            <h4>Navigate</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#work">Portfolio</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Expertise */}
          <div className={styles.linksCol}>
            <h4>Expertise</h4>
            <ul>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    if (onOpenGuide) {
                      e.preventDefault();
                      onOpenGuide('Brand Strategy & Identity');
                    }
                  }}
                >
                  Brand Strategy
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    if (onOpenGuide) {
                      e.preventDefault();
                      onOpenGuide('Web & Digital Experience');
                    }
                  }}
                >
                  UI/UX Design
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    if (onOpenGuide) {
                      e.preventDefault();
                      onOpenGuide('Performance Marketing');
                    }
                  }}
                >
                  Performance Ads
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    if (onOpenGuide) {
                      e.preventDefault();
                      onOpenGuide('Motion, Video & Production');
                    }
                  }}
                >
                  Video Production
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.contactCol}>
            <h4>Say Hello</h4>
            <a href="mailto:bugscreationofficial@gmail.com" className={styles.contactItem} aria-label="Send email to Bugs Creation">
              <Mail size={16} />
              <span>bugscreationofficial@gmail.com</span>
            </a>
            <a href="tel:+919778186821" className={styles.contactItem} aria-label="Call Bugs Creation phone number">
              <Phone size={16} />
              <span>+91 97781 86821</span>
            </a>
            <a 
              href="https://share.google/8JEi0RqhFtCE23e6J" 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.contactItem} 
              aria-label="View Bugs Creation on Google Maps"
            >
              <MapPin size={16} />
              <span>Soya Arcade, Valiyangadi, Cherooty Road, Kozhikode, Kerala 673001</span>
            </a>
          </div>
        </div>

        {/* Embedded Location Map */}
        <div className={styles.locationSection}>
          <div className={styles.locationCard}>
            <div className={styles.locationInfo}>
              <span className={styles.locationBadge}>
                <span className={styles.locationDot} aria-hidden="true" />
                Visit Our Studio
              </span>
              <h3 className={styles.locationTitle}>
                Find Us in <span className={styles.green}>Kozhikode.</span>
              </h3>
              <p className={styles.locationAddress}>
                Soya Arcade, Valiyangadi, Cherooty Road, Kozhikode, Kerala 673001
              </p>
              <a
                href="https://share.google/8JEi0RqhFtCE23e6J"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.directionsBtn}
                aria-label="Open Bugs Creation location in Google Maps"
              >
                <span>Get Directions</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className={styles.mapFrameWrap}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.159145391861!2d75.77446731171675!3d11.24970075023729!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba6597c581e7f49%3A0x37d9f94b9a3c4e8!2sBugscreation!5e0!3m2!1sen!2sin!4v1796361544750!5m2!1sen!2sin"
                title="Bugs Creation Location on Google Maps"
                className={styles.mapIframe}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <div className={styles.mapVignette} aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Bugs Creation. All rights reserved.</p>
          <p className={styles.credit}>Designed with ✦ purpose</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
