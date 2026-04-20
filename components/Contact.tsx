const links = [
  {
    label: "Email",
    value: "harilook4u@gmail.com",
    href: "mailto:harilook4u@gmail.com",
  },
  {
    label: "GitHub",
    value: "github.com/Harikrishna656",
    href: "https://github.com/Harikrishna656",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/hari-krishna-636911284",
    href: "https://www.linkedin.com/in/hari-krishna-636911284",
  },
  {
    label: "Portfolio",
    value: "myinfo-tau.vercel.app",
    href: "https://myinfo-tau.vercel.app/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-2 tracking-wide uppercase">Contact</h2>
        <div className="w-12 h-1 bg-green-500 mb-10" />

        <div className="grid sm:grid-cols-2 gap-5 max-w-2xl">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-gray-950 border border-gray-800 rounded-lg px-5 py-4 hover:border-green-700 transition-colors group"
            >
              <span className="text-green-400 text-xs font-bold uppercase tracking-widest min-w-[60px]">
                {l.label}
              </span>
              <span className="text-gray-400 group-hover:text-white text-sm transition-colors truncate">
                {l.value}
              </span>
            </a>
          ))}
        </div>

        <p className="mt-10 text-gray-600 text-sm">
          Based in Tirunelveli, Tamil Nadu · Open to chip verification roles
        </p>
      </div>
    </section>
  );
}
