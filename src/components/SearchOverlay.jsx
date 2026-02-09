import React, { useRef, useEffect } from 'react';

const SearchOverlay = ({ onClose }) => {
  const searchInputRef = useRef(null);
  const recentSearches = ["Pizza", "Biryani", "Burgers", "Momos"];
  const popularCuisines = ["Pizza", "Biryani", "Chinese", "North Indian", "South Indian", "Burgers", "Desserts"];

  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  return (
    <div 
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-start justify-center pt-16 px-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-strong w-full max-w-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center border-b border-slate-100 px-4 py-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4.5 h-4.5 text-slate-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
          </svg>
          <input 
            ref={searchInputRef}
            type="text" 
            placeholder="Search for restaurants or dishes"
            className="flex-1 text-sm focus:outline-none" 
          />
          <button onClick={onClose} className="ml-3 text-xs font-semibold text-slate-500 hover:text-black">
            ESC
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4 px-4 py-4 text-xs">
          <div>
            <p className="text-[11px] font-semibold text-slate-500 mb-2 uppercase tracking-[0.12em]">Recent Searches</p>
            <div className="space-y-2">
              {recentSearches.map((item, index) => (
                <button key={index} className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg hover:bg-slate-50">
                  <span>{item}</span>
                  <span className="text-[10px] text-slate-400">Tap to search</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-500 mb-2 uppercase tracking-[0.12em]">Popular Cuisines</p>
            <div className="flex flex-wrap gap-1.5">
              {popularCuisines.map((cuisine, index) => (
                <span key={index} className="category-chip">{cuisine}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;