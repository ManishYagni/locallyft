const comparisons = [
  { them: 'A single-page website with no real structure — just enough to say they have one online.', us: 'A multi-page, professionally structured website built around your vision, your brand, and your customers.' },
  { them: 'Cookie-cutter templates that look like every other small business site.', us: 'A custom design that actually reflects who you are and makes the right first impression.' },
  { them: 'Juggling dozens of clients — slow to respond, hard to reach when something needs fixing.', us: 'A small, focused startup where you talk directly to us. Fast responses, real accountability.' },
  { them: "Outdated tools and approaches at prices that don't match the quality.", us: 'The latest technology — Next.js, modern SEO, analytics — at prices built for small business budgets.' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900 border-t border-slate-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-900/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">Why Locallyft</p>
        <h2 className="text-3xl font-bold text-slate-100 mb-3">We Know Both Sides — Tech and Business</h2>
        <div className="w-16 h-1 bg-blue-600 mb-12 rounded-full" />

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Locallyft is run by <span className="text-slate-100 font-semibold">Manish Yagni</span>, a business operations and analytics professional with experience at global companies.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              Most web agencies build websites. Most marketing agencies run ads. We do both — and we connect them with data. That means you get a website built to convert, marketing that targets the right people, and reporting that shows you exactly what's working.
            </p>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              We focus exclusively on small businesses because that's where focused effort makes the biggest difference. No big agency overhead. No account managers in the middle. You work directly with us.
            </p>
            <a href="#contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-lg transition-colors">
              Let's Talk About Your Business
            </a>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { number: '4+', label: 'Years of Experience' },
              { number: '2', label: 'Websites Launched' },
              { number: '4', label: 'Stores Helped' },
              { number: '2', label: 'Global Companies' },
            ].map((stat) => (
              <div key={stat.label} className="bg-slate-800 rounded-xl p-6 text-center border border-slate-700 hover:border-blue-500 transition-colors">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison */}
        <div>
          <h3 className="text-2xl font-bold text-slate-100 mb-2 text-center">The Locallyft Difference</h3>
          <p className="text-slate-400 text-base text-center mb-10">Here's what separates us from the rest.</p>

          <div className="grid grid-cols-2 gap-4 mb-3 px-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0">
                <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <span className="text-slate-400 text-sm font-bold uppercase tracking-wider">Others</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <svg className="w-3.5 h-3.5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-blue-600 text-sm font-bold uppercase tracking-wider">Locallyft</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {comparisons.map((row, i) => (
              <div key={i} className="grid grid-cols-2 gap-px rounded-xl overflow-hidden border border-slate-700">
                <div className="bg-slate-800 px-5 py-5 flex items-start gap-3">
                  <svg className="w-4 h-4 text-slate-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <p className="text-slate-400 text-base leading-relaxed">{row.them}</p>
                </div>
                <div className="bg-blue-950/30 border-l border-blue-900/50 px-5 py-5 flex items-start gap-3">
                  <svg className="w-4 h-4 text-blue-600 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <p className="text-slate-200 text-base leading-relaxed font-medium">{row.us}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
