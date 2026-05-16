import { useState } from "react";
import axios from "axios";

export default function App() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const submitForm = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://127.0.0.1:8000/contact",
        form
      );

      setSuccess(true);

      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        budget: "",
        message: "",
      });

    } catch (err) {

      console.log(err);

      alert("Backend not connected");

    }
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">

        <h1 className="logo">
          VAR Buzz
        </h1>

        <div className="menu">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#solutions">Solutions</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#location">Location</a>
        </div>

      </nav>

      {/* HERO */}
      <section id="home" className="hero">

        <div className="hero-overlay">

          <h2>
            Scale Your Business With AI-Powered SaaS Solutions
          </h2>

          <p>
            Cloud-native enterprise software, AI automation,
            cyber security and digital transformation
            services for modern businesses globally.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              Start Free Trial
            </button>

            <button className="secondary-btn">
              Book Demo
            </button>

          </div>

        </div>

      </section>

      {/* SERVICES */}
      <section id="services" className="section">

        <h2>Enterprise Services</h2>

        <div className="cards">

          <div className="card">
            <h3>AI Automation</h3>

            <p>
              Intelligent AI-powered workflow automation
              systems for modern enterprises.
            </p>
          </div>

          <div className="card">
            <h3>Cloud Infrastructure</h3>

            <p>
              Secure and scalable cloud-native
              enterprise architecture solutions.
            </p>
          </div>

          <div className="card">
            <h3>Cyber Security</h3>

            <p>
              Advanced enterprise-grade protection
              and infrastructure security systems.
            </p>
          </div>

          <div className="card">
            <h3>SaaS Development</h3>

            <p>
              Modern SaaS applications for startups,
              enterprises and global businesses.
            </p>
          </div>

        </div>

      </section>

      {/* SOLUTIONS */}
      <section id="solutions" className="section dark">

        <h2>Why Businesses Choose VAR Buzz</h2>

        <div className="cards">

          <div className="card">
            <h3>99.99% Uptime</h3>

            <p>
              Enterprise-grade high availability systems.
            </p>
          </div>

          <div className="card">
            <h3>24/7 Monitoring</h3>

            <p>
              Real-time infrastructure monitoring and support.
            </p>
          </div>

          <div className="card">
            <h3>AI Analytics</h3>

            <p>
              Smart analytics and predictive business insights.
            </p>
          </div>

        </div>

      </section>

      {/* PRICING */}
      <section id="pricing" className="section">

        <h2>Pricing Plans</h2>

        <div className="cards">

          <div className="card">

            <h3>Starter</h3>

            <h1>₹999/mo</h1>

            <p>
              Startup SaaS package for small businesses.
            </p>

          </div>

          <div className="card">

            <h3>Business</h3>

            <h1>₹4999/mo</h1>

            <p>
              Advanced enterprise automation solutions.
            </p>

          </div>

          <div className="card">

            <h3>Enterprise</h3>

            <h1>Custom</h1>

            <p>
              Dedicated MNC-grade infrastructure and support.
            </p>

          </div>

        </div>

      </section>

      {/* ABOUT */}
      <section id="about" className="section dark">

        <h2>About VAR Buzz</h2>

        <p className="about-text">

          VAR Buzz Technologies delivers AI-powered SaaS
          platforms, cloud-native infrastructure,
          cyber security and enterprise automation
          services for startups, enterprises and
          modern global businesses.

        </p>

      </section>

      {/* CONTACT */}
      <section id="contact" className="section">

        <h2>
          Let’s Build Your Digital Future
        </h2>

        <form onSubmit={submitForm} className="contact-form">

          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            required
          />

          <input
            type="email"
            placeholder="Business Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Company Name"
            value={form.company}
            onChange={(e) =>
              setForm({
                ...form,
                company: e.target.value,
              })
            }
          />

          <select
            value={form.service}
            onChange={(e) =>
              setForm({
                ...form,
                service: e.target.value,
              })
            }
            required
          >
            <option value="">
              Select Service
            </option>

            <option>
              AI Automation
            </option>

            <option>
              Cloud Infrastructure
            </option>

            <option>
              Cyber Security
            </option>

            <option>
              SaaS Development
            </option>

            <option>
              Enterprise Consulting
            </option>

          </select>

          <select
            value={form.budget}
            onChange={(e) =>
              setForm({
                ...form,
                budget: e.target.value,
              })
            }
          >
            <option value="">
              Project Budget
            </option>

            <option>
              ₹10K - ₹50K
            </option>

            <option>
              ₹50K - ₹1L
            </option>

            <option>
              ₹1L+
            </option>

          </select>

          <textarea
            placeholder="Tell us about your project"
            rows="6"
            value={form.message}
            onChange={(e) =>
              setForm({
                ...form,
                message: e.target.value,
              })
            }
            required
          ></textarea>

          <button type="submit">
            Submit Inquiry
          </button>

          {success && (
            <p className="success-msg">
              Thank you. Our enterprise team will contact you shortly.
            </p>
          )}

        </form>

      </section>

      {/* LOCATION */}
      <section id="location" className="section dark">

        <h2>Our Global Office</h2>

        <iframe
          title="map"
          src="https://maps.google.com/maps?q=HITEC City Hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="450"
          style={{
            border: 0,
            borderRadius: "20px",
            marginTop: "20px",
          }}
        ></iframe>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <h2>
          VAR Buzz Technologies
        </h2>

        <p>
          AI • Cloud • SaaS • Innovation
        </p>

        <p>
          © 2026 VAR Buzz Technologies. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}