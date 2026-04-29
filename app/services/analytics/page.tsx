import Image from 'next/image';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const includes = [
  'Google Analytics 4 setup and configuration',
  'Google Search Console integration',
  'Customer behavior and traffic analysis',
  'Conversion tracking setup',
  'Custom dashboard built for your business',
  'Digital marketing campaign performance review',
  'Monthly plain-English growth summary',
  'Actionable recommendations each report',
];

const process = [
  { step: '01', title: 'Setup', desc: 'We install and configure analytics tools correctly so you get accurate, meaningful data from day one.' },
  { step: '02', title: 'Baseline', desc: 'We establish where your business currently stands — traffic, conversions, and customer behavior.' },
  { step: '03', title: 'Insights', desc: 'We analyze the data and translate it into clear insights — what\'s working, what isn\'t, and why.' },
  { step: '04', title: 'Monthly Report', desc: 'Every month you get a simple, visual report that shows your progress and what we recommend next.' },
];

const faqs = [
  { q: 'I\'m not a data person — will I understand the reports?', a: 'Absolutely. We write reports in plain English, not technical jargon. You\'ll know exactly what\'s happening and what it means for your business.' },
  { q: 'Do I need a website already to use analytics?', a: 'Yes — analytics tracks what happens on your website. If you need one built first, we can handle both together.' },
  { q: 'What if I already have Google Analytics set up?', a: 'We\'ll audit your existing setup. Many small businesses have analytics installed incorrectly and are looking at bad data. We\'ll fix it.' },
  { q: 'How often will I get reports?', a: 'Monthly by default, but we can set up weekly snapshots if you prefer to stay more closely in the loop.' },
];

export default function AnalyticsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-slate-950 relative overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.08) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-teal-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <a href="/#services" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm mb-8 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Services
            </a>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-14 h-14 rounded-xl bg-teal-500/15 text-teal-400 flex items-center justify-center mb-6">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Our Services</p>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                  Analytics &<br />Reporting
                </h1>
                <p className="text-slate-300 text-xl leading-relaxed mb-8">
                  Stop guessing what&apos;s working. We set up the right tools, read the data, and
                  deliver clear monthly reports that help you make smarter decisions.
                </p>
                <a href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg shadow-blue-600/20">
                  Get a Free Setup Audit
                </a>
              </div>
              <div className="relative">
                <Image
                  src="/analytics-hero.webp"
                  alt="Business analytics and data reporting"
                  width={600}
                  height={450}
                  className="w-full h-auto object-cover opacity-100 mix-blend-luminosity brightness-125"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-slate-950/30 to-slate-950/80" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              </div>
            </div>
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
                  <svg className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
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
                  <div className="text-teal-400 font-bold text-3xl mb-3">{p.step}</div>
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
            <h2 className="text-3xl font-bold text-white mb-4">Know Exactly What&apos;s Working</h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Get your analytics set up right and start making decisions backed by real data.
            </p>
            <a href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-10 py-4 rounded-lg transition-colors text-lg shadow-lg shadow-blue-600/20">
              Get Started →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
