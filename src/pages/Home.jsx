import React from "react";

const Home = () => {
  return (
    <div className="bg-gray-900 text-white font-sans min-h-screen">
      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 animate-fadeInUp">
          Welcome to <span className="text-blue-400">Your World</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-xl animate-fadeInUp delay-200">
          Build modern web experiences with{" "}
          <span className="text-blue-400">TailwindCSS</span> and smooth
          animations.
        </p>
        <button className="mt-8 px-6 py-3 bg-blue-500 text-white rounded-lg shadow-lg hover:bg-blue-600 transform hover:scale-105 transition">
          Get Started
        </button>
      </section>

      {/* Custom Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>
  );
};

export default Home;
