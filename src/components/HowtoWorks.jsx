import React from "react";

const steps = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Select Location",
    desc: "Choose the location where your food will be delivered.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M9 21V3m6 18V3" />
      </svg>
    ),
    title: "Choose Order",
    desc: "Browse hundreds of menus to pick your favorite food.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v8m0 0a4 4 0 100-8 4 4 0 000 8z" />
      </svg>
    ),
    title: "Make Payment",
    desc: "Pay securely using multiple online payment methods.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    title: "Enjoy Meal",
    desc: "Sit back and enjoy your meal, delivered fresh to your door.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-orange-50 via-white to-yellow-100 overflow-hidden">
      {/* Decorative Background Circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-orange-200/40 rounded-full blur-3xl -top-10 -left-20"></div>
        <div className="absolute w-80 h-80 bg-yellow-200/40 rounded-full blur-3xl bottom-0 right-0"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        {/* Header */}
        <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
          How <span className="text-orange-500">It Works</span>
        </h2>
        <p className="text-gray-600 text-lg mb-16 max-w-2xl mx-auto">
          Just a few simple steps to get your favorite food delivered fast.
        </p>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 relative">
          {/* Connection Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-1/3 left-0 w-full h-0.5 bg-gradient-to-r from-orange-200 to-yellow-300"></div>

          {steps.map((step, i) => (
            <div
              key={i}
              className="relative bg-white/80 backdrop-blur-md rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 hover:-translate-y-2 border border-orange-100"
            >
              {/* Icon */}
              <div className="mb-6 flex justify-center">
                <div className="bg-orange-100 p-5 rounded-full transition-transform duration-300 group-hover:scale-110">
                  {step.icon}
                </div>
              </div>

              {/* Step Number */}
              <div className="absolute top-4 right-5 text-orange-400 text-2xl font-bold opacity-60 select-none">
                {i + 1}
              </div>

              {/* Text */}
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
