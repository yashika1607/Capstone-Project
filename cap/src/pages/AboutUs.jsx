import React from "react";
import "./AboutUs.css";
import { assets } from "../assets/assets";
const AboutUs = () => {
  return (
    <div className="about-wrapper">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="hero-content">
          <h1>About Maatisakha</h1>
          <p>
            Building Sustainable Agriculture Through Innovation & Trusted Partnerships
          </p>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="about-section">
        <div className="about-content">
          <h2>Company Overview</h2>
          <p>
            <strong>Maatisakha Agro Solutions</strong> is a modern agricultural
            platform dedicated to empowering farmers with high-quality fertilizers
            and reliable farming inputs. We bridge the gap between leading fertilizer
            manufacturers and farmers through a trusted digital marketplace.
          </p>
          <p>
            Our goal is to promote soil health, increase crop productivity, and
            support sustainable farming practices across India.
          </p>
        </div>
      </section>

      {/* MISSION VISION VALUES */}
      <section className="about-mvv">
        <div className="mvv-card">
          <h3>Our Mission</h3>
          <p>
            To provide farmers with access to premium agricultural products
            while promoting environmentally responsible farming solutions.
          </p>
        </div>

        <div className="mvv-card">
          <h3>Our Vision</h3>
          <p>
            To become India's most trusted agricultural partner through
            innovation, reliability, and strong industry collaborations.
          </p>
        </div>

        <div className="mvv-card">
          <h3>Our Values</h3>
          <p>
            Integrity, Quality, Transparency, Customer Commitment, and
            Sustainable Growth.
          </p>
        </div>
      </section>

    {/* COLLABORATORS */}
<section className="about-section">
  <h2>Our Industry Collaborators</h2>

  <div className="collaborators-grid">

    <div className="company-card">
      <img src={assets.iffco} alt="IFFCO" />
      <p>IFFCO</p>
    </div>

    <div className="company-card">
      <img src={assets.cor} alt="Coromandel" />
      <p>Coromandel International</p>
    </div>

    <div className="company-card">
      <img src={assets.rashtriya} alt="RCF" />
      <p>Rashtriya Chemicals & Fertilizers</p>
    </div>

    <div className="company-card">
      <img src={assets.yara} alt="Yara" />
      <p>Yara India</p>
    </div>

  </div>
</section>

      {/* CONTACT SECTION */}
      <section className="about-contact">
        <div className="contact-content">
          <h2>Contact Information</h2>

          <div className="contact-grid">
            <div>
              <h4>Registered Office</h4>
              <p>Maatisakha Agro Solutions</p>
              <p>Chinchwad, Pune</p>
              <p>Maharashtra, India</p>
            </div>

            <div>
              <h4>Contact Details</h4>
              <p>Email: support@maatisakha.com</p>
              <p>Phone: +91 98765 43210</p>
              <p>Working Hours: Mon - Sat (9:00 AM - 6:00 PM)</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        © {new Date().getFullYear()} Maatisakha Agro Solutions. All Rights Reserved.
      </footer>

    </div>
  );
};

export default AboutUs;