import React from "react";
import { motion } from "framer-motion";

const Card = ({ title, description }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.06 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="
        bg-white/30 backdrop-blur-sm 
        border border-gray-300
        rounded-2xl p-6
        shadow-sm 
        hover:shadow-xl 
        transition-all duration-300
        relative cursor-pointer
        group
      "
    >
      {/* Shine overlay */}
      <div className="
        absolute inset-0 
        bg-gradient-to-br from-white/40 to-transparent 
        opacity-0 group-hover:opacity-100 
        transition-opacity duration-300 pointer-events-none
      "></div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-600 mt-2 leading-snug">
        {description}{motion}
      </p>
    </motion.div>
  );
};

export default Card;
