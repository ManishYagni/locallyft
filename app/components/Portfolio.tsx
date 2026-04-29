const work = [
  {
    title: 'Globe Furniture MA',
    url: 'https://globefurniturema.com',
    type: 'Website + SEO',
    tags: ['Next.js', 'React', 'SEO', 'Responsive Design', 'Deployment'],
    description: 'Full website design, development, and launch for a furniture showroom. Built to attract local customers and drive showroom visits.',
    results: ['End-to-end build from design to live deployment', 'Mobile-responsive across all devices', 'SEO-optimized pages for local search', 'Product catalog and inquiry system'],
    accent: 'blue',
  },
  {
    title: 'Modern Furniture & Mattresses',
    url: 'https://modernfurnitureandmattresses.com',
    type: 'Website',
    tags: ['Web Development', 'Deployment', 'Performance', 'Responsive Design'],
    description: 'Professional website for a multi-location furniture and mattress chain. Built for speed and clarity — giving customers an easy way to find locations and browse products.',
    results: ['Full website build and live deployment', 'Fast-loading, performance-optimized pages', 'Location & contact features for multiple stores', 'Clean, professional design that builds trust'],
    accent: 'indigo',
  },
  {
    title: 'Furniture Chain Digital Analytics',
    url: null,
    type: 'Digital Marketing Analytics',
    tags: ['Customer Segmentation', 'Google Analytics', 'Reporting', 'Marketing Insights'],
    description: 'Comprehensive digital marketing analysis for a retail chain across 4 store locations. Delivered customer segmentation, campaign performance reporting, and growth recommendations.',
    results: ['Customer segmentation across 4 locations', 'Digital marketing campaign analysis', 'Actionable growth recommendations', 'Stakeholder reporting and presentations'],
    accent: 'teal',
  },
];

const accentMap: Record<string, { badge: string; bullet: string; tag: string; border: string }> = {
  blue:   { badge: 'bg-blue-900/50 text-blue-300',   bullet: 'text-blue-400',   tag: 'bg-slate-700 text-slate-300 border-slate-600', border: 'border-slate-700 hover:border-blue-500' },
  indigo: { badge: 'bg-indigo-900/50 text-indigo-300', bullet: 'text-indigo-400', tag: 'bg-slate-700 text-slate-300 border-slate-600', border: 'border-slate-700 hover:border-indigo-500' },
  teal:   { badge: 'bg-teal-900/50 text-teal-300',   bullet: 'text-teal-400',   tag: 'bg-slate-700 text-slate-300 border-slate-600', border: 'border-slate-700 hover:border-teal-500' },
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-slate-950 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">Our Work</p>
        <h2 className="text-3xl font-bold text-slate-100 mb-3">Real Businesses, Real Results</h2>
        <div className="w-16 h-1 bg-blue-600 mb-6 rounded-full" />
        <p className="text-slate-400 text-lg max-w-2xl mb-14 leading-relaxed">
          We've helped small businesses build their online presence from the ground up. Here's what we've built.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {work.map((item) => {
            const colors = accentMap[item.accent];
            return (
              <div key={item.title} className={`bg-slate-800 rounded-xl border ${colors.border} p-6 flex flex-col transition-shadow`}>
                <div className="flex items-start justify-between mb-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colors.badge}`}>{item.type}</span>
                  {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 transition-colors" aria-label="Visit site">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>

                <h3 className="text-slate-100 font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-slate-400 text-base leading-relaxed mb-4 flex-1">{item.description}</p>

                <ul className="space-y-1.5 mb-5">
                  {item.results.map((r) => (
                    <li key={r} className="text-slate-400 text-sm flex gap-2">
                      <span className={`flex-shrink-0 ${colors.bullet}`}>✓</span> {r}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className={`text-xs px-2 py-0.5 rounded border ${colors.tag}`}>{tag}</span>
                  ))}
                </div>

                {item.url && (
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-5 w-full text-center text-sm font-semibold text-blue-400 border border-blue-800 rounded-lg py-2 hover:bg-blue-900/30 transition-colors">
                    Visit Site →
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
