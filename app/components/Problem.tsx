import Image from 'next/image';

export default function Problem() {
  return (
    <section className="py-24 bg-slate-950 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6">

        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2 text-center">The Reality</p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4 text-center">
          Your Customers Are Online.<br />
          <span className="text-slate-400">Is Your Business?</span>
        </h2>
        <p className="text-slate-400 text-lg text-center max-w-2xl mx-auto mb-16 leading-relaxed">
          Every day, people walk right past great local businesses — not because they don&apos;t need them,
          but because they can&apos;t find them online. We fix that.
        </p>

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {/* Before */}
          <div className="flex flex-col rounded-2xl overflow-hidden border border-red-900/50 bg-red-950/20">
            <div className="relative w-full aspect-[4/3]">
              <Image
                src="/before-locallift.png"
                alt="Local businesses struggling with no digital presence"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 bg-red-950/80 border border-red-700 text-red-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                Without Locallyft
              </div>
            </div>
            <div className="p-6 flex-1">
              <h3 className="text-slate-100 font-bold text-xl mb-3">Invisible to Customers</h3>
              <p className="text-slate-400 text-base leading-relaxed mb-4">
                Great businesses sit empty while potential customers walk right by — scrolling their
                phones, searching online, and finding your competitors instead.
              </p>
              <ul className="space-y-2">
                {[
                  'No website or outdated online presence',
                  'Not showing up in local Google searches',
                  'Missing out on customers who are ready to buy',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-400 text-sm">
                    <span className="text-red-400 mt-0.5 flex-shrink-0">✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* After */}
          <div className="flex flex-col rounded-2xl overflow-hidden border border-blue-900/50 bg-blue-950/20">
            <div className="relative w-full aspect-[4/3]">
              <Image
                src="/after-locallift.png"
                alt="Local businesses thriving with Locallyft digital presence"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 bg-blue-950/80 border border-blue-700 text-blue-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                With Locallyft
              </div>
            </div>
            <div className="p-6 flex-1">
              <h3 className="text-slate-100 font-bold text-xl mb-3">Packed With Customers</h3>
              <p className="text-slate-400 text-base leading-relaxed mb-4">
                A strong digital presence turns your business into the obvious local choice — bringing
                in a steady flow of new customers who found you exactly when they needed you.
              </p>
              <ul className="space-y-2">
                {[
                  'Professional website that works 24/7',
                  'Ranking at the top of local Google searches',
                  'More walk-ins, calls, and online inquiries',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-400 text-sm">
                    <span className="text-blue-400 mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Get Your Business Found →
          </a>
        </div>

      </div>
    </section>
  );
}
