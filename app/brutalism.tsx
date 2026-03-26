export default function Home() {
  return (
    <div className="min-h-screen bg-[#F2EFE6] font-mono text-black">

      {/* ── HEADER ── */}
      <header className="border-b-4 border-black flex items-stretch">
        <div className="border-r-4 border-black px-6 py-4 flex items-center">
          <span className="text-xs font-bold tracking-[0.3em] uppercase">NEXT.JS</span>
        </div>
        <div className="flex-1 px-6 py-4 flex items-center">
          <span className="text-xs tracking-widest uppercase text-black/40">
            APP ROUTER · TYPESCRIPT · TAILWIND
          </span>
        </div>
        <div className="border-l-4 border-black px-6 py-4 flex items-center gap-4">
          <span className="h-3 w-3 rounded-full bg-black" />
          <span className="h-3 w-3 rounded-full border-2 border-black" />
          <span className="h-3 w-3 rounded-full bg-black" />
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="border-b-4 border-black grid grid-cols-1 md:grid-cols-[1fr_auto]">
        {/* Texto principal */}
        <div className="p-10 md:p-16 border-b-4 md:border-b-0 md:border-r-4 border-black">
          <p className="text-xs tracking-[0.4em] uppercase mb-6 text-black/50">
            — BIENVENIDO AL INICIO —
          </p>
          <h1 className="text-6xl md:text-8xl font-black leading-none tracking-tighter uppercase mb-0">
            EDITA<br />
            <span
              className="inline-block bg-black text-[#F2EFE6] px-2 leading-tight"
              style={{ WebkitTextStroke: "0px" }}
            >
              PAGE
            </span>
            <br />
            .TSX
          </h1>
          <div className="mt-10 flex flex-col sm:flex-row gap-0">
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="border-4 border-black bg-black text-[#F2EFE6] px-8 py-4 text-sm font-bold tracking-widest uppercase text-center transition-all hover:bg-[#F2EFE6] hover:text-black active:scale-95"
            >
              DOCUMENTACIÓN →
            </a>
            <a
              href="https://vercel.com/new"
              target="_blank"
              rel="noopener noreferrer"
              className="border-4 border-black border-l-0 px-8 py-4 text-sm font-bold tracking-widest uppercase text-center transition-all hover:bg-black hover:text-[#F2EFE6] active:scale-95"
            >
              DEPLOY
            </a>
          </div>
        </div>

        {/* Panel lateral — número grande */}
        <div className="flex flex-col divide-y-4 divide-black min-w-[180px]">
          {[
            { n: "01", label: "FRAMEWORK" },
            { n: "15", label: "VERSIÓN" },
            { n: "∞",  label: "POSIBILIDADES" },
          ].map((item) => (
            <div key={item.label} className="flex-1 px-8 py-6 flex flex-col justify-between">
              <span className="text-4xl font-black leading-none">{item.n}</span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-black/40 mt-2">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="border-b-4 border-black grid grid-cols-1 sm:grid-cols-3">
        {[
          {
            tag: "A",
            title: "APP ROUTER",
            body: "Layouts anidados, streaming y React Server Components desde el directorio /app.",
          },
          {
            tag: "B",
            title: "TAILWIND CSS",
            body: "Utility-first. Sin CSS. Sin BEM. Sin configuración extra. Solo clases.",
          },
          {
            tag: "C",
            title: "TYPESCRIPT",
            body: "Tipado estático de extremo a extremo. Sin sorpresas en runtime.",
          },
        ].map((f, i) => (
          <div
            key={f.tag}
            className={`p-8 ${i < 2 ? "sm:border-r-4 border-black" : ""} border-b-4 sm:border-b-0 border-black`}
          >
            <span className="inline-block border-4 border-black w-10 h-10 flex items-center justify-center font-black text-base mb-6">
              {f.tag}
            </span>
            <h2 className="text-sm font-black tracking-widest uppercase mb-3">{f.title}</h2>
            <p className="text-sm leading-relaxed text-black/60">{f.body}</p>
          </div>
        ))}
      </section>

      {/* ── MARQUEE + TERMINAL ── */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-b-4 border-black">
        {/* Marquee */}
        <div className="border-b-4 md:border-b-0 md:border-r-4 border-black overflow-hidden py-6 flex items-center">
          <div
            className="whitespace-nowrap text-5xl font-black tracking-tighter uppercase animate-[marquee_8s_linear_infinite]"
            style={{
              animation: "marquee 8s linear infinite",
            }}
          >
            NEXT.JS · REACT · NODE · VERCEL · TAILWIND · NEXT.JS · REACT · NODE · VERCEL ·&nbsp;
          </div>
        </div>

        {/* Terminal */}
        <div className="bg-black text-[#F2EFE6] p-8 font-mono text-sm">
          <p className="text-[#F2EFE6]/40 mb-4 text-xs tracking-widest">// TERMINAL</p>
          <p><span className="text-[#F2EFE6]/40">$</span> npx create-next-app@latest</p>
          <p className="text-[#F2EFE6]/40">✓ TypeScript? → Sí</p>
          <p className="text-[#F2EFE6]/40">✓ Tailwind CSS? → Sí</p>
          <p className="text-[#F2EFE6]/40">✓ App Router? → Sí</p>
          <p className="mt-4"><span className="text-[#F2EFE6]/40">$</span> npm run dev</p>
          <p className="text-[#F2EFE6]/40 animate-pulse mt-1">▊</p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-8 py-5 gap-4">
        <span className="text-[10px] tracking-[0.35em] uppercase text-black/30">
          © {new Date().getFullYear()} — HECHO CON NEXT.JS
        </span>
        <div className="flex gap-6 text-[10px] tracking-widest uppercase">
          <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
            Next.js
          </a>
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
            Vercel
          </a>
          <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
            Tailwind
          </a>
        </div>
      </footer>

      {/* ── Animación marquee ── */}
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}