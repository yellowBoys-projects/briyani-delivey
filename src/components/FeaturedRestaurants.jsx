import React from "react";

const items = [
  {
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
    title: "Cheese Burger",
    place: "Burger Arena",
    price: "$3.88",
  },
  {
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
    title: "Toffe's Cake",
    place: "Top Sticks",
    price: "$4.00",
  },
  {
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
    title: "Dancake",
    place: "Cake World",
    price: "$1.99",
  },
  {
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
    title: "Crispy Sandwitch",
    place: "Fastfood Dine",
    price: "$3.00",
  },
  {
    image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
    title: "Thai Soup",
    place: "Foody Man",
    price: "$2.79",
  },
];

export default function PopularItems() {
  return (
    <section className="py-16 w-full bg-white">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Popular items</h2>
      <div className="flex items-center justify-center">
        <button className="p-3 rounded-full bg-orange-100 hover:bg-orange-200 mr-4 text-orange-500 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-5 w-full max-w-6xl">
          {items.map((item, idx) => (
            <div key={idx} className="flex flex-col">
              <div className="rounded-2xl overflow-hidden shadow-lg mb-4">
                <img src={item.image} alt={item.title} className="w-full h-56 object-cover" />
              </div>
              <div className="flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                <div className="flex items-center text-sm text-orange-500 mb-1 mt-1">
                  <svg className="w-4 h-4 mr-1 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a6 6 0 0 0-6 6c0 4.418 6 10 6 10s6-5.582 6-10a6 6 0 0 0-6-6zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
                  </svg>
                  {item.place}
                </div>
                <div className="font-bold text-gray-800 mb-3">{item.price}</div>
                <button className="w-full mt-auto bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-all">
                  Order now
                </button>
              </div>
            </div>
          ))}
        </div>
        <button className="p-3 rounded-full bg-orange-100 hover:bg-orange-200 ml-4 text-orange-500 transition-all">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}