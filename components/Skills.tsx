const skillGroups = [
  {
    title: "HDL Languages",
    skills: ["Verilog", "SystemVerilog (learning)"],
  },
  {
    title: "Simulation & EDA Tools",
    skills: ["Xilinx ISE 14.7", "ISim", "Icarus Verilog", "GTKWave"],
  },
  {
    title: "Verification Concepts",
    skills: ["RTL Design", "Testbench Development", "Waveform Analysis", "Functional Verification"],
  },
  {
    title: "Digital Design",
    skills: ["Combinational Logic", "Sequential Logic", "FSM", "UART Protocol", "Timing Analysis"],
  },
  {
    title: "Programming",
    skills: ["Java", "TypeScript", "JavaScript", "Next.js", "Nest.js"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Docker", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 bg-gray-950">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2 tracking-wide uppercase">Skills</h2>
        <div className="w-12 h-1 bg-green-500 mb-10" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-gray-900 border border-gray-800 rounded-lg p-5 hover:border-green-800 transition-colors"
            >
              <h3 className="text-green-400 text-xs font-bold uppercase tracking-widest mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded font-mono"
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
