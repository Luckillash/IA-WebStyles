export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1a1a1a] flex flex-col" style={{ fontFamily: "'Georgia', serif" }}>

      {/* ── HEADER ── */}
      <header className="flex items-center justify-between px-12 py-8">
        <span className="text-xs tracking-[0.25em] uppercase text-[#999] font-sans">Next.js</span>
        <nav className="flex gap-8">
          {["Docs", "Learn", "Deploy"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs tracking-[0.15em] uppercase text-[#999] hover:text-[#1a1a1a] transition-colors duration-300 font-sans"
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      {/* ── HERO ── */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 text-center max-w-2xl mx-auto w-full py-24">

        {/* Línea decorativa */}
        <div className="w-px h-16 bg-[#d4d0c8] mb-16" />

        <p className="text-xs tracking-[0.4em] uppercase text-[#aaa] mb-8 font-sans">
          Punto de partida
        </p>

        <h1
          className="text-5xl md:text-6xl leading-[1.15] text-[#1a1a1a] mb-8"
          style={{ fontWeight: 300, letterSpacing: "-0.02em" }}
        >
          Empieza por editar{" "}
          <span className="italic text-[#888]">page.tsx</span>
        </h1>

        <p className="text-base leading-8 text-[#888] mb-16 max-w-md font-sans" style={{ fontWeight: 300 }}>
          Una aplicación moderna construida con Next.js 15, App Router y Tailwind CSS.
          Lista para escalar.
        </p>

        {/* Acciones */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-sm text-[#1a1a1a] font-sans tracking-wide hover:gap-5 transition-all duration-300"
            style={{ fontWeight: 400 }}
          >
            Documentación
            <span className="text-[#aaa] group-hover:text-[#1a1a1a] transition-colors duration-300">→</span>
          </a>
          <span className="hidden sm:block w-px h-4 bg-[#d4d0c8]" />
          <a
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-sm text-[#888] font-sans tracking-wide hover:text-[#1a1a1a] hover:gap-5 transition-all duration-300"
            style={{ fontWeight: 400 }}
          >
            Deploy en Vercel
            <span className="transition-colors duration-300">→</span>
          </a>
        </div>

        {/* Línea decorativa inferior */}
        <div className="w-px h-16 bg-[#d4d0c8] mt-16" />
      </main>

      {/* ── STATS ── */}
      <section className="border-t border-[#e8e5de] grid grid-cols-3">
        {[
          { value: "15",    label: "Versión actual" },
          { value: "App",   label: "Router mode" },
          { value: "TS",    label: "TypeScript" },
        ].map((s, i) => (
          <div
            key={s.label}
            className={`py-10 text-center ${i < 2 ? "border-r border-[#e8e5de]" : ""}`}
          >
            <p
              className="text-3xl text-[#1a1a1a] mb-2"
              style={{ fontWeight: 300, letterSpacing: "-0.02em" }}
            >
              {s.value}
            </p>
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#bbb] font-sans">
              {s.label}
            </p>
          </div>
        ))}
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#e8e5de] flex items-center justify-between px-12 py-6">
        <span className="text-[11px] tracking-[0.2em] uppercase text-[#ccc] font-sans">
          © {new Date().getFullYear()}
        </span>
        <span className="text-[11px] tracking-[0.2em] uppercase text-[#ccc] font-sans">
          Hecho con Next.js
        </span>
      </footer>
    </div>
  );
}