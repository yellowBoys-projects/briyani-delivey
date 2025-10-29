// components/PromotionalBanners.js
import React from 'react';

const PromotionalBanners = () => {
  const banners = [
    {
      title: "Best deals Crispy Sandwiches",
      description: "Enjoy the large size of sandwiches. Complete your meal with the perfect slice of sandwiches.",
      cta: "PROCEED TO ORDER",
      bgColor: "bg-blue-50"
    },
    {
      title: "Celebrate parties with Fried Chicken",
      description: "Get the best fried chicken smeared with a lip smacking lemon chili flavor. Check out best deals for fried chicken.",
      cta: "PROCEED TO ORDER",
      bgColor: "bg-red-50"
    },
    {
      title: "Wanna eat hot & spicy Pizza?",
      description: "Pair up with a friend and enjoy the hot and crispy pizza pops. Try it with the best deals.",
      cta: "PROCEED TO ORDER",
      bgColor: "bg-orange-50"
    },
    {
      title: "Are you ready to order with the best deals?",
      description: "",
      cta: "PROCEED TO ORDER",
      bgColor: "bg-green-50"
    }
  ];

  return (
    <section className="py-16 bg-gray-50 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {banners.map((banner, index) => (
          <div key={index} className={`${banner.bgColor} rounded-2xl p-8 md:p-12`}>
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex-1 mb-6 md:mb-0">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{banner.title}</h3>
                {banner.description && (
                  <p className="text-gray-600 text-lg mb-6">{banner.description}</p>
                )}
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors duration-200 whitespace-nowrap">
                {banner.cta}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PromotionalBanners;