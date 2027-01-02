import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import BugsCreationLogo from './BugsCreationLogo';
import styles from './Footer.module.css';

const Footer = ({
  onOpenGuide,
  onOpenServicesPage,
  onOpenAboutPage,
  onOpenContactPage,
  onOpenTermsPage,
}) => {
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
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    if (onOpenAboutPage) {
                      e.preventDefault();
                      onOpenAboutPage();
                    }
                  }}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    if (onOpenServicesPage) {
                      e.preventDefault();
                      onOpenServicesPage();
                    }
                  }}
                >
                  Services
                </a>
              </li>
              <li><a href="#work">Portfolio</a></li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    if (onOpenContactPage) {
                      e.preventDefault();
                      onOpenContactPage();
                    }
                  }}
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  onClick={(e) => {
                    if (onOpenTermsPage) {
                      e.preventDefault();
                      onOpenTermsPage();
                    }
                  }}
                >
                  Terms &amp; Conditions
                </a>
              </li>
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

        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Bugs Creation. All rights reserved.</p>
          <div className={styles.bottomRight}>
            <a
              href="#terms"
              className={styles.legalLink}
              onClick={(e) => {
                if (onOpenTermsPage) {
                  e.preventDefault();
                  onOpenTermsPage();
                }
              }}
            >
              Terms &amp; Conditions
            </a>
            <span className={styles.legalSep} aria-hidden="true">•</span>
            <p className={styles.credit}>Designed with ✦ purpose</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
