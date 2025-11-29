import React from "react";

const Logo = ({ name = "Code Platform", className = "" }) => {
  // Generate initials dynamically
  const initials = name
    .split(" ")
    .map(word => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <div className={`flex items-center gap-3 cursor-pointer select-none ${className}`}>
        
        {/* Rotating initials icon */}
        <div className="
          relative w-12 h-12 rounded-full
          bg-white text-gray-900
          flex items-center justify-center
          font-bold text-lg
          tracking-wider
          shadow-lg
          animate-logo-spin
        ">
          {/* Colored neon ring */}
          <span className="
            pointer-events-none absolute inset-0 rounded-full
            bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600
            opacity-70 blur-[2px]
          "></span>

          {/* Initials */}
          <span className="relative z-10">
            {initials}
          </span>
        </div>

        {/* Brand text */}
        <span className="text-xl font-semibold text-gray-800 tracking-wide">
          {name}
        </span>
      </div>

      <style>{`
        @keyframes logo-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .animate-logo-spin {
          animation: logo-spin 6s linear infinite;
        }
      `}</style>
    </>
  );
};

export default Logo;
