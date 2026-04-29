'use client';

import { useState } from 'react';

const serviceItems = [
  {
    label: 'Website Building',
    desc: 'Custom sites designed to convert',
    href: '/services/website-design',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: 'Digital Marketing',
    desc: 'SEO, ads & social that drive leads',
    href: '/services/digital-marketing',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
  },
  {
    label: 'Business Analytics',
    desc: 'Data & insights that guide decisions',
    href: '/services/analytics',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

const otherLinks = [
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-sm border-b border-slate-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-1">
          <span className="text-blue-600 font-extrabold text-3xl tracking-tight">Local</span>
          <span className="text-white font-extrabold text-3xl tracking-tight">lyft</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-6 items-center">
          <li
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              className="flex items-center gap-1 text-slate-300 hover:text-blue-400 transition-colors text-sm font-medium py-2"
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Services
              <svg className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72">
                <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-xl p-2">
                  {serviceItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-slate-800 transition-colors group"
                      onClick={() => setServicesOpen(false)}
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-900/60 text-blue-400 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-800/60 transition-colors">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-slate-100 text-sm font-semibold">{item.label}</div>
                        <div className="text-slate-400 text-xs mt-0.5">{item.desc}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </li>

          {otherLinks.map((link) => (
            <li key={link.href}>
              {link.label === 'About' ? (
                <a href={link.href} className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold px-5 py-2 rounded-lg transition-colors">
                  {link.label}
                </a>
              ) : (
                <a href={link.href} className="text-slate-300 hover:text-blue-400 transition-colors text-sm font-medium">
                  {link.label}
                </a>
              )}
            </li>
          ))}

          <li>
            <a href="/#contact" className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors">
              Get a Free Quote
            </a>
          </li>
        </ul>

        <button className="md:hidden text-slate-300 hover:text-blue-400" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-slate-950 border-t border-slate-800 px-6 py-4 flex flex-col gap-2">
          <div className="pb-2 mb-1 border-b border-slate-800">
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3">Services</p>
            {serviceItems.map((item) => (
              <a key={item.label} href={item.href} className="flex items-center gap-3 py-2 text-slate-300 hover:text-blue-400 transition-colors" onClick={() => setMenuOpen(false)}>
                <span className="text-blue-600">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </a>
            ))}
          </div>
          {otherLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-slate-300 hover:text-blue-400 transition-colors text-sm font-medium py-1" onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="/#contact" className="mt-2 block text-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors" onClick={() => setMenuOpen(false)}>
            Get a Free Quote
          </a>
        </div>
      )}
    </nav>
  );
}
