import React from "react";

const scrollSec = (id) => {
  const sec = document.getElementById(id);
  if(sec){
    sec.scrollIntoView({ behavior: 'smooth'});
  }
};

const Button = (props) => {
  return (
    <button
      className={`
        relative inline-block p-px leading-6 text-[18px] text-gray-900
        bg-white rounded-xl shadow-md shadow-gray-300
        cursor-pointer transition-transform duration-300 ease-in-out
        hover:scale-105 active:scale-95 group
      `}
      onClick={() => scrollSec(props.name.toLowerCase())}
    >
      {/* Gradient glow border */}
      <span className="
        absolute inset-0 rounded-xl 
        bg-gradient-to-r from-teal-400 via-blue-500 to-purple-500
        p-[2px] opacity-0 transition-opacity duration-500 
        group-hover:opacity-100
      " />

      {/* Button body */}
      <span className="
        relative z-10 flex items-center justify-center 
        px-6 py-3 rounded-xl bg-white
      ">
        <span className="
          font-semibold tracking-wide 
          transition-all duration-500 group-hover:translate-x-1
          group-hover:text-gray-800
        ">
          {props.name}
        </span>
      </span>
    </button>
  );
};

export default Button;
