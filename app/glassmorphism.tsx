import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0d0d1a] flex items-center justify-center font-sans">
 
      {/* ── Orbes de fondo ── */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-violet-600/40 blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 -right-40 h-[400px] w-[400px] rounded-full bg-sky-500/30 blur-[100px] animate-pulse [animation-delay:1.5s]" />
        <div className="absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-fuchsia-500/25 blur-[110px] animate-pulse [animation-delay:3s]" />
      </div>
 
      {/* ── Cuadrícula sutil ── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
 
      {/* ── Tarjeta principal ── */}
      <main
        className="relative z-10 w-full max-w-xl mx-6 rounded-3xl border border-white/10 bg-white/5 p-10 shadow-2xl backdrop-blur-2xl"
        style={{ boxShadow: "0 8px 80px 0 rgba(120,80,255,0.25), inset 0 1px 0 rgba(255,255,255,0.12)" }}
      >
        {/* Badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1 text-xs font-semibold tracking-widest text-violet-300 uppercase mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-ping" />
          Next.js · Glassmorphism
        </span>
 
        {/* Título */}
        <h1 className="text-4xl font-bold leading-tight text-white mb-4">
          Bienvenido a tu{" "}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400 bg-clip-text text-transparent">
            nueva app
          </span>
        </h1>
 
        <p className="text-white/50 text-base leading-relaxed mb-10">
          Edita{" "}
          <code className="rounded-md bg-white/10 px-2 py-0.5 text-sm text-violet-300 font-mono">
            app/page.tsx
          </code>{" "}
          para comenzar. Este starter usa Next.js 15 con App Router y Tailwind CSS.
        </p>
 
        {/* Stats rápidas */}
        <div className="grid grid-cols-3 gap-3 mb-10">
          {[
            { label: "Framework", value: "Next 15" },
            { label: "Estilos", value: "Tailwind" },
            { label: "Modo", value: "App Router" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/8 bg-white/5 p-4 text-center backdrop-blur-sm"
            >
              <p className="text-lg font-bold text-white">{s.value}</p>
              <p className="text-xs text-white/40 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
 
        {/* Acciones */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-700/40 transition-all hover:scale-[1.03] hover:shadow-violet-600/60 active:scale-95"
          >
            Documentación →
          </a>
          <a
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white/80 backdrop-blur-sm transition-all hover:bg-white/10 hover:text-white active:scale-95"
          >
            Deploy en Vercel
          </a>
        </div>
      </main>
 
      {/* ── Tarjeta flotante decorativa ── */}
      <div
        className="pointer-events-none absolute bottom-10 right-10 hidden lg:flex flex-col gap-3 w-56 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
        style={{ boxShadow: "0 4px 40px rgba(120,80,255,0.15)" }}
      >
        <p className="text-xs font-semibold text-white/40 uppercase tracking-widest">Estado</p>
        {["Servidor activo", "Build optimizado", "Edge-ready"].map((item) => (
          <div key={item} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_6px_2px_rgba(52,211,153,0.6)]" />
            <span className="text-sm text-white/70">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}