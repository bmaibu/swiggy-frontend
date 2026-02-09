import React from 'react';

const Header = ({ onSearchClick }) => {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-soft">
      {/* Desktop Navbar */}
      <div className="desktop-only">
        <div className="max-w-6xl mx-auto flex items-center justify-between py-3 px-4">
          {/* Logo + Location */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-md bg-[var(--swiggy-orange)] flex items-center justify-center">
                <span className="text-white font-extrabold text-xl tracking-tight">S</span>
              </div>
              <span className="font-extrabold text-xl tracking-tight">swiggy</span>
            </div>
            <button className="flex items-center gap-1 text-sm font-semibold text-[#3d4152] hover:text-[var(--swiggy-orange)] transition-colors">
              <span>Bangalore, Karnataka, India</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[var(--swiggy-orange)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Nav Items */}
          <nav className="flex items-center gap-8 text-sm text-[#3d4152]">
            <button onClick={onSearchClick} className="flex items-center gap-2 hover:text-[var(--swiggy-orange)]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
              </svg>
              <span>Search</span>
            </button>
            <button className="flex items-center gap-2 hover:text-[var(--swiggy-orange)]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2m13-11a4 4 0 11-8 0 4 4 0 018 0zm5 11v-2.5a3.5 3.5 0 00-2.06-3.21" />
              </svg>
              <span>Sign In</span>
            </button>
            <button className="flex items-center gap-2 hover:text-[var(--swiggy-orange)]">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 12h14M5 16h10" />
              </svg>
              <span>Help</span>
            </button>
            <button className="flex items-center gap-2 hover:text-[var(--swiggy-orange)] relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l1.6-8H5.4M7 13l-1.2 6h12.4M7 13L5.4 5M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z" />
              </svg>
              <span>Cart</span>
              <span className="absolute -top-2 left-3 bg-[var(--swiggy-orange)] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="mobile-only">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-md bg-[var(--swiggy-orange)] flex items-center justify-center">
              <span className="text-white font-extrabold text-xl tracking-tight">S</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500">Deliver to</span>
              <button className="flex items-center gap-1 text-[13px] font-semibold">
                <span>Bangalore</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-[var(--swiggy-orange)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onSearchClick} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4.5 h-4.5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
              </svg>
            </button>
            <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4.5 h-4.5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2m13-11a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;