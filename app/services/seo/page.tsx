import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const includes = [
  'Google Business Profile setup & full optimization',
  'Local keyword research for your area and industry',
  'On-page SEO for every page of your website',
  'Title tags, meta descriptions, and structured data',
  'Google Search Console setup and monitoring',
  'Citation building across local directories',
  'Competitor analysis and gap identification',
  'Monthly keyword ranking reports',
];

const process = [
  { step: '01', title: 'Audit', desc: "We start with a full audit of your current online presence — what's working, what's missing, and where you're losing customers." },
  { step: '02', title: 'Strategy', desc: 'We build a local SEO plan around the exact keywords your customers are already searching in your area.' },
  { step: '03', title: 'Optimization', desc: 'We optimize your website, Google Business Profile, and directory listings to signal authority to Google.' },
  { step: '04', title: 'Track & Report', desc: 'You get monthly reports showing where you rank, how traffic is growing, and what we\'re working on next.' },
];

const faqs = [
  { q: 'How long does SEO take to work?', a: 'Local SEO typically starts showing results within 2–3 months. You\'ll see gradual improvement in rankings and traffic as Google recognizes your authority.' },
  { q: 'Do I need a website for SEO?', a: 'Yes — SEO works best with a proper website. If you don\'t have one, we can build one and handle SEO together as a package.' },
  { q: 'What is a Google Business Profile?', a: 'It\'s your business listing on Google Maps and local search results. Properly optimized, it\'s one of the most powerful free tools for local visibility.' },
  { q: 'Can you guarantee #1 rankings?', a: 'No reputable agency can guarantee specific rankings — Google\'s algorithm is their own. What we guarantee is consistent, proven work that moves the needle over time.' },
];

export default function SEOPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-slate-950 relative overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.08) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <a href="/#services" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm mb-8 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Services
            </a>
            <div className="w-14 h-14 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center mb-6">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Our Services</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              SEO &<br />Local Search
            </h1>
            <p className="text-slate-300 text-xl leading-relaxed max-w-2xl mb-8">
              When someone in your area searches for what you offer, your business should be the first
              thing they see. We make that happen.
            </p>
            <a href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg shadow-blue-600/20">
              Get a Free SEO Audit
            </a>
          </div>
        </section>

        {/* What's included */}
        <section className="py-20 bg-slate-900 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-white mb-2">What&apos;s Included</h2>
            <div className="w-12 h-1 bg-blue-500 rounded-full mb-10" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {includes.map((item) => (
                <div key={item} className="flex items-start gap-3 bg-slate-800 rounded-xl px-5 py-4 border border-slate-700">
                  <svg className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-slate-200 text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 bg-slate-950 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-white mb-2">How It Works</h2>
            <div className="w-12 h-1 bg-blue-500 rounded-full mb-10" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((p) => (
                <div key={p.step} className="bg-slate-900 border border-slate-700 rounded-xl p-6">
                  <div className="text-indigo-400 font-bold text-3xl mb-3">{p.step}</div>
                  <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
                  <p className="text-slate-300 text-base leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-slate-900 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-white mb-2">Common Questions</h2>
            <div className="w-12 h-1 bg-blue-500 rounded-full mb-10" />
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                  <h3 className="text-white font-semibold text-base mb-2">{faq.q}</h3>
                  <p className="text-slate-300 text-base leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Start Showing Up on Google</h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Get a free SEO audit and find out exactly where your business stands online.
            </p>
            <a href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-10 py-4 rounded-lg transition-colors text-lg shadow-lg shadow-blue-600/20">
              Get Your Free Audit →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
