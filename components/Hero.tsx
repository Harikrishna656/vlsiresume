export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-14">
      <div className="max-w-3xl text-center">
        <p className="text-green-400 text-sm tracking-widest uppercase mb-4 font-mono">
          MCA Graduate · Aspiring Chip Verification Engineer
        </p>
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Hari Krishna
        </h1>
        <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
          Transitioning from <span className="text-white font-medium">2+ years of full-stack development</span> into{" "}
          <span className="text-green-400 font-medium">VLSI chip verification</span>. Building RTL designs
          and testbenches with Verilog and Xilinx ISE 14.7.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white rounded font-medium transition-colors"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-green-700 hover:border-green-400 text-green-400 rounded font-medium transition-colors"
          >
            Contact Me
          </a>
        </div>

        {/* Tech strip */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {["Verilog", "Xilinx ISE 14.7", "ISim", "RTL Design", "Testbench", "Digital Logic"].map((t) => (
            <span
              key={t}
              className="px-3 py-1 bg-gray-900 border border-green-900/60 text-green-400 text-xs font-mono rounded"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
