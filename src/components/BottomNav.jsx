import React from 'react';

const BottomNav = () => {
  return (
    <nav className="mobile-only fixed bottom-0 inset-x-0 bottom-nav z-40">
      <div className="flex justify-around py-1.5 text-[11px] text-slate-500">
        <button className="flex flex-col items-center gap-0.5 text-[var(--swiggy-orange)]">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l9-9 9 9M4.5 10.5V21h15V10.5" />
          </svg>
          <span className="text-[10px] font-semibold">Swiggy</span>
        </button>
        <button className="flex flex-col items-center gap-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h18M3 12h18M3 19h13" />
          </svg>
          <span className="text-[10px]">Instamart</span>
        </button>
        <button className="flex flex-col items-center gap-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13.5M7.5 9.753L12 5.253l4.5 4.5" />
          </svg>
          <span className="text-[10px]">Dineout</span>
        </button>
        <button className="flex flex-col items-center gap-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l1.6-8H5.4M7 13l-1.2 6h12.4M7 13L5.4 5M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
          </svg>
          <span className="text-[10px]">Cart</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;