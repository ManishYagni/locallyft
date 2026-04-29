const experiences = [
  {
    company: 'Amazon',
    location: 'HYD-13, Hyderabad',
    role: 'Business Operations Specialist',
    team: 'Audits & Insights Team',
    period: 'Past Experience',
    description: [
      'Conducted data analysis and generated actionable insights for internal audits across operational processes.',
      'Collaborated with cross-functional teams to identify inefficiencies and recommend process improvements.',
      'Produced structured reports and dashboards to support leadership decision-making.',
      'Ensured audit accuracy and compliance with operational standards at scale.',
    ],
    color: 'text-orange-400',
    border: 'border-orange-500/30',
    dot: 'bg-orange-400',
  },
  {
    company: 'Furniture Chain — Multi-Store',
    location: 'Regional Operations',
    role: 'Analytics & Digital Marketing Consultant',
    team: '4-Store Retail Chain',
    period: 'Project',
    description: [
      'Performed end-to-end analytics for a furniture chain operating across 4 store locations.',
      'Built customer segmentation models to identify high-value customer groups and buying patterns.',
      'Delivered digital marketing insights including campaign performance, channel ROI, and audience targeting.',
      'Presented findings and recommendations directly to business stakeholders.',
    ],
    color: 'text-green-400',
    border: 'border-green-500/30',
    dot: 'bg-green-400',
  },
  {
    company: 'Wipro',
    location: 'India',
    role: 'Java / J2EE Intern',
    team: 'Software Development',
    period: 'Internship',
    description: [
      'Developed and maintained enterprise Java/J2EE applications as part of a software delivery team.',
      'Gained exposure to object-oriented design, RESTful APIs, and backend development workflows.',
      'Collaborated with senior engineers on feature implementation and code reviews.',
    ],
    color: 'text-blue-400',
    border: 'border-blue-500/30',
    dot: 'bg-blue-400',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-2">Experience</h2>
        <div className="w-16 h-1 bg-blue-500 mb-12 rounded-full" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-700 hidden md:block" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp) => (
              <div key={exp.company} className="md:pl-14 relative">
                {/* Timeline dot */}
                <div className={`absolute left-2.5 top-6 w-3 h-3 rounded-full ${exp.dot} hidden md:block -translate-x-1/2 border-2 border-slate-800`} />

                <div className={`bg-slate-900 rounded-xl p-6 border ${exp.border} hover:border-opacity-80 transition-colors`}>
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className={`text-xl font-bold ${exp.color}`}>{exp.company}</h3>
                      <p className="text-white font-semibold mt-1">{exp.role}</p>
                      <p className="text-slate-400 text-sm">{exp.team} &mdash; {exp.location}</p>
                    </div>
                    <span className="bg-slate-800 text-slate-400 text-xs px-3 py-1 rounded-full border border-slate-700">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.description.map((point, i) => (
                      <li key={i} className="text-slate-300 text-sm flex gap-2">
                        <span className="text-blue-400 mt-1 flex-shrink-0">▸</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
