import Link from 'next/link';

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Website Design & Development',
    description: "A professional website that works for your business around the clock. We handle everything — design, development, hosting, and launch — so you don't have to.",
    bullets: ['Custom design built for your brand', 'Mobile-friendly on every device', 'Fast load times & clean code', 'We visit & photograph your store if needed', 'Ongoing support — we handle all updates'],
    accent: 'blue',
    href: '/services/website-design',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: 'SEO & Local Search',
    description: 'Get found on Google when customers in your area are searching for what you offer. We optimize your site and listings so your business shows up first.',
    bullets: ['Google Business Profile setup & optimization', 'Local keyword targeting', 'On-page SEO for every page', 'Monthly ranking reports'],
    accent: 'indigo',
    href: '/services/seo',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
    title: 'Digital Marketing',
    description: 'Reach more customers where they spend their time — on social media, Google, and email. We run campaigns that drive real traffic and real leads.',
    bullets: ['Google & Meta ad campaigns', 'Social media management', 'Email marketing setup', 'Performance tracking & reporting'],
    accent: 'violet',
    href: '/services/digital-marketing',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Analytics & Reporting',
    description: "Understand exactly how your business is performing online. We set up dashboards and deliver plain-English reports so you always know what's working.",
    bullets: ['Google Analytics & Search Console', 'Customer behavior insights', 'Campaign performance breakdowns', 'Monthly growth summaries'],
    accent: 'teal',
    href: '/services/analytics',
  },
];

const accentMap: Record<string, { icon: string; bullet: string; link: string; border: string }> = {
  blue:   { icon: 'bg-blue-900/50 text-blue-400',   bullet: 'text-blue-400',   link: 'text-blue-400 border-blue-800 hover:bg-blue-900/30',   border: 'border-slate-700 hover:border-blue-500' },
  indigo: { icon: 'bg-indigo-900/50 text-indigo-400', bullet: 'text-indigo-400', link: 'text-indigo-400 border-indigo-800 hover:bg-indigo-900/30', border: 'border-slate-700 hover:border-indigo-500' },
  violet: { icon: 'bg-violet-900/50 text-violet-400', bullet: 'text-violet-400', link: 'text-violet-400 border-violet-800 hover:bg-violet-900/30', border: 'border-slate-700 hover:border-violet-500' },
  teal:   { icon: 'bg-teal-900/50 text-teal-400',   bullet: 'text-teal-400',   link: 'text-teal-400 border-teal-800 hover:bg-teal-900/30',   border: 'border-slate-700 hover:border-teal-500' },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">What We Do</p>
        <h2 className="text-3xl font-bold text-slate-100 mb-3">Services Built for Small Businesses</h2>
        <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full" />
        <p className="text-slate-400 text-lg max-w-2xl mb-14 leading-relaxed">
          Everything you need to build a strong digital presence — no agency jargon, no bloated retainers. Just clear work that gets results.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service) => {
            const colors = accentMap[service.accent];
            return (
              <div key={service.title} className={`bg-slate-800 rounded-xl p-7 border ${colors.border} transition-colors flex flex-col gap-5`}>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors.icon}`}>
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-slate-100 font-bold text-xl mb-2">{service.title}</h3>
                  <p className="text-slate-400 text-base leading-relaxed">{service.description}</p>
                </div>
                <ul className="space-y-2.5">
                  {service.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-slate-300 text-base">
                      <svg className={`w-4 h-4 flex-shrink-0 ${colors.bullet}`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
                <Link href={service.href} className={`mt-2 w-full text-center text-sm font-semibold border rounded-lg py-2 transition-colors ${colors.link}`}>
                  Learn More →
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-blue-600 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white font-bold text-xl mb-1">Not sure what you need?</h3>
            <p className="text-blue-100 text-base">Book a free 30-minute call and we'll walk through your options together.</p>
          </div>
          <a href="#contact" className="flex-shrink-0 bg-slate-900 hover:bg-slate-800 text-blue-400 font-semibold px-7 py-3 rounded-lg transition-colors border border-slate-700">
            Book a Free Call
          </a>
        </div>
      </div>
    </section>
  );
}
