'use client';

import React from 'react';

/* ── Individual mini-site layouts ───────────────────────── */

function RestaurantSite() {
  return (
    <div className="bg-white h-full flex flex-col text-[10px]">
      {/* Nav */}
      <div className="flex items-center justify-between px-4 py-2 border-b bg-stone-900">
        <span className="text-orange-400 font-bold text-[11px]">Rosa's</span>
        <div className="flex gap-3 text-stone-400">
          {['Menu','Story','Reserve'].map(n=><span key={n}>{n}</span>)}
        </div>
      </div>
      {/* Full-width hero */}
      <div className="bg-gradient-to-br from-orange-950 to-stone-900 px-5 py-6 text-center">
        <div className="text-orange-400 text-[8px] tracking-widest mb-1">SINCE 1998</div>
        <div className="text-white font-bold text-base leading-tight mb-1">Mama Rosa's</div>
        <div className="text-stone-400 text-[9px] mb-3">Authentic Italian Kitchen</div>
        <button className="bg-orange-500 text-white px-4 py-1.5 rounded text-[9px] font-semibold">Reserve a Table</button>
      </div>
      {/* Today's specials - horizontal cards */}
      <div className="px-4 py-3 bg-stone-50 flex-1">
        <div className="text-[9px] font-bold text-stone-500 uppercase tracking-wider mb-2">Today's Specials</div>
        <div className="space-y-2">
          {[
            { name: 'Cacio e Pepe', price: '$18', tag: 'Chef Pick' },
            { name: 'Tiramisu',     price: '$9',  tag: 'Classic' },
            { name: 'Osso Buco',   price: '$28', tag: 'Weekend' },
          ].map(item => (
            <div key={item.name} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 border border-stone-100">
              <div>
                <div className="text-stone-800 font-semibold text-[9px]">{item.name}</div>
                <div className="text-orange-400 font-bold text-[9px]">{item.price}</div>
              </div>
              <span className="text-[8px] bg-orange-50 text-orange-600 px-1.5 py-0.5 rounded-full border border-orange-200">{item.tag}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Reservation strip */}
      <div className="bg-orange-500 px-4 py-2 text-center text-white text-[9px] font-semibold">
        📞 Call (617) 555-0198 · Open 7 Days
      </div>
    </div>
  );
}

function SalonSite() {
  return (
    <div className="bg-white h-full flex flex-col text-[10px]">
      <div className="flex items-center justify-between px-4 py-2 border-b bg-white">
        <span className="text-pink-500 font-bold italic text-[11px]">Luxe Studio</span>
        <div className="flex gap-3 text-gray-400">
          {['Services','Gallery','Book'].map(n=><span key={n}>{n}</span>)}
        </div>
      </div>
      {/* Split hero */}
      <div className="flex flex-1 min-h-0">
        {/* Left: large image placeholder */}
        <div className="w-1/2 bg-gradient-to-b from-pink-200 to-rose-300 flex flex-col items-center justify-end p-3 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-20 rounded-full bg-pink-300/60" />
          </div>
          <div className="relative z-10 text-center">
            <div className="text-white font-bold text-[11px] drop-shadow">Your Vision.</div>
            <div className="text-white/80 text-[8px]">Our Expertise.</div>
          </div>
        </div>
        {/* Right: services stack */}
        <div className="w-1/2 flex flex-col bg-white">
          <div className="px-3 py-2 bg-pink-50 border-b border-pink-100">
            <div className="text-pink-600 font-bold text-[9px] uppercase tracking-wide">Our Services</div>
          </div>
          {[
            { name: 'Balayage',    time: '3h',  price: '$150+' },
            { name: 'Keratin',     time: '2h',  price: '$120+' },
            { name: 'Cut & Style', time: '1h',  price: '$65+' },
            { name: 'Deep Facial', time: '90m', price: '$90+' },
          ].map(s => (
            <div key={s.name} className="flex-1 px-3 flex items-center justify-between border-b border-gray-50 hover:bg-pink-50">
              <div>
                <div className="text-gray-800 font-semibold text-[9px]">{s.name}</div>
                <div className="text-gray-400 text-[8px]">{s.time}</div>
              </div>
              <div className="text-pink-500 font-bold text-[9px]">{s.price}</div>
            </div>
          ))}
          <div className="px-3 py-2">
            <button className="w-full bg-pink-500 text-white text-[9px] font-semibold py-1.5 rounded-lg">Book Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlumberSite() {
  return (
    <div className="bg-white h-full flex flex-col text-[10px]">
      {/* Emergency banner */}
      <div className="bg-red-600 px-4 py-1 text-white text-[9px] text-center font-semibold">
        🚨 24/7 Emergency Service Available — Call Now
      </div>
      <div className="flex items-center justify-between px-4 py-2 border-b bg-blue-950">
        <span className="text-white font-bold text-[11px]">ProFix <span className="text-blue-400">Plumbing</span></span>
        <div className="flex gap-3 text-blue-300 text-[9px]">
          {['Services','Reviews','Quote'].map(n=><span key={n}>{n}</span>)}
        </div>
      </div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 to-blue-950 px-5 py-5 text-center">
        <div className="text-blue-300 text-[8px] tracking-widest mb-1">LICENSED & INSURED</div>
        <div className="text-white font-bold text-sm mb-1">Fast. Reliable. Honest.</div>
        <div className="text-4xl font-black text-white mb-1">(617) 555-0147</div>
        <div className="text-blue-300 text-[8px] mb-3">Serving Greater Boston Area</div>
        <button className="bg-blue-500 text-white px-5 py-1.5 rounded text-[9px] font-semibold">Get a Free Quote</button>
      </div>
      {/* Services grid */}
      <div className="px-4 py-3 flex-1 bg-gray-50">
        <div className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-2">What We Fix</div>
        <div className="grid grid-cols-3 gap-2">
          {['🔧 Leaks','🚿 Drains','🔥 Heating','💧 Water Heater','🏠 Remodel','❄️ HVAC'].map(s => (
            <div key={s} className="bg-white border border-gray-100 rounded-lg px-2 py-2 text-center text-[9px] text-gray-700 font-medium shadow-sm">{s}</div>
          ))}
        </div>
      </div>
      {/* Trust bar */}
      <div className="flex divide-x divide-gray-200 border-t text-center">
        {[['500+','Jobs Done'],['4.9★','Rating'],['15yr','Experience']].map(([n,l])=>(
          <div key={l} className="flex-1 py-2">
            <div className="text-blue-600 font-bold text-[10px]">{n}</div>
            <div className="text-gray-400 text-[8px]">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BoutiqueSite() {
  return (
    <div className="bg-white h-full flex flex-col text-[10px]">
      <div className="flex items-center justify-between px-4 py-2 border-b">
        <span className="text-purple-700 font-bold tracking-widest text-[10px] uppercase">Maison</span>
        <div className="flex gap-3 text-gray-400">
          {['Shop','New In','Sale'].map(n=><span key={n}>{n}</span>)}
        </div>
        <span className="text-gray-400">🛍 2</span>
      </div>
      {/* Editorial layout */}
      <div className="flex gap-2 px-3 py-3 flex-1 min-h-0">
        {/* Featured large */}
        <div className="w-1/2 bg-gradient-to-b from-violet-100 to-purple-200 rounded-xl flex flex-col justify-between p-3 relative overflow-hidden">
          <div className="absolute top-2 left-2 bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded-full font-bold">NEW</div>
          <div className="flex-1 flex items-center justify-center">
            <div className="w-16 h-20 bg-purple-300/50 rounded-xl" />
          </div>
          <div>
            <div className="text-purple-900 font-bold text-[9px]">Silk Evening Dress</div>
            <div className="text-purple-600 font-bold text-[10px]">$189</div>
          </div>
        </div>
        {/* 3 small items */}
        <div className="w-1/2 flex flex-col gap-2">
          {[
            { name: 'Linen Blazer', price: '$129', bg: 'from-amber-50 to-yellow-100' },
            { name: 'Summer Tote', price: '$79',  bg: 'from-rose-50 to-pink-100' },
            { name: 'Wide Pants',  price: '$95',  bg: 'from-teal-50 to-cyan-100' },
          ].map(item => (
            <div key={item.name} className={`flex-1 bg-gradient-to-br ${item.bg} rounded-lg flex items-center gap-2 px-2`}>
              <div className="w-8 h-10 bg-white/50 rounded-lg flex-shrink-0" />
              <div>
                <div className="text-gray-700 font-semibold text-[8px]">{item.name}</div>
                <div className="text-purple-600 font-bold text-[9px]">{item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Promo strip */}
      <div className="bg-purple-700 px-4 py-1.5 text-center text-white text-[9px] font-semibold">
        Free shipping on orders over $150 · Use code WELCOME10
      </div>
    </div>
  );
}

function DentalSite() {
  return (
    <div className="bg-white h-full flex flex-col text-[10px]">
      <div className="flex items-center justify-between px-4 py-2 border-b bg-teal-700">
        <span className="text-white font-bold text-[11px]">BrightSmile <span className="text-teal-200">Dental</span></span>
        <div className="flex gap-3 text-teal-200 text-[9px]">
          {['Services','Team','Book'].map(n=><span key={n}>{n}</span>)}
        </div>
      </div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-teal-600 to-teal-800 px-5 py-5">
        <div className="text-teal-200 text-[8px] tracking-widest mb-1">ACCEPTING NEW PATIENTS</div>
        <div className="text-white font-bold text-sm mb-1">Gentle Care for<br/>the Whole Family</div>
        <button className="mt-2 bg-white text-teal-700 px-4 py-1.5 rounded text-[9px] font-bold">Book Appointment</button>
      </div>
      {/* Stats row */}
      <div className="flex divide-x border-b bg-teal-50">
        {[['20+','Years'],['4,800+','Patients'],['4.9★','Google']].map(([n,l])=>(
          <div key={l} className="flex-1 py-2 text-center">
            <div className="text-teal-700 font-bold text-[11px]">{n}</div>
            <div className="text-gray-400 text-[8px]">{l}</div>
          </div>
        ))}
      </div>
      {/* Team cards */}
      <div className="px-4 py-3 flex-1">
        <div className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-2">Meet Our Team</div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { name: 'Dr. Patel', role: 'General', color: 'bg-teal-200' },
            { name: 'Dr. Kim',   role: 'Ortho',   color: 'bg-cyan-200' },
            { name: 'Dr. Lee',   role: 'Cosmetic', color: 'bg-emerald-200' },
          ].map(d => (
            <div key={d.name} className="flex flex-col items-center text-center bg-gray-50 rounded-xl py-3 px-1">
              <div className={`w-10 h-10 ${d.color} rounded-full mb-1 flex items-center justify-center text-[10px] font-bold text-gray-600`}>{d.name.split(' ')[1][0]}</div>
              <div className="text-gray-700 font-semibold text-[8px]">{d.name}</div>
              <div className="text-teal-500 text-[7px]">{d.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AutoSite() {
  return (
    <div className="bg-white h-full flex flex-col text-[10px]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900">
        <span className="text-white font-black text-[11px] tracking-tight">MIKE'S <span className="text-red-500">AUTO</span></span>
        <div className="flex gap-3 text-zinc-400 text-[9px]">
          {['Services','Reviews','Book'].map(n=><span key={n}>{n}</span>)}
        </div>
      </div>
      {/* Hero with diagonal accent */}
      <div className="bg-zinc-800 px-5 py-5 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-red-600 clip-diagonal" style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)' }} />
        <div className="relative z-10">
          <div className="text-red-400 text-[8px] tracking-widest mb-1 font-semibold">TRUSTED SINCE 2005</div>
          <div className="text-white font-black text-base leading-tight mb-1">Honest Repairs.<br/>Fair Prices.</div>
          <button className="bg-red-600 text-white px-4 py-1.5 rounded text-[9px] font-bold mt-2">Schedule Service</button>
        </div>
      </div>
      {/* Services as horizontal rows */}
      <div className="flex-1 divide-y divide-gray-100 overflow-hidden">
        {[
          { icon: '🔧', name: 'Oil Change',     time: '30 min', price: 'from $39' },
          { icon: '🛞', name: 'Tire Rotation',  time: '45 min', price: 'from $25' },
          { icon: '🔋', name: 'Battery Check',  time: '15 min', price: 'Free' },
          { icon: '🪛', name: 'Brake Service',  time: '2 hrs',  price: 'from $89' },
          { icon: '❄️', name: 'AC Recharge',    time: '1 hr',   price: 'from $75' },
        ].map(s => (
          <div key={s.name} className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50">
            <span className="text-base">{s.icon}</span>
            <div className="flex-1">
              <div className="text-zinc-800 font-semibold text-[9px]">{s.name}</div>
              <div className="text-zinc-400 text-[8px]">{s.time}</div>
            </div>
            <div className="text-red-600 font-bold text-[9px]">{s.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Showcase wrapper ───────────────────────────────────── */

const sites = [
  { label: 'Restaurant & Diner',   component: <RestaurantSite /> },
  { label: 'Hair Salon & Spa',     component: <SalonSite /> },
  { label: 'Plumber & HVAC',       component: <PlumberSite /> },
  { label: 'Boutique & Retail',    component: <BoutiqueSite /> },
  { label: 'Dental & Medical',     component: <DentalSite /> },
  { label: 'Auto Repair',          component: <AutoSite /> },
];

function SiteCard({ site }: { site: { label: string; component: React.ReactNode } }) {
  return (
    <div className="flex-shrink-0 w-[300px]">
      {/* Browser chrome */}
      <div className="bg-slate-700 rounded-t-xl px-3 py-2.5 flex items-center gap-2 border border-slate-600 border-b-0">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
        </div>
        <div className="flex-1 bg-slate-800 rounded px-2 py-0.5 text-slate-400 text-[10px] truncate ml-1">
          www.{site.label.toLowerCase().replace(/[^a-z]/g, '')}.com
        </div>
      </div>
      <div className="border border-slate-600 rounded-b-xl overflow-hidden h-[380px]">
        {site.component}
      </div>
      <p className="text-slate-400 text-xs text-center mt-2">{site.label}</p>
    </div>
  );
}

export default function WebsiteShowcase() {
  const doubled = [...sites, ...sites];

  return (
    <div className="w-full overflow-hidden mt-10 pb-10">
      <div
        className="flex gap-6 animate-scroll-x"
        style={{ width: 'max-content', paddingLeft: '2rem', animationPlayState: 'running' }}
      >
        {doubled.map((site, i) => (
          <SiteCard key={`${site.label}-${i}`} site={site} />
        ))}
      </div>
    </div>
  );
}
