import React from "react";

const Home = ({
  title = "Discover Your Next Adventure",
  subtitle = "Explore beautiful destinations and create unforgettable memories.",
  buttonLabel = "Start Exploring",
  onButtonClick = () => {}
}) => {
  return (
    <section className="w-full h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-blue-50 to-blue-200">
    
      <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-800 drop-shadow-md animate-fadeIn">
        {title}
      </h1>

      <p className="mt-4 text-lg sm:text-xl text-gray-700 max-w-xl animate-fadeIn animation-delay-200">
        {subtitle}
      </p>

      <button
        onClick={onButtonClick}
        className="
          mt-8 px-6 py-3 text-lg font-semibold rounded-full 
          bg-blue-600 text-white shadow-lg
          transition-transform duration-300
          hover:scale-110 hover:bg-blue-700 active:scale-95
        "
      >
        {buttonLabel}
      </button>
    </section>
  );
};

export default Home;
