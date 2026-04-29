const skillCategories = [
  {
    title: 'Analytics & Insights',
    icon: '📊',
    skills: [
      'Data Analysis',
      'Customer Segmentation',
      'Business Intelligence',
      'KPI Reporting',
      'Digital Marketing Analytics',
      'Audit & Compliance Insights',
      'Excel / Google Sheets',
      'SQL',
    ],
  },
  {
    title: 'Web Development & Deployment',
    icon: '💻',
    skills: [
      'Next.js',
      'React',
      'HTML / CSS / JavaScript',
      'Java / J2EE',
      'Website Deployment',
      'Domain & Hosting Management',
      'SEO Basics',
      'Responsive Design',
    ],
  },
  {
    title: 'Business Operations',
    icon: '🏢',
    skills: [
      'Project Management',
      'Stakeholder Communication',
      'Process Optimization',
      'Operations Analysis',
      'Cross-functional Collaboration',
      'Reporting & Documentation',
      'Vendor & Client Coordination',
      'Strategic Planning',
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠️',
    skills: [
      'Google Analytics',
      'Microsoft Office Suite',
      'Jira / Confluence',
      'CRM Tools',
      'AWS (exposure)',
      'Git / GitHub',
      'Tableau / Power BI',
      'Figma (wireframing)',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-2">Skills</h2>
        <div className="w-16 h-1 bg-blue-500 mb-12 rounded-full" />

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-white font-semibold text-lg">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-700 text-slate-300 text-sm px-3 py-1 rounded-full border border-slate-600 hover:border-blue-400 hover:text-blue-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
