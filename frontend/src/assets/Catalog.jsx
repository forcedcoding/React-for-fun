import React from "react";

const items = [
  { title: "Mountain Getaway", description: "Explore the best trekking routes" },
  { title: "Beach Paradise", description: "Relax at beautiful coastlines" },
  { title: "City Lights", description: "Experience vibrant metro life" },
  { title: "Historical Tour", description: "Travel back in time" },
];

const Catalog = () => {
  return (
    <div className="min-h-screen bg-white py-16">
      <h2 className="mt-15 text-5xl font-bold text-center mb-10 text-gray-800">
        Catalog
      </h2>

      {/* Category Buttons */}
      <div className="flex justify-center gap-4 mb-10">
        <button className="px-4 py-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition">
          All
        </button>
        <button className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
          Beaches
        </button>
        <button className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
          Mountains
        </button>
        <button className="px-4 py-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
          Adventure
        </button>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-10 max-w-6xl mx-auto">
        {items.map((item, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-gray-100 to-white shadow-lg p-6 rounded-2xl hover:scale-105 hover:shadow-xl transition"
          >
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 text-gray-600">{item.description}</p>
            <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
              Explore
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Catalog;
