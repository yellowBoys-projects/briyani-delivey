// App.js
import React from 'react';
import Header from './components/Header';
import PopularItems from './components/PopularItems';
import FeaturedRestaurants from './components/FeaturedRestaurants';
import SearchByFood from './components/SearchByFood';
import DailyDiscounts from './components/DailyDiscounts';
import PromotionalBanners from './components/PromotionalBanners';
import Footer from './components/Footer';
import FoodDeliveryHeader from './pages/navbar';
import HowItWorks from './components/HowtoWorks';



function App() {
  return (
    <div className="App">
      <FoodDeliveryHeader/>
      <Header />
      <PopularItems />
      <HowItWorks />
      <FeaturedRestaurants />
      <SearchByFood />
      <DailyDiscounts />
      <PromotionalBanners />
      <Footer />
    </div>
  );
}

export default App;