const projects = [
  {
    title: 'Globe Furniture MA',
    url: 'https://globefurniturema.com',
    type: 'Web Development',
    tags: ['Next.js', 'React', 'Deployment', 'SEO', 'Responsive Design'],
    description:
      'Designed and developed a fully functional e-commerce and showroom website for a furniture retail business. Handled everything from design and development to domain setup and live deployment.',
    highlights: [
      'End-to-end build and deployment',
      'Mobile-responsive design',
      'Product catalog and inquiry system',
      'SEO-optimized structure',
    ],
    color: 'from-blue-600/20 to-indigo-600/20',
    border: 'border-blue-500/30',
    badge: 'bg-blue-500/20 text-blue-300',
  },
  {
    title: 'Modern Furniture & Mattresses',
    url: 'https://modernfurnitureandmattresses.com',
    type: 'Web Development',
    tags: ['Web Dev', 'Deployment', 'CMS', 'Responsive Design', 'Performance'],
    description:
      'Built and deployed a professional website for a furniture and mattress chain, enabling online presence for walk-in and digital customers. Focused on clean UI and fast load performance.',
    highlights: [
      'Full website build and deployment',
      'Fast-loading, optimized pages',
      'Business contact and location features',
      'Cross-browser compatibility',
    ],
    color: 'from-indigo-600/20 to-purple-600/20',
    border: 'border-indigo-500/30',
    badge: 'bg-indigo-500/20 text-indigo-300',
  },
  {
    title: 'Furniture Chain Analytics & Segmentation',
    url: null,
    type: 'Analytics & Insights',
    tags: ['Customer Segmentation', 'Digital Marketing', 'Analytics', 'Insights', 'Reporting'],
    description:
      'Conducted comprehensive analytics for a furniture retail chain with 4 store locations. Delivered customer segmentation, digital marketing performance analysis, and strategic insights to business stakeholders.',
    highlights: [
      'Customer segmentation across 4 stores',
      'Digital marketing campaign analysis',
      'Stakeholder insight presentations',
      'Actionable growth recommendations',
    ],
    color: 'from-green-600/20 to-teal-600/20',
    border: 'border-green-500/30',
    badge: 'bg-green-500/20 text-green-300',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-2">Projects</h2>
        <div className="w-16 h-1 bg-blue-500 mb-12 rounded-full" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`bg-gradient-to-br ${project.color} rounded-xl border ${project.border} p-6 flex flex-col hover:scale-[1.02] transition-transform`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${project.badge}`}>
                  {project.type}
                </span>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-blue-400 transition-colors"
                    aria-label="Visit site"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>

              <h3 className="text-white font-bold text-lg mb-3">{project.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

              <ul className="space-y-1 mb-5">
                {project.highlights.map((h) => (
                  <li key={h} className="text-slate-400 text-xs flex gap-2">
                    <span className="text-blue-400">✓</span> {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-slate-800/60 text-slate-400 text-xs px-2 py-0.5 rounded border border-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 w-full text-center text-sm font-semibold text-blue-400 border border-blue-500/40 rounded-lg py-2 hover:bg-blue-500/10 transition-colors"
                >
                  Visit Site →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
