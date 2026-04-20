export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2 tracking-wide uppercase">
          About
        </h2>
        <div className="w-12 h-1 bg-green-500 mb-10" />

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <p className="text-gray-300 leading-relaxed mb-4">
              I am an <span className="text-white font-medium">MCA graduate</span> with{" "}
              <span className="text-white font-medium">2+ years of professional software development experience</span>,
              actively transitioning into chip verification and VLSI design.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              I have built a hands-on foundation in <span className="text-green-400 font-medium">Verilog RTL design</span> and
              testbench development, working on combinational and sequential circuits using{" "}
              <span className="text-green-400 font-medium">Xilinx ISE 14.7</span> and ISim.
            </p>
            <p className="text-gray-300 leading-relaxed">
              My background in systematic debugging, modular code design, and performance analysis —
              from working on a production platform serving 500+ users — maps directly to functional
              verification workflows.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { label: "Degree", value: "MCA — Presidency College (Autonomous), 80%" },
              { label: "Location", value: "Tirunelveli, Tamil Nadu" },
              { label: "Experience", value: "2+ Years (Full-Stack Development)" },
              { label: "Target Role", value: "Chip / RTL Verification Engineer" },
              { label: "Tools", value: "Verilog · Xilinx ISE 14.7 · ISim" },
              { label: "GitHub", value: "github.com/Harikrishna656" },
            ].map(({ label, value }) => (
              <div key={label} className="flex gap-3 text-sm">
                <span className="text-green-400 font-semibold min-w-[90px]">{label}</span>
                <span className="text-gray-300">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
