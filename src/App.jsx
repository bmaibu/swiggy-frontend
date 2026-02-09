import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Banners from './components/Banners';
import Filters from './components/Filters';
import RestaurantCard from './components/RestaurantCard';
import SearchOverlay from './components/SearchOverlay';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';

const App = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [restaurants] = useState([
    {
      id: 1,
      name: "Behrouz Biryani",
      rating: "4.3",
      deliveryTime: "30-35 mins",
      distance: "3.1 km",
      cuisines: ["Biryani", "Mughlai", "North Indian"],
      priceForTwo: "₹400 for two",
      offer: "Flat 60% OFF",
      isVeg: false,
      image: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 2,
      name: "Burger King",
      rating: "4.2",
      deliveryTime: "25-30 mins",
      distance: "2.4 km",
      cuisines: ["Burgers", "American", "Fast Food"],
      priceForTwo: "₹350 for two",
      offer: "ITEMS at ₹129",
      isVeg: false,
      image: "https://images.pexels.com/photos/3052362/pexels-photo-3052362.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 3,
      name: "A2B - Adyar Ananda Bhavan",
      rating: "4.4",
      deliveryTime: "20-25 mins",
      distance: "1.8 km",
      cuisines: ["South Indian", "Sweets", "Snacks"],
      priceForTwo: "₹250 for two",
      offer: "₹150 OFF ABOVE ₹399",
      isVeg: true,
      image: "https://images.pexels.com/photos/4224301/pexels-photo-4224301.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 4,
      name: "Pizza Hut",
      rating: "4.0",
      deliveryTime: "35-40 mins",
      distance: "4.0 km",
      cuisines: ["Pizza", "Italian", "Pasta"],
      priceForTwo: "₹500 for two",
      offer: "Flat 50% OFF",
      isVeg: false,
      image: "https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 5,
      name: "Chai Point",
      rating: "4.5",
      deliveryTime: "20-25 mins",
      distance: "1.5 km",
      cuisines: ["Beverages", "Snacks", "Fast Food"],
      priceForTwo: "₹200 for two",
      offer: "₹100 OFF ABOVE ₹299",
      isVeg: true,
      image: "https://images.pexels.com/photos/3272292/pexels-photo-3272292.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      id: 6,
      name: "Empire Restaurant",
      rating: "4.1",
      deliveryTime: "30-35 mins",
      distance: "3.7 km",
      cuisines: ["North Indian", "Chinese", "Biryani"],
      priceForTwo: "₹350 for two",
      offer: "30% OFF UPTO ₹120",
      isVeg: false,
      image: "https://images.pexels.com/photos/1470821/pexels-photo-1470821.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ]);

  // Handle Escape key for closing search
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setShowSearch(false);
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
  }, []);

  return (
    <div className="antialiased bg-[#f5f5f7]">
      <Header onSearchClick={() => setShowSearch(true)} />
      <Hero />
      <Banners />
      <Filters />
      
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.map((restaurant, index) => (
            <RestaurantCard 
              key={restaurant.id} 
              restaurant={restaurant} 
              index={index}
            />
          ))}
        </div>
      </main>

      <BottomNav />
      <Footer />
      {showSearch && <SearchOverlay onClose={() => setShowSearch(false)} />}
    </div>
  );
};

export default App;