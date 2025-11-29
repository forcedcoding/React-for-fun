import React from "react";
import "../index.css";
import Button from "./Button.jsx";
import Logo from "./Logo.jsx";
import Card from "./Card.jsx";
import { Link } from "react-router-dom";


const Topbar = () => {
  return (
    <>
      <header className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/70 shadow-sm border-b border-white/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-6">
          <Logo name="Code Platform" />
          <nav className="hidden md:flex gap-4">
            
            
            
            
            <Link to="/"><Button name="Home" /></Link>
            <Link to="/catalog"><Button name="Catalog" /></Link>
            <Link to="/projects"><Button name="Projects" /></Link>
            <Link to="/about"><Button name="About" /></Link>
          </nav>
          <button className="
            px-4 py-2 rounded-full border border-gray-600 text-gray-800 font-medium 
            transition-all duration-300 hover:bg-black hover:text-white hover:border-transparent
            hover:shadow-xl hover:scale-110 active:scale-95
          ">
            Login / Signup
          </button>
        </div>
      </header>
    </>
  );
};

export default Topbar;
