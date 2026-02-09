import React, { useState } from 'react';

const Filters = () => {
  const [activeFilter, setActiveFilter] = useState('Relevance');
  
  const desktopFilters = ['Relevance', 'Delivery Time', 'Rating 4.0+', 'Pure Veg', 'Offers', 'Rs. 300-Rs. 600', 'Less than Rs. 300'];
  const mobileFilters = ['Sort', 'Fast Delivery', 'Rating 4.0+', 'Offers', 'Pure Veg', 'Cuisines'];

  return (
    <>
      {/* Mobile Filters */}
      <section className="mobile-only bg-white border-b border-slate-100">
        <div className="px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
          {mobileFilters.map((filter, index) => (
            <button 
              key={index} 
              className={`filter-pill ${index === 0 ? 'active' : ''}`}
            >
              <span>{filter}</span>
              {index === 0 && (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l4-4 4 4M16 15l-4 4-4-4" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Desktop Filters */}
      <section className="desktop-only bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h2 className="section-title">Restaurants with online food delivery</h2>
          <div className="flex gap-2">
            {desktopFilters.map((filter) => (
              <button 
                key={filter}
                className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                <span>{filter}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Filters;