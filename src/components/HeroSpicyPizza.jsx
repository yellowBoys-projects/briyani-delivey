import React from "react";

export function HeroBestDeals() {
  return (
    <section className="w-full py-8 flex items-center justify-center bg-yellow-400 relative">
      <img
        src="https://images.unsplash.com/photo-1514512364185-4c2b678557dd?auto=format&fit=crop&w=600&q=80"
        alt="Salad"
        className="absolute left-0 top-0 h-full object-cover z-0 rounded-l-2xl hidden md:block"
        style={{ width: "350px" }}
      />
      <div className="w-full max-w-7xl flex items-center justify-center relative z-10">
        <h2 className="flex-1 text-center text-4xl md:text-5xl font-bold text-white">
          Are you ready to order<br />with the best deals?
        </h2>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded transition-all ml-4 mt-8 md:mt-0">
          PROCEED TO ORDER
          <svg className="ml-2 w-5 h-5 inline-block" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
        alt="Fries"
        className="absolute right-0 top-0 h-full object-cover z-0 rounded-r-2xl hidden md:block"
        style={{ width: "350px" }}
      />
    </section>
  );
}