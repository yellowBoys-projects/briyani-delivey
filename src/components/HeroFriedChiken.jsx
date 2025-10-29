import React from "react";

export function HeroFriedChicken() {
  return (
    <section className="flex justify-center items-center py-8 bg-gray-100">
      <div className="w-full max-w-7xl bg-white rounded-2xl flex flex-col md:flex-row overflow-hidden shadow-xl">
        {/* Left: Image */}
        <div className="w-full md:w-3/5 h-72 md:h-auto">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
            alt="Fried Chicken"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Right: Text */}
        <div className="w-full md:w-2/5 flex flex-col justify-center p-10">
          <h2 className="text-4xl md:text-4xl font-bold text-gray-900 mb-6">
            Celebrate parties<br />with <span className="text-yellow-400">Fried Chicken</span>
          </h2>
          <p className="text-lg text-gray-700 mb-10">
            Get the best fried chicken smeared with a lip smacking lemon chili flavor. Check out best deals for fried chicken.
          </p>
          <button className="w-full md:w-auto bg-yellow-400 hover:bg-yellow-500 text-white font-bold py-4 px-8 rounded-lg text-base flex items-center justify-center transition-all">
            PROCEED TO ORDER
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}