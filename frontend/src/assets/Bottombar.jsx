import React from "react";
import Logo from "./Logo";

const Bottombar = () => {
  return (
    <>
      <section
        id="about"
        className="
          min-h-screen 
          bg-white/70 backdrop-blur-xl
          border-t border-white/40 shadow-inner
          px-6 py-20
          flex flex-col gap-20
        "
      >
        {/* Top - Brand + Navigation */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="group">
            <Logo
              name="Code Platform"
              className="scale-100 group-hover:scale-105 transition-transform duration-500"
            />
            <p className="text-gray-600 text-sm mt-3">
              A futuristic learning and development hub where students explore,
              create, and grow together. 🚀
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-list">
              {["Home", "Catalog", "Projects", "About"].map((item, i) => (
                <li key={i} className="footer-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="footer-heading">Contact Us</h3>
            <ul className="footer-list">
              <li>Email: support@codeplatform.com</li>
              <li>Phone: +91 98765 43210</li>
              <li>Location: India</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="footer-heading">Connect</h3>
            <div className="flex gap-4 mt-2">
              {["🌐", "📘", "📸", "🐦"].map((ic, index) => (
                <span
                  key={index}
                  className="
                    text-2xl cursor-pointer 
                    hover:scale-125 hover:rotate-6 
                    transition-transform duration-300
                  "
                >
                  {ic}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Middle - Contact Form */}
        <div className="max-w-4xl mx-auto bg-white/50 shadow-lg rounded-2xl p-10 border backdrop-blur-lg">
          <h2 className="text-3xl font-bold text-center mb-6">
            Have Questions? Reach Out!
          </h2>

          <form className="grid sm:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="input"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="input"
            />
            <textarea
              placeholder="Message"
              className="input sm:col-span-2 h-32"
            ></textarea>
            <button
              className="
                sm:col-span-2 bg-blue-600 hover:bg-blue-700
                text-white py-3 rounded-lg font-medium
                transition-transform hover:scale-105 active:scale-95 
              "
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Bottom - Footer */}
        <div
          className="
            text-center text-gray-600 text-sm pt-10 border-t
            border-white/40
          "
        >
          © {new Date().getFullYear()} Code Platform — Innovating Future Engineers ✨
        </div>
      </section>

      {/* Internal Styles */}
      <style>{`
        .footer-heading {
          font-size: 1.15rem;
          font-weight: 600;
          color: #111;
          margin-bottom: 10px;
        }
        .footer-list {
          list-style: none;
          padding: 0;
        }
        .footer-item {
          margin: 6px 0;
          color: #555;
          font-size: 0.95rem;
          cursor: pointer;
          transition: 0.25s;
        }
        .footer-item:hover {
          color: #0d6efd;
          transform: translateX(6px);
        }
        .input {
          padding: 12px 15px;
          background: #f9fafb;
          border: 1px solid #ddd;
          border-radius: 8px;
          outline: none;
          transition: 0.3s;
        }
        .input:focus {
          border-color: #0d6efd;
          box-shadow: 0 0 6px rgba(13,110,253,0.3);
        }
      `}</style>
    </>
  );
};

export default Bottombar;
