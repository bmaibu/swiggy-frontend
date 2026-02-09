import React, { useRef } from 'react';

const Banners = () => {
  const bannerScrollRef = useRef(null);
  const scrollAmount = 280;

  const scrollLeft = () => {
    if (bannerScrollRef.current) {
      bannerScrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (bannerScrollRef.current) {
      bannerScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="section-title">Best offers for you</h2>
          <div className="desktop-only flex gap-2">
            <button onClick={scrollLeft} className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button onClick={scrollRight} className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div ref={bannerScrollRef} className="flex gap-4 overflow-x-auto banner-scroll pb-2">
          {/* Banner 1 */}
          <article className="banner-card fade-in">
            <div className="relative p-4 h-full flex flex-col justify-between">
              <div>
                <div className="banner-tag text-white/80 mb-1">FEATURED</div>
                <h3 className="text-xl font-extrabold leading-tight mb-1">Flat 50% OFF</h3>
                <p className="text-xs text-white/85 mb-3">On top restaurants in your area.</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="deal-pill">
                  <span className="text-[10px] bg-black/40 px-1.5 py-0.5 rounded-full uppercase tracking-[0.1em]">CODE</span>
                  <span className="font-semibold text-xs">SWIGGY50</span>
                </div>
                <div className="flex -space-x-1">
                  <div className="w-6 h-6 rounded-full bg-white/90 border border-white/60"></div>
                  <div className="w-6 h-6 rounded-full bg-white/60 border border-white/60"></div>
                  <div className="w-6 h-6 rounded-full bg-black/30 border border-white/60 flex items-center justify-center text-[9px]">
                    +9
                  </div>
                </div>
              </div>
            </div>
          </article>
          {/* Banner 2 */}
          <article className="banner-card fade-in">
            <div className="relative p-4 h-full flex flex-col justify-between" style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}>
              <div>
                <div className="banner-tag text-white/80 mb-1">GUILT-FREE</div>
                <h3 className="text-xl font-extrabold leading-tight mb-1">Healthy Bowls</h3>
                <p className="text-xs text-white/85 mb-3">Up to 60% OFF on salads & keto meals.</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="deal-pill bg-black/20">
                  <span className="text-[10px] uppercase tracking-[0.1em]">Limited time</span>
                </div>
                <span className="text-[11px] font-semibold">Starting ₹149</span>
              </div>
            </div>
          </article>
          {/* Banner 3 */}
          <article className="banner-card fade-in">
            <div className="relative p-4 h-full flex flex-col justify-between" style={{ background: 'linear-gradient(135deg, #3b82f6, #2563eb)' }}>
              <div>
                <div className="banner-tag text-white/80 mb-1">SWIGGY ONE</div>
                <h3 className="text-xl font-extrabold leading-tight mb-1">Free Deliveries</h3>
                <p className="text-xs text-white/85 mb-3">On orders above ₹199, all month long.</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="deal-pill bg-black/20">
                  <span className="text-[10px] uppercase tracking-[0.1em]">Join Now</span>
                </div>
                <span className="text-[11px] font-semibold">₹0 delivery fee</span>
              </div>
            </div>
          </article>
          {/* Banner 4 */}
          <article className="banner-card fade-in">
            <div className="relative p-4 h-full flex flex-col justify-between" style={{ background: 'linear-gradient(135deg, #f97316, #facc15)' }}>
              <div>
                <div className="banner-tag text-white/90 mb-1">GROCERIES</div>
                <h3 className="text-xl font-extrabold leading-tight mb-1">Instamart in 15</h3>
                <p className="text-xs text-white/90 mb-3">Superfast groceries delivered in minutes.</p>
              </div>
              <div className="flex items-center justify-between">
                <div className="deal-pill bg-black/25">
                  <span className="text-[10px] uppercase tracking-[0.1em]">Try now</span>
                </div>
                <span className="text-[11px] font-semibold">Up to 70% OFF</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Banners;