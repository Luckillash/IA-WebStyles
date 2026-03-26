export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-16"
      style={{
        background: "#e8e5f0",
        fontFamily: "'Inter', 'SF Pro Display', system-ui, sans-serif",
      }}
    >
      {/* ── TARJETA PRINCIPAL ── */}
      <div
        className="w-full max-w-md rounded-3xl p-10"
        style={{
          background: "#e8e5f0",
          boxShadow: "12px 12px 28px #c5c3d4, -12px -12px 28px #ffffff",
        }}
      >
        {/* Avatar / logo */}
        <div className="flex justify-center mb-10">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{
              background: "#e8e5f0",
              boxShadow: "8px 8px 18px #c5c3d4, -8px -8px 18px #ffffff",
            }}
          >
            <div
              className="w-10 h-10 rounded-xl"
              style={{
                background: "linear-gradient(135deg, #a78bfa, #6366f1)",
                boxShadow: "0 4px 14px rgba(99,102,241,0.45)",
              }}
            />
          </div>
        </div>

        {/* Título */}
        <div className="text-center mb-8">
          <h1
            className="text-2xl mb-2"
            style={{ color: "#3d3a52", fontWeight: 600, letterSpacing: "-0.03em" }}
          >
            Bienvenido
          </h1>
          <p style={{ color: "#9390a8", fontSize: "14px", lineHeight: "1.7", fontWeight: 400 }}>
            Edita{" "}
            <span
              className="px-1.5 py-0.5 rounded-md text-xs"
              style={{
                background: "#e8e5f0",
                boxShadow: "inset 3px 3px 7px #c5c3d4, inset -3px -3px 7px #ffffff",
                color: "#6366f1",
                fontFamily: "monospace",
              }}
            >
              page.tsx
            </span>{" "}
            para comenzar tu app.
          </p>
        </div>

        {/* Separador */}
        <div
          className="w-full h-px mb-8"
          style={{ boxShadow: "0 1px 0 #ffffff, 0 -1px 0 #c5c3d4", background: "transparent" }}
        />

        {/* Stats en cápsulas */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { value: "15", label: "Versión" },
            { value: "App", label: "Router" },
            { value: "TS", label: "Tipado" },
          ].map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-center py-4 rounded-2xl"
              style={{
                background: "#e8e5f0",
                boxShadow: "inset 5px 5px 12px #c5c3d4, inset -5px -5px 12px #ffffff",
              }}
            >
              <span style={{ color: "#3d3a52", fontWeight: 600, fontSize: "18px" }}>
                {s.value}
              </span>
              <span style={{ color: "#9390a8", fontSize: "11px", marginTop: "2px", letterSpacing: "0.06em" }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Toggle decorativo */}
        <div
          className="flex items-center justify-between px-5 py-4 rounded-2xl mb-8"
          style={{
            background: "#e8e5f0",
            boxShadow: "inset 4px 4px 10px #c5c3d4, inset -4px -4px 10px #ffffff",
          }}
        >
          <span style={{ color: "#9390a8", fontSize: "13px" }}>Modo oscuro</span>
          <div
            className="w-12 h-6 rounded-full relative cursor-pointer"
            style={{
              background: "#e8e5f0",
              boxShadow: "inset 3px 3px 7px #c5c3d4, inset -3px -3px 7px #ffffff",
            }}
          >
            <div
              className="absolute top-1 left-1 w-4 h-4 rounded-full"
              style={{
                background: "linear-gradient(135deg, #a78bfa, #6366f1)",
                boxShadow: "2px 2px 5px rgba(99,102,241,0.4)",
              }}
            />
          </div>
        </div>

        {/* Botón primario */}
        <a
          href="https://nextjs.org/docs"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full py-4 rounded-2xl mb-4 transition-all duration-200 active:scale-[0.98]"
          style={{
            background: "linear-gradient(135deg, #a78bfa, #6366f1)",
            boxShadow: "6px 6px 16px #c5c3d4, -2px -2px 10px #ffffff, 0 6px 20px rgba(99,102,241,0.35)",
            color: "#ffffff",
            fontWeight: 600,
            fontSize: "14px",
            letterSpacing: "0.02em",
            textDecoration: "none",
          }}
        >
          Documentación →
        </a>

        {/* Botón secundario */}
        <a
          href="https://vercel.com/new"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full py-4 rounded-2xl transition-all duration-200 active:scale-[0.98]"
          style={{
            background: "#e8e5f0",
            boxShadow: "6px 6px 16px #c5c3d4, -6px -6px 16px #ffffff",
            color: "#9390a8",
            fontWeight: 500,
            fontSize: "14px",
            textDecoration: "none",
          }}
        >
          Deploy en Vercel
        </a>
      </div>

      {/* ── TARJETAS FLOTANTES ── */}
      <div className="flex gap-4 mt-6 w-full max-w-md">
        {[
          { icon: "⚡", title: "Rápido", desc: "Optimizado para producción" },
          { icon: "🔒", title: "Seguro", desc: "TypeScript de extremo a extremo" },
          { icon: "📦", title: "Ligero", desc: "Sin dependencias innecesarias" },
        ].map((card) => (
          <div
            key={card.title}
            className="flex-1 rounded-2xl p-4"
            style={{
              background: "#e8e5f0",
              boxShadow: "8px 8px 20px #c5c3d4, -8px -8px 20px #ffffff",
            }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 text-base"
              style={{
                background: "#e8e5f0",
                boxShadow: "4px 4px 10px #c5c3d4, -4px -4px 10px #ffffff",
              }}
            >
              {card.icon}
            </div>
            <p style={{ color: "#3d3a52", fontSize: "12px", fontWeight: 600, marginBottom: "2px" }}>
              {card.title}
            </p>
            <p style={{ color: "#b0adc3", fontSize: "11px", lineHeight: 1.5 }}>{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <p className="mt-8 text-center" style={{ color: "#b0adc3", fontSize: "11px", letterSpacing: "0.1em" }}>
        NEXT.JS · {new Date().getFullYear()}
      </p>
    </div>
  );
}