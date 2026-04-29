import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const projects = [
  {
    title: 'Globe Furniture MA',
    url: 'https://globefurniturema.com',
    type: 'Website + SEO',
    description: 'Full website design, development, and launch for a furniture showroom in Massachusetts. Built to attract local customers and drive showroom visits.',
    tags: ['Next.js', 'React', 'SEO', 'Responsive Design', 'Deployment'],
    results: [
      'End-to-end build from design to live deployment',
      'Mobile-responsive across all devices',
      'SEO-optimized pages for local search',
      'Product catalog and inquiry system',
    ],
    accent: 'blue',
  },
  {
    title: 'Modern Furniture & Mattresses',
    url: 'https://modernfurnitureandmattresses.com',
    type: 'Website',
    description: 'Professional website for a multi-location furniture and mattress chain. Built for speed and clarity — giving customers an easy way to find locations and browse products.',
    tags: ['Web Development', 'Deployment', 'Performance', 'Responsive Design'],
    results: [
      'Full website build and live deployment',
      'Fast-loading, performance-optimized pages',
      'Location & contact features for multiple stores',
      'Clean, professional design that builds trust',
    ],
    accent: 'indigo',
  },
];

const accentMap: Record<string, { badge: string; bullet: string; border: string; tag: string }> = {
  blue:   { badge: 'bg-blue-100 text-blue-700',   bullet: 'text-blue-600',   border: 'border-blue-200', tag: 'bg-blue-50 text-blue-700 border-blue-200' },
  indigo: { badge: 'bg-indigo-100 text-indigo-700', bullet: 'text-indigo-600', border: 'border-indigo-200', tag: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        {/* Header */}
        <section className="pt-32 pb-16 bg-gray-50 border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6">
            <a href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 text-sm mb-6 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </a>
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">Our Work</p>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Real Businesses, Real Websites</h1>
            <div className="w-16 h-1 bg-blue-600 rounded-full mb-4" />
            <p className="text-slate-600 text-lg max-w-2xl leading-relaxed">
              Here are the websites we've designed and built for local businesses. Click any site to explore it live.
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6 flex flex-col gap-20">
            {projects.map((project) => {
              const colors = accentMap[project.accent];
              return (
                <div key={project.title}>
                  {/* Info row */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colors.badge}`}>{project.type}</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-1">{project.title}</h2>
                      <p className="text-slate-600 text-base leading-relaxed max-w-xl">{project.description}</p>
                    </div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
                    >
                      Visit Live Site
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>

                  {/* Browser mockup with iframe */}
                  <div className={`rounded-2xl border ${colors.border} overflow-hidden shadow-lg`}>
                    {/* Browser chrome */}
                    <div className="bg-gray-100 border-b border-gray-200 px-4 py-3 flex items-center gap-3">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 bg-white rounded-md px-3 py-1.5 text-xs text-slate-500 border border-gray-200 flex items-center gap-2">
                        <svg className="w-3 h-3 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        {project.url.replace('https://', '')}
                      </div>
                    </div>
                    {/* iframe */}
                    <div className="relative w-full group" style={{ height: '380px' }}>
                      <iframe
                        src={project.url}
                        title={project.title}
                        className="w-full h-full border-0"
                        style={{ transform: 'scale(1)', transformOrigin: 'top left' }}
                        loading="lazy"
                      />
                      {/* Clickable overlay */}
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors"
                      >
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-slate-900 font-semibold text-sm px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2">
                          Open Website
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>

                  {/* Results + tags */}
                  <div className="mt-6 grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-slate-900 font-semibold text-sm uppercase tracking-wider mb-3">What We Delivered</h3>
                      <ul className="space-y-2">
                        {project.results.map((r) => (
                          <li key={r} className="flex items-start gap-2 text-slate-600 text-sm">
                            <span className={`flex-shrink-0 mt-0.5 ${colors.bullet}`}>✓</span>
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-semibold text-sm uppercase tracking-wider mb-3">Tech & Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className={`text-xs px-2.5 py-1 rounded-full border font-medium ${colors.tag}`}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gray-50 border-t border-gray-200">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Want a website like these?</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              We'll build you a professional website from scratch — design, development, and launch included.
            </p>
            <a href="/#contact" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 rounded-lg transition-colors text-base">
              Get a Free Quote →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
