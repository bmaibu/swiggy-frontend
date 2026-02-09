import React from 'react';

const RestaurantCard = ({ restaurant, index }) => {
  return (
    <article 
      className="restaurant-card fade-in flex flex-col overflow-hidden border border-slate-100"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="relative">
        <img src={restaurant.image} alt={restaurant.name} className="restaurant-img w-full h-44 object-cover" />
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-md bg-black/80 text-white text-xs font-semibold">
            {restaurant.offer}
          </span>
          {restaurant.isVeg && (
            <span className="badge bg-emerald-500/90 text-white">PURE VEG</span>
          )}
        </div>
      </div>
      <div className="px-3.5 pt-3.5 pb-3 flex-1 flex flex-col">
        <h3 className="font-semibold text-[15px] mb-0.5">{restaurant.name}</h3>
        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-700 mb-1">
          <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-emerald-600 text-white text-[10px]">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z"/>
            </svg>
            {restaurant.rating}
          </span>
          <span>•</span>
          <span>{restaurant.deliveryTime}</span>
          <span>•</span>
          <span>{restaurant.distance}</span>
        </div>
        <p className="text-[11px] text-slate-600 truncate mb-1">{restaurant.cuisines.join(", ")}</p>
        <p className="text-[11px] text-slate-500 mb-3">{restaurant.priceForTwo}</p>
        <div className="mt-auto flex items-center justify-between pt-2 border-t border-dashed border-slate-200">
          <button className="text-[11px] font-semibold text-[var(--swiggy-orange)] flex items-center gap-1">
            QUICK VIEW
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button className="px-4 py-1.5 rounded-md border border-[var(--swiggy-orange)] text-[11px] font-bold text-[var(--swiggy-orange)] hover:bg-[var(--swiggy-orange)] hover:text-white transition-colors">
            ADD
          </button>
        </div>
      </div>
    </article>
  );
};

export default RestaurantCard;