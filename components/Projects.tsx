const projects = [
  {
    name: "UART Transceiver",
    stack: "Verilog · Xilinx ISE 14.7 · ISim",
    description:
      "Designed a UART transmitter and receiver with configurable baud rate, 8-bit data frame, start/stop bit logic, and parity checking. Wrote a Verilog testbench and verified serial bit framing via ISim waveform analysis.",
    highlights: ["Configurable baud rate", "Start/Stop bit logic", "Parity checking", "ISim waveform verified"],
    github: "https://github.com/Harikrishna656",
  },
  {
    name: "4-bit Ripple Carry Adder",
    stack: "Verilog · Xilinx ISE 14.7 · ISim",
    description:
      "Implemented a 4-bit adder by cascading four Full Adder module instances with carry-chain propagation. Demonstrated hierarchical RTL design and module reuse. Extended to a 16-bit adder.",
    highlights: ["Cascaded Full Adder instances", "Carry-chain propagation", "Hierarchical design", "Testbench verified"],
    github: "https://github.com/Harikrishna656",
  },
  {
    name: "Full Adder with Half Adder Instantiation",
    stack: "Verilog · Xilinx ISE 14.7 · ISim",
    description:
      "Built a Full Adder by instantiating two Half Adder sub-modules, showcasing module reuse and hierarchical design principles in Verilog RTL.",
    highlights: ["Module instantiation", "Hierarchical RTL", "Truth-table testbench", "Zero logic errors"],
    github: "https://github.com/Harikrishna656",
  },
  {
    name: "Arithmetic Circuit Suite",
    stack: "Verilog · Xilinx ISE 14.7 · ISim",
    description:
      "Designed and verified Half Adder, Full Adder, Half Subtractor, Full Subtractor, and a 4-bit Subtractor. Each module has an exhaustive testbench covering all input combinations.",
    highlights: ["5 modules", "Exhaustive testbenches", "All combinations verified", "Waveform analysis"],
    github: "https://github.com/Harikrishna656",
  },
  {
    name: "Synchronous Up-Counter",
    stack: "Verilog · Xilinx ISE 14.7 · ISim",
    description:
      "Designed a clock-driven synchronous counter with active-low reset. Synthesised in Xilinx ISE and verified clock-edge behaviour and reset functionality through ISim waveform analysis.",
    highlights: ["Sequential logic", "Active-low reset", "Clock-edge verified", "ISE synthesis"],
    github: "https://github.com/Harikrishna656",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2 tracking-wide uppercase">
          HDL / Verification Projects
        </h2>
        <div className="w-12 h-1 bg-green-500 mb-10" />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div
              key={p.name}
              className="bg-gray-950 border border-gray-800 rounded-lg p-6 flex flex-col hover:border-green-800 transition-colors"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-white font-bold text-base">{p.name}</h3>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-green-400 transition-colors shrink-0"
                  title="GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.165c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
              </div>

              <span className="text-green-400 text-xs font-mono mb-3">{p.stack}</span>
              <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">{p.description}</p>

              <div className="flex flex-wrap gap-2">
                {p.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-2 py-0.5 bg-green-950 text-green-400 text-xs rounded border border-green-900/50"
                  >
                    {h}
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
