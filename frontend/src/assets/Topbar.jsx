import React from "react";
import "../index.css";
import Button from "./Button.jsx";
import Logo from "./Logo.jsx";
import { Link, useNavigate } from "react-router-dom";
import { useGlobal } from "../context/GlobalContext.jsx";

const Topbar = () => {
  const { username } = useGlobal();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/70 shadow-sm border-b border-white/40">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-6">

        <Logo name="Code Platform" />

        {/* Navbar */}
        <nav className="hidden md:flex gap-4">
          <Link to="/"><Button name="Home" /></Link>
          <Link to="/catalog"><Button name="Catalog" /></Link>
          <Link to="/projects"><Button name="Projects" /></Link>
          <Link to="/about"><Button name="About" /></Link>
        </nav>

        {/* Username / Login Button */}
        {username ? (
          <span className="font-semibold text-blue-700 text-lg">
            {username}
          </span>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="
              px-4 py-2 rounded-full border border-gray-600 text-gray-800 font-medium 
              transition-all duration-300 hover:bg-black hover:text-white hover:border-transparent
              hover:shadow-xl hover:scale-110 active:scale-95
            "
          >
            Login
          </button>
        )}

      </div>
    </header>
  );
};

export default Topbar;
