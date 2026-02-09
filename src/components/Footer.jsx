import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#0e1322] text-slate-300 mt-10 pt-10 pb-16 mobile-only:pb-24">
      <div className="max-w-6xl mx-auto px-4 grid gap-8 md:grid-cols-4 text-xs">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-9 h-9 rounded-md bg-[var(--swiggy-orange)] flex items-center justify-center">
              <span className="text-white font-extrabold text-xl tracking-tight">S</span>
            </div>
            <span className="font-extrabold text-xl tracking-tight text-white">swiggy</span>
          </div>
          <p className="text-[11px] text-slate-400 mb-2">© 2024 Swiggy Clone</p>
          <p className="text-[11px] text-slate-500">This is an educational UI clone inspired by Swiggy.</p>
        </div>
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-3">Company</h4>
          <ul className="space-y-1.5">
            <li>About</li>
            <li>Careers</li>
            <li>Team</li>
            <li>Swiggy One</li>
          </ul>
        </div>
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-3">Contact</h4>
          <ul className="space-y-1.5">
            <li>Help & Support</li>
            <li>Partner with us</li>
            <li>Ride with us</li>
          </ul>
        </div>
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 mb-3">Legal</h4>
          <ul className="space-y-1.5">
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
            <li>Cookie Policy</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;