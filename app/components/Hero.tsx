const bgElements = [
  // Stars
  { content: '★★★★★', sub: '5.0 Rating', top: '12%', left: '3%',  delay: '0s',    anim: 'animate-float' },
  { content: '★★★★★', sub: 'Google Reviews', top: '70%', right: '5%', delay: '2s', anim: 'animate-float-slow' },
  // Growth numbers
  { content: '+127%', sub: 'Traffic Growth',  top: '18%', right: '8%', delay: '0.5s', anim: 'animate-drift' },
  { content: '+43%',  sub: 'More Leads',      top: '60%', left: '2%',  delay: '3s',   anim: 'animate-float' },
  { content: '98%',   sub: 'Satisfaction',    top: '80%', left: '20%', delay: '1.5s', anim: 'animate-float-slow' },
  // Analytics numbers
  { content: '2.4K',  sub: 'Monthly Visitors', top: '30%', left: '6%',  delay: '1s',  anim: 'animate-float-slow' },
  { content: '4.9★',  sub: '128 Reviews',      top: '25%', right: '4%', delay: '2.5s', anim: 'animate-drift' },
  { content: '$18K',  sub: 'Revenue Added',    top: '75%', right: '14%', delay: '0.8s', anim: 'animate-float' },
  { content: '#1',    sub: 'Local Search',     top: '45%', left: '1%',  delay: '3.5s', anim: 'animate-float-slow' },
  { content: '340+',  sub: 'Customers Reached', top: '50%', right: '2%', delay: '1.8s', anim: 'animate-drift' },
];

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-950 relative overflow-hidden">

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.10) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="animate-orb-pulse absolute -top-48 -right-48 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl" />
        <div className="animate-orb-pulse absolute -bottom-48 -left-48 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-3xl" style={{ animationDelay: '2s' }} />
        <div className="animate-orb-pulse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl" style={{ animationDelay: '4s' }} />
      </div>

      {/* Rising chart line */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full pointer-events-none opacity-15"
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 180 C100 160, 200 140, 350 100 C500 60, 600 80, 750 50 C900 20, 1050 10, 1200 5"
          stroke="url(#chartGradient)"
          strokeWidth="2"
          style={{ strokeDasharray: 1400, strokeDashoffset: 0, animation: 'grow-line 2.5s ease-out forwards' }}
        />
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="40%" stopColor="#3b82f6" stopOpacity="1" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Floating background elements — analytics, stars, numbers */}
      <div className="absolute inset-0 pointer-events-none select-none hidden lg:block">
        {bgElements.map((el, i) => (
          <div
            key={i}
            className={`${el.anim} absolute flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm border border-slate-700/40 rounded-xl px-3 py-2 text-center`}
            style={{
              top: el.top,
              left: 'left' in el ? el.left : undefined,
              right: 'right' in el ? (el as typeof el & { right: string }).right : undefined,
              animationDelay: el.delay,
              opacity: 0.35,
            }}
          >
            <span className="text-blue-300 font-bold text-lg leading-none">{el.content}</span>
            <span className="text-slate-400 text-xs mt-0.5 whitespace-nowrap">{el.sub}</span>
          </div>
        ))}
      </div>

      {/* Main content — always on top */}
      <div className="max-w-3xl mx-auto px-6 py-32 text-center relative z-20">
        <span className="animate-fade-in-up inline-block bg-blue-500/10 border border-blue-500/30 text-blue-400 font-semibold text-sm uppercase tracking-widest px-4 py-1.5 rounded-full mb-6" style={{ animationDelay: '0.1s' }}>
          Digital Growth for Small Businesses
        </span>
        <h1 className="animate-fade-in-up text-5xl md:text-7xl font-bold text-white mb-6 leading-tight" style={{ animationDelay: '0.25s' }}>
          Get Found. Get Customers.<br />
          <span className="text-blue-400">Grow Online.</span>
        </h1>
        <p className="animate-fade-in-up text-slate-300 text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ animationDelay: '0.4s' }}>
          We build professional websites and run targeted digital marketing campaigns
          that help small businesses stand out and win more customers.
        </p>
        <div className="animate-fade-in-up flex flex-wrap gap-4 justify-center" style={{ animationDelay: '0.55s' }}>
          <a
            href="#portfolio"
            className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold transition-colors text-base shadow-lg shadow-blue-600/20"
          >
            See Our Work
          </a>
          <a
            href="#contact"
            className="border border-slate-500 hover:border-blue-400 text-slate-200 hover:text-blue-400 px-8 py-3 rounded-lg font-semibold transition-colors text-base"
          >
            Get a Free Consultation
          </a>
        </div>

        <div className="animate-fade-in-up mt-16 flex flex-wrap justify-center gap-8 text-slate-400 text-sm" style={{ animationDelay: '0.7s' }}>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Custom websites built to convert
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            SEO &amp; digital marketing included
          </div>
        </div>
      </div>
    </section>
  );
}
