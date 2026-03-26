"use client";

import { useState } from "react";

/* ── helpers ── */
function fmt(n: number) {
  return (
    "$" +
    n.toLocaleString("es-CL", { minimumFractionDigits: 0, maximumFractionDigits: 2 })
  );
}

/* ── types ── */
interface Results {
  units: number;
  totalPaid: number;
  pricePerUnit: number;
  projUnit: number;
  projTotal: number;
  profit: number;
  projUnitIVA: number;
  ivaPerUnit: number;
  projTotalIVA: number;
  ivaTotal: number;
  profitIVA: number;
}

/* ── sub-components ── */
function VLine({ short }: { short?: boolean }) {
  return (
    <div
      className={`w-px bg-[#d4d0c8] mx-auto ${short ? "h-8 mt-8" : "h-16 mb-16"}`}
    />
  );
}

function StepDot({
  n,
  label,
  state,
}: {
  n: number;
  label: string;
  state: "active" | "done" | "pending";
}) {
  const dotCls =
    state === "active"
      ? "border-[#1a1a1a] bg-[#1a1a1a] text-[#FAFAF8]"
      : state === "done"
      ? "border-[#d4d0c8] bg-[#d4d0c8] text-[#FAFAF8]"
      : "border-[#d4d0c8] text-[#aaa]";
  const labelCls = state === "active" ? "text-[#1a1a1a]" : "text-[#aaa]";

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`w-7 h-7 rounded-full border flex items-center justify-center text-[11px] font-sans transition-all duration-300 ${dotCls}`}
      >
        {n}
      </div>
      <span
        className={`text-[10px] tracking-[0.15em] uppercase font-sans whitespace-nowrap transition-colors duration-300 ${labelCls}`}
      >
        {label}
      </span>
    </div>
  );
}

function StepLine() {
  return <div className="w-14 h-px bg-[#d4d0c8] mb-4 mx-1" />;
}

function CardValue({
  label,
  value,
  variant = "default",
}: {
  label: string;
  value: string;
  variant?: "default" | "highlight" | "muted";
}) {
  const valueCls =
    variant === "highlight"
      ? "text-[#2a7a2a]"
      : variant === "muted"
      ? "text-[#888] italic"
      : "text-[#1a1a1a]";

  return (
    <div className="py-4 border-b border-[#e8e5de] last:border-b-0">
      <p className="text-[10px] tracking-[0.2em] uppercase text-[#aaa] font-sans mb-1">
        {label}
      </p>
      <p
        className={`text-2xl font-light tracking-tight font-serif ${valueCls}`}
        style={{ letterSpacing: "-0.01em" }}
      >
        {value}
      </p>
    </div>
  );
}

/* ── main page ── */
export default function Home() {
  const [step, setStep] = useState(1);
  const [units, setUnits] = useState("");
  const [totalPaid, setTotalPaid] = useState("");
  const [pct, setPct] = useState("");
  const [results, setResults] = useState<Results | null>(null);

  function dotState(n: number): "active" | "done" | "pending" {
    if (n < step) return "done";
    if (n === step) return "active";
    return "pending";
  }

  function goStep(n: number) {
    if (n > step) {
      if (step === 1 && (!units || parseFloat(units) <= 0)) return;
      if (step === 2 && (!totalPaid || parseFloat(totalPaid) <= 0)) return;
    }
    setStep(n);
  }

  function calculate() {
    const p = parseFloat(pct);
    if (!p || p < 0) return;
    const u = parseFloat(units);
    const tp = parseFloat(totalPaid);
    const mult = 1 + p / 100;

    const pricePerUnit = tp / u;
    const projUnit = pricePerUnit * mult;
    const projTotal = projUnit * u;
    const profit = projTotal - tp;
    const projUnitIVA = projUnit * 1.19;
    const ivaPerUnit = (projUnitIVA / 1.19) * 0.19;
    const projTotalIVA = projUnitIVA * u;
    const ivaTotal = ivaPerUnit * u;
    const profitIVA = projTotalIVA - ivaTotal - tp;

    setResults({
      units: u, totalPaid: tp, pricePerUnit,
      projUnit, projTotal, profit,
      projUnitIVA, ivaPerUnit, projTotalIVA, ivaTotal, profitIVA,
    });
  }

  function reset() {
    setResults(null);
    setStep(1);
    setUnits("");
    setTotalPaid("");
    setPct("");
  }

  return (
    <div
      className="min-h-screen bg-[#FAFAF8] text-[#1a1a1a] flex flex-col"
      style={{ fontFamily: "'Georgia', serif" }}
    >
      {/* ── HEADER ── */}
      <header className="flex items-center justify-between px-12 py-8">
        <span className="text-xs tracking-[0.25em] uppercase text-[#999] font-sans">
          Calculadora
        </span>
        <nav className="flex gap-8">
          {["Proyección", "IVA", "Utilidad"].map((item) => (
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

      {/* ── MAIN ── */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 py-16">

        {!results ? (
          /* ── FORM ── */
          <>
            <VLine />

            <p className="text-xs tracking-[0.4em] uppercase text-[#aaa] mb-6 font-sans">
              Calculadora de precios
            </p>

            <h1
              className="text-5xl md:text-6xl leading-[1.15] text-[#1a1a1a] mb-12 text-center"
              style={{ fontWeight: 300, letterSpacing: "-0.02em" }}
            >
              Proyecta tu <span className="italic text-[#888]">margen</span>
            </h1>

            {/* Step indicator */}
            <div className="flex items-center mb-10">
              <StepDot n={1} label="Unidades" state={dotState(1)} />
              <StepLine />
              <StepDot n={2} label="Precio pagado" state={dotState(2)} />
              <StepLine />
              <StepDot n={3} label="Ganancia" state={dotState(3)} />
            </div>

            {/* Form box */}
            <div
              className="w-full max-w-md border border-[#e8e5de] p-10"
              key={step}
              style={{ animation: "fadeUp 0.35s ease" }}
            >
              {step === 1 && (
                <>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#aaa] font-sans mb-2">
                    Paso 1 de 3
                  </p>
                  <h2
                    className="mb-8 font-light"
                    style={{ fontSize: "1.6rem", letterSpacing: "-0.01em" }}
                  >
                    ¿Cuántas <em className="text-[#888]">unidades</em>?
                  </h2>
                  <Field label="Cantidad de unidades" placeholder="100" value={units} onChange={setUnits} type="number" />
                  <BtnRow onNext={() => goStep(2)} />
                </>
              )}

              {step === 2 && (
                <>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#aaa] font-sans mb-2">
                    Paso 2 de 3
                  </p>
                  <h2
                    className="mb-8 font-light"
                    style={{ fontSize: "1.6rem", letterSpacing: "-0.01em" }}
                  >
                    ¿Cuánto <em className="text-[#888]">pagaste</em>?
                  </h2>
                  <Field label="Precio total pagado ($)" placeholder="50.000" value={totalPaid} onChange={setTotalPaid} type="number" />
                  <BtnRow onBack={() => goStep(1)} onNext={() => goStep(3)} />
                </>
              )}

              {step === 3 && (
                <>
                  <p className="text-[10px] tracking-[0.35em] uppercase text-[#aaa] font-sans mb-2">
                    Paso 3 de 3
                  </p>
                  <h2
                    className="mb-8 font-light"
                    style={{ fontSize: "1.6rem", letterSpacing: "-0.01em" }}
                  >
                    ¿Qué <em className="text-[#888]">ganancia</em> esperas?
                  </h2>
                  <Field label="Porcentaje de ganancia (%)" placeholder="30" value={pct} onChange={setPct} type="number" />
                  <p className="text-[11px] text-[#aaa] font-sans -mt-4 mb-6">
                    Ej: 30 para un 30% sobre el costo
                  </p>
                  <BtnRow onBack={() => goStep(2)} onNext={calculate} nextLabel="Calcular →" />
                </>
              )}
            </div>

            <VLine short />
          </>
        ) : (
          /* ── RESULTS ── */
          <div className="w-full max-w-5xl" style={{ animation: "fadeUp 0.45s ease" }}>
            <p className="text-xs tracking-[0.4em] uppercase text-[#aaa] mb-4 font-sans text-center">
              Resumen de proyección
            </p>
            <h2
              className="text-center mb-10 font-light"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", letterSpacing: "-0.02em" }}
            >
              Tus <em className="text-[#888]">números</em>
            </h2>

            {/* Grid 3 columnas */}
            <div className="border border-[#e8e5de] grid grid-cols-1 md:grid-cols-3">

              {/* A */}
              <ResultSection title="a — Información ingresada">
                <CardValue label="Total pagado" value={fmt(results.totalPaid)} />
                <CardValue label="Unidades" value={results.units.toLocaleString("es-CL")} />
                <CardValue label="Precio por unidad pagado" value={fmt(results.pricePerUnit)} />
              </ResultSection>

              {/* B */}
              <ResultSection title="b — Proyección sin IVA">
                <CardValue label="Precio por unidad proyectado" value={fmt(results.projUnit)} />
                <CardValue label="Total proyectado" value={fmt(results.projTotal)} />
                <CardValue label="Ganancia" value={fmt(results.profit)} variant="highlight" />
              </ResultSection>

              {/* C */}
              <ResultSection title="c — Proyección con IVA (19%)" last>
                <CardValue label="Precio por unidad c/IVA" value={fmt(results.projUnitIVA)} />
                <CardValue label="IVA por unidad" value={fmt(results.ivaPerUnit)} variant="muted" />
                <CardValue label="Total proyectado c/IVA" value={fmt(results.projTotalIVA)} />
                <CardValue label="IVA total" value={fmt(results.ivaTotal)} variant="muted" />
                <CardValue label="Ganancia neta" value={fmt(results.profitIVA)} variant="highlight" />
              </ResultSection>
            </div>

            {/* Recalcular */}
            <div className="flex justify-center mt-10">
              <button
                onClick={reset}
                className="text-[11px] tracking-[0.2em] uppercase font-sans text-[#888] border border-[#d4d0c8] px-8 py-3 hover:text-[#1a1a1a] hover:border-[#1a1a1a] transition-all duration-300"
              >
                ← Nueva proyección
              </button>
            </div>
            <VLine short />
          </div>
        )}
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#e8e5de] flex items-center justify-between px-12 py-6">
        <span className="text-[11px] tracking-[0.2em] uppercase text-[#ccc] font-sans">
          © {new Date().getFullYear()}
        </span>
        <span className="text-[11px] tracking-[0.2em] uppercase text-[#ccc] font-sans">
          Calculadora de precios
        </span>
      </footer>

      {/* ── keyframe ── */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

/* ── helpers components ── */
function Field({
  label, placeholder, value, onChange, type = "text",
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-2 mb-6">
      <label className="text-[10px] tracking-[0.25em] uppercase text-[#888] font-sans">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent border-0 border-b border-[#d4d0c8] pb-2 text-2xl font-light text-[#1a1a1a] outline-none focus:border-[#1a1a1a] transition-colors duration-300 placeholder-[#d4d0c8] w-full"
        style={{ fontFamily: "'Georgia', serif", fontWeight: 300 }}
      />
    </div>
  );
}

function BtnRow({
  onBack, onNext, nextLabel = "Siguiente →",
}: {
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
}) {
  return (
    <div className="flex items-center justify-between mt-8">
      {onBack ? (
        <button
          onClick={onBack}
          className="text-[11px] tracking-[0.15em] uppercase text-[#aaa] hover:text-[#1a1a1a] font-sans transition-colors duration-300"
        >
          ← Volver
        </button>
      ) : (
        <span />
      )}
      <button
        onClick={onNext}
        className="text-[11px] tracking-[0.2em] uppercase text-[#FAFAF8] bg-[#1a1a1a] px-8 py-3 font-sans hover:opacity-70 transition-opacity duration-300"
      >
        {nextLabel}
      </button>
    </div>
  );
}

function ResultSection({
  title, children, last = false,
}: {
  title: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div className={`p-8 ${!last ? "border-b md:border-b-0 md:border-r border-[#e8e5de]" : ""}`}>
      <p className="text-[10px] tracking-[0.3em] uppercase text-[#aaa] font-sans pb-4 mb-4 border-b border-[#e8e5de]">
        {title}
      </p>
      {children}
    </div>
  );
}