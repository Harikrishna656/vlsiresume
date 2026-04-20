const experience = [
  {
    title: "Web Application Developer",
    company: "Global Software Solutions",
    location: "Tirunelveli, Tamil Nadu",
    period: "Nov 2023 – Present",
    bullets: [
      "Contributed to Torus, a production low-code platform serving 500+ active users; applied systematic debugging and root cause analysis to resolve complex defects.",
      "Identified and resolved system performance bottlenecks — 40% reduction in page load time and 30% improvement in query response time.",
      "Participated in code reviews and refactored legacy modules, contributing to a 25% reduction in production bugs over two quarters.",
      "Delivered 10+ features across 3 Agile sprints in a cross-functional team.",
    ],
    transferable: true,
  },
];

const training = [
  {
    title: "Web Development Intern",
    org: "Tamilnadu Tourism Development Corporation (TTDC)",
    period: "2022",
    desc: "Developed and maintained portal web pages; strengthened structured problem-solving and documentation skills.",
  },
  {
    title: "Web Development Training",
    org: "Internshala Trainings",
    period: "2021",
    desc: "Completed structured training covering programming fundamentals and algorithmic thinking.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-gray-950">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2 tracking-wide uppercase">Experience</h2>
        <div className="w-12 h-1 bg-green-500 mb-10" />

        {/* Work */}
        <div className="mb-12">
          {experience.map((job) => (
            <div key={job.title} className="border-l-2 border-green-700 pl-6 mb-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h3 className="text-white font-bold text-base">{job.title}</h3>
                <span className="text-xs text-green-400 bg-green-950 border border-green-900/50 px-2 py-0.5 rounded font-mono">
                  {job.period}
                </span>
              </div>
              <p className="text-gray-400 text-sm italic mb-4">
                {job.company} — {job.location}
              </p>
              <ul className="flex flex-col gap-2">
                {job.bullets.map((b, i) => (
                  <li key={i} className="text-gray-300 text-sm flex gap-2">
                    <span className="text-green-500 mt-0.5 shrink-0">▸</span>
                    {b}
                  </li>
                ))}
              </ul>
              {job.transferable && (
                <p className="mt-4 text-xs text-green-600 italic">
                  * Debugging, performance analysis, and code-review skills directly transferable to chip verification workflows.
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Training */}
        <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-wide">
          Internship & Training
        </h3>
        <div className="flex flex-col gap-5">
          {training.map((t) => (
            <div key={t.title} className="border-l-2 border-gray-700 pl-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h4 className="text-white font-semibold text-sm">{t.title}</h4>
                <span className="text-xs text-gray-500 font-mono">{t.period}</span>
              </div>
              <p className="text-gray-500 text-xs italic mb-2">{t.org}</p>
              <p className="text-gray-400 text-sm">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
