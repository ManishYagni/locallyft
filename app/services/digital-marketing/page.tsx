import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Image from 'next/image';

const includes = [
  'Google Ads setup and campaign management',
  'Facebook & Instagram ad campaigns',
  'Audience targeting and retargeting',
  'Ad copy and creative direction',
  'Social media profile setup and management',
  'Monthly content calendar and posting',
  'Email marketing campaigns',
  'Performance tracking and reporting',
];

const process = [
  { step: '01', title: 'Goal Setting', desc: 'We define what success looks like for your business — more calls, more walk-ins, more online orders.' },
  { step: '02', title: 'Campaign Setup', desc: 'We build your ad campaigns, targeting the right people in the right places at the right time.' },
  { step: '03', title: 'Launch & Optimize', desc: 'Campaigns go live and we monitor performance daily, making adjustments to improve reach and engagement.' },
  { step: '04', title: 'Monthly Reports', desc: 'You get a plain-English breakdown of how your campaigns performed and what\'s coming next.' },
];

const faqs = [
  { q: 'Which platform should I advertise on?', a: 'It depends on your business and who you\'re trying to reach. We\'ll assess your goals and recommend the right channels — whether that\'s Google, Facebook, Instagram, or a combination.' },
  { q: 'Which platform is better — Google or Facebook?', a: 'It depends on your business. Google Ads capture people actively searching. Facebook and Instagram build awareness. We\'ll recommend the right mix for you and handle the setup.' },
  { q: 'Do I need a social media presence?', a: 'It helps, but we can build it from scratch. We\'ll set up your profiles, create content, and grow your following as part of the service.' },
  { q: 'How soon will my campaigns go live?', a: 'Once we complete the discovery call and have the details we need, most campaigns are set up and live within one week.' },
];

export default function DigitalMarketingPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 bg-slate-950 relative overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.08) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <a href="/#services" className="inline-flex items-center gap-2 text-slate-400 hover:text-blue-400 text-sm mb-8 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Services
            </a>

            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* Left — text */}
              <div className="flex-1">
                <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Our Services</p>
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                  Digital<br />Marketing
                </h1>
                <p className="text-slate-300 text-xl leading-relaxed mb-8">
                  Reach more customers where they actually spend their time. We run ad campaigns and
                  manage your social media so you can focus on running your business.
                </p>
                <a href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg shadow-blue-600/20">
                  Get a Free Strategy Call
                </a>
              </div>

              {/* Right — image blended into background */}
              <div className="flex-1 flex justify-center">
                <div className="relative w-full max-w-lg">
                  <Image
                    src="/digital-marketing-hero.png"
                    alt="Digital Marketing for your website"
                    width={600}
                    height={480}
                    className="w-full h-auto"
                    style={{
                      maskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, black 40%, transparent 80%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, black 40%, transparent 80%)',
                      opacity: 0.9,
                    }}
                    priority
                  />
                </div>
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
                  <svg className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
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
                  <div className="text-violet-400 font-bold text-3xl mb-3">{p.step}</div>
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
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Reach More Customers?</h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Let&apos;s talk about your business and put together a marketing plan that works for you.
            </p>
            <a href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold px-10 py-4 rounded-lg transition-colors text-lg shadow-lg shadow-blue-600/20">
              Start Your Campaign →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
