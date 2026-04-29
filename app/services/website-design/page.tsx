import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import WebsiteShowcase from '../../components/WebsiteShowcase';

const includes = [
  'Custom multi-page design tailored to your brand',
  'Mobile-responsive layout for all screen sizes',
  'Fast load times and optimized performance',
  'Contact forms and inquiry systems',
  'Google Maps and location integration',
  'Basic on-page SEO setup on every page',
  'Domain setup and live deployment',
  'Ongoing support — we handle all updates for you',
];

const process = [
  { step: '01', title: 'Discovery Call', desc: 'We learn about your business, your goals, and what you want your website to achieve.' },
  { step: '02', title: 'Design & Content', desc: 'We design the site around your brand and write content that speaks to your customers.' },
  { step: '03', title: 'Build & Review', desc: 'We build the full site and walk you through it. Your feedback shapes the final product.' },
  { step: '04', title: 'Launch', desc: 'We handle domain setup, hosting, and go live. Your business is open online 24/7.' },
];

const faqs = [
  { q: 'How long does it take to build a website?', a: 'Most websites are completed within 1–2 weeks from the discovery call. We work fast so your business is online as soon as possible.' },
  { q: 'Do I need to provide content and photos?', a: "Not necessarily. If you have a logo or photos, great — we'll use them. But if you don't, we can visit your store, take professional photos, and source or design everything needed to make your site look great. You don't need to have anything ready to get started." },
  { q: 'Who handles updates after the site is live?', a: 'We do. Once your site is live, you reach out to us whenever you need something changed — new photos, updated hours, a new page, anything. We take care of it so you can focus on running your business.' },
  { q: 'What if I already have a website?', a: 'We can redesign and rebuild your existing site from scratch, or improve specific areas if that makes more sense for your budget.' },
];

export default function WebsiteDesignPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-28 pb-0 bg-slate-950 relative overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.08) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

          {/* Hero text — full width container */}
          <div className="max-w-6xl mx-auto px-8 relative z-10 pb-12">
            <a href="/#services" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm mb-6 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Services
            </a>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div className="flex-1">
                <div className="w-12 h-12 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-5">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-2">Our Services</p>
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-5 leading-tight">
                  Website Design &<br />Development
                </h1>
                <p className="text-slate-300 text-xl leading-relaxed max-w-2xl">
                  A professional, custom-built website that represents your business the way it deserves —
                  designed to attract customers and built to last.
                </p>
              </div>
              <div className="flex-shrink-0">
                <a href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-10 py-4 rounded-lg transition-colors shadow-lg shadow-blue-600/20 text-lg">
                  Get a Free Quote
                </a>
              </div>
            </div>
          </div>

          {/* Full-width showcase — outside the constrained div */}
          <WebsiteShowcase />
        </section>

        {/* What's included */}
        <section className="py-16 bg-slate-900 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-8">
            <h2 className="text-3xl font-bold text-white mb-2">What&apos;s Included</h2>
            <div className="w-12 h-1 bg-blue-500 rounded-full mb-8" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {includes.map((item) => (
                <div key={item} className="flex items-start gap-3 bg-slate-800 rounded-xl px-5 py-4 border border-slate-700">
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-slate-200 text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* No photos? No problem */}
        <section className="py-14 bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-8">
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start gap-8">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-slate-900 font-bold text-2xl mb-2">No photos or logo? No problem.</h3>
                <p className="text-slate-700 text-lg leading-relaxed mb-4">
                  Most of our clients don't have professional photos ready — and that's completely fine. If you can't provide photos,
                  we'll come to your store, take the pictures ourselves, and make sure your business looks professional online.
                </p>
                <ul className="space-y-2">
                  {[
                    'We visit your location and photograph your space, products, or team',
                    "We can design or source a logo if you don't have one",
                    'We write the content — you just tell us about your business',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-slate-700 text-base">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-16 bg-slate-950 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-8">
            <h2 className="text-3xl font-bold text-white mb-2">How It Works</h2>
            <div className="w-12 h-1 bg-blue-500 rounded-full mb-8" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((p) => (
                <div key={p.step} className="bg-slate-900 border border-slate-700 rounded-xl p-6">
                  <div className="text-blue-400 font-bold text-3xl mb-3">{p.step}</div>
                  <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
                  <p className="text-slate-300 text-base leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-slate-900 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-8">
            <h2 className="text-3xl font-bold text-white mb-2">Common Questions</h2>
            <div className="w-12 h-1 bg-blue-500 rounded-full mb-8" />
            <div className="grid md:grid-cols-2 gap-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                  <h3 className="text-white font-semibold text-lg mb-2">{faq.q}</h3>
                  <p className="text-slate-300 text-base leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-slate-950">
          <div className="max-w-3xl mx-auto px-8 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
            <p className="text-slate-300 text-xl mb-8 leading-relaxed">
              Tell us about your business and we&apos;ll put together a free quote with no strings attached.
            </p>
            <a href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-12 py-4 rounded-lg transition-colors text-lg shadow-lg shadow-blue-600/20">
              Get Your Free Quote →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
