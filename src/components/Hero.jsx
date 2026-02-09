import React from 'react';

const Hero = () => {
  return (
    <section className="desktop-only hero-gradient text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-12 gap-8 px-4 py-10">
        {/* Left: Text & Search */}
        <div className="col-span-7 flex flex-col justify-center space-y-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">
              Order food & groceries online from the best restaurants & shops.
            </h1>
            <p className="text-sm text-slate-300 max-w-lg">
              Get your food and essentials delivered from local favourites in minutes. Track in real-time, pay securely,
              and enjoy exclusive offers.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-strong flex items-stretch overflow-hidden w-full max-w-xl">
            <input type="text" placeholder="Enter your delivery location"
              className="flex-1 px-4 py-3 text-sm text-[#3d4152] focus:outline-none" />
            <button
              className="px-5 py-3 text-xs font-bold bg-slate-200 text-[var(--swiggy-orange)] uppercase tracking-wide border-l border-slate-200">
              Locate Me
            </button>
            <button
              className="px-5 py-3 text-xs font-bold bg-[var(--swiggy-orange)] text-white uppercase tracking-wide hover:bg-[#ff7a00]">
              Find Food
            </button>
          </div>

          <div className="flex flex-wrap gap-2 text-[11px] text-slate-300">
            <span className="uppercase font-semibold">Popular cities in India</span>
            <span>Bangalore</span><span>Delhi</span><span>Gurgaon</span><span>Kolkata</span><span>Mumbai</span>
            <span>Pune</span><span>Hyderabad</span><span>Chennai</span><span>Ahmedabad</span>
          </div>
        </div>

        {/* Right: App Promo */}
        <div className="col-span-5 flex items-center justify-end">
          <div className="bg-[#0b0d16] rounded-3xl p-6 w-full max-w-md shadow-strong border border-slate-800">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[var(--swiggy-orange)] flex items-center justify-center text-white font-extrabold text-xl">
                S
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Swiggy App</p>
                <h2 className="text-lg font-bold">Experience lightning-fast delivery</h2>
              </div>
            </div>
            <ul className="space-y-2 text-sm text-slate-300 mb-5">
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full border border-emerald-400 text-emerald-400 flex items-center justify-center text-[10px]">✓</span>
                <span>Live order tracking</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full border border-emerald-400 text-emerald-400 flex items-center justify-center text-[10px]">✓</span>
                <span>No minimum order</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full border border-emerald-400 text-emerald-400 flex items-center justify-center text-[10px]">✓</span>
                <span>Exclusive deals & offers</span>
              </li>
            </ul>
            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 bg-black rounded-xl px-3 py-2.5 text-xs font-medium">
                <div>
                  <div className="text-[8px] uppercase tracking-[0.15em]">Get it on</div>
                  <div className="text-[11px] font-semibold -mt-0.5">Google Play</div>
                </div>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-black rounded-xl px-3 py-2.5 text-xs font-medium">
                <div>
                  <div className="text-[8px] uppercase tracking-[0.15em]">Download on the</div>
                  <div className="text-[11px] font-semibold -mt-0.5">App Store</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;