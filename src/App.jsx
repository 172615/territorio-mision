import { useState, useEffect } from "react";

// ─── PALETA ────────────────────────────────────────────────────────────────
const C = {
  bosque: "#1a3a2a",
  cedro:  "#2d5a3d",
  hoja:   "#4a8a5d",
  menta:  "#e8f4ed",
  arena:  "#f7f3ee",
  tierra: "#8b6f4e",
  vino:   "#6b2d3e",
  cielo:  "#3a5a7a",
  blanco: "#ffffff",
  gris1:  "#f4f4f2",
  gris2:  "#e2e2de",
  gris3:  "#9e9e99",
  texto:  "#2a2a26",
};

// ─── UTILIDADES LS ─────────────────────────────────────────────────────────
const LSK = {
  tpm: "genesis_tpm_historial",
  cpm: "genesis_cpm_historial",
  tpmCurrent: "genesis_tpm_current",
  cpmCurrent: "genesis_cpm_current",
};

const lsGet = (key) => {
  try { return JSON.parse(localStorage.getItem(key)) || null; } catch { return null; }
};
const lsSet = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
};

// ─── DATOS ESTÁTICOS ───────────────────────────────────────────────────────
const TPM_AREAS = [
  {
    id: "interior",
    label: "Vida Interior",
    emoji: "🕯️",
    color: C.vino,
    bg: "#fdf2f5",
    desc: "Oración, silencio, fe, propósito espiritual.",
    pregunta: "¿Cómo se mueve mi vida interior esta semana?",
    preguntas_op: [
      "¿Con qué frecuencia evalúo cómo se mueven los límites de mi TPM?",
      "¿Cómo fortalezco mi vida interior para el cuidado de mi TPM?",
    ],
  },
  {
    id: "cuerpo",
    label: "Cuerpo",
    emoji: "🌿",
    color: C.cedro,
    bg: "#f0f7f2",
    desc: "Salud, energía, ritmos corporales, descanso.",
    pregunta: "¿Cómo está la vitalidad de mi cuerpo esta semana?",
    preguntas_op: [
      "¿Cómo sostengo y mejoro la vitalidad de mi cuerpo para cuidar y expandir mi TPM?",
    ],
  },
  {
    id: "relaciones",
    label: "Relaciones",
    emoji: "🤝",
    color: C.cielo,
    bg: "#f0f4f8",
    desc: "Familia, amistades, comunidad personal de misión.",
    pregunta: "¿Cómo están las relaciones clave en mi territorio esta semana?",
    preguntas_op: [
      "¿Con qué frecuencia evalúo cómo se mueven los límites de mi TPM?",
    ],
  },
  {
    id: "recursos",
    label: "Recursos",
    emoji: "⏳",
    color: C.tierra,
    bg: "#f8f4ef",
    desc: "Tiempo, economía, herramientas, capacidades.",
    pregunta: "¿Cómo administro mis recursos (tiempo, economía, capacidades) esta semana?",
    preguntas_op: [
      "¿Con qué frecuencia evalúo cómo se mueven los límites de mi TPM?",
    ],
  },
];

const CPM_CIRCULOS = [
  {
    id: "dignidad",
    nivel: 1,
    label: "Círculo de Dignidad",
    emoji: "🌍",
    color: "#9e9e99",
    bg: "#f4f4f2",
    desc: "Toda persona. Recibo y ofrezco dignidad sin condición.",
    tipo: "Encuentros ocasionales. Presencia respetuosa.",
  },
  {
    id: "hospitalidad",
    nivel: 2,
    label: "Círculo de Hospitalidad",
    emoji: "🚪",
    color: C.tierra,
    bg: "#f8f4ef",
    desc: "Personas a quienes acojo con apertura y que me abren su espacio.",
    tipo: "Interacción regular. Escucha activa.",
  },
  {
    id: "colaboracion",
    nivel: 3,
    label: "Círculo de Colaboración",
    emoji: "🛠️",
    color: C.cielo,
    bg: "#f0f4f8",
    desc: "Compañeros de misión. Compartimos proyecto o propósito.",
    tipo: "Reciprocidad activa. Esfuerzo compartido.",
  },
  {
    id: "pacto",
    nivel: 4,
    label: "Círculo de Pacto",
    emoji: "🤲",
    color: C.cedro,
    bg: "#f0f7f2",
    desc: "Relaciones de compromiso profundo y fidelidad mutua.",
    tipo: "Alta reciprocidad. Permanencia. Corresponsabilidad.",
  },
  {
    id: "comunion",
    nivel: 5,
    label: "Círculo de Comunión",
    emoji: "✨",
    color: C.vino,
    bg: "#fdf2f5",
    desc: "Núcleo íntimo. Fe compartida. Camino en común.",
    tipo: "Profundidad máxima. Transparencia mutua.",
  },
];

const CPM_PREGUNTAS = [
  "¿Con qué frecuencia evalúo cómo se mueven mis relaciones en los círculos?",
  "¿Cómo doy consistencia a las relaciones prioritarias?",
  "¿Cómo aclaro con los otros las expectativas de nuestra relación?",
];

// ─── COMPONENTES PEQUEÑOS ───────────────────────────────────────────────────
const Tag = ({ children, color = C.cedro }) => (
  <span
    style={{
      background: color + "22",
      color,
      border: `1px solid ${color}44`,
      borderRadius: 99,
      padding: "2px 10px",
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: 0.5,
    }}
  >
    {children}
  </span>
);

const Btn = ({ onClick, children, variant = "primary", small = false, disabled = false }) => {
  const styles = {
    primary: { background: C.cedro, color: C.blanco, border: "none" },
    secondary: { background: C.blanco, color: C.cedro, border: `1.5px solid ${C.cedro}` },
    ghost: { background: "transparent", color: C.gris3, border: `1px solid ${C.gris2}` },
    danger: { background: C.vino + "18", color: C.vino, border: `1px solid ${C.vino}44` },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...styles[variant],
        borderRadius: 8,
        padding: small ? "5px 12px" : "9px 18px",
        fontSize: small ? 12 : 14,
        fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "opacity .15s",
        fontFamily: "inherit",
      }}
    >
      {children}
    </button>
  );
};

const Card = ({ children, style = {} }) => (
  <div
    style={{
      background: C.blanco,
      borderRadius: 14,
      border: `1px solid ${C.gris2}`,
      padding: "20px 22px",
      ...style,
    }}
  >
    {children}
  </div>
);

const Slider = ({ value, onChange, color = C.cedro }) => (
  <div style={{ position: "relative", padding: "6px 0" }}>
    <input
      type="range"
      min={1}
      max={10}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      style={{
        width: "100%",
        accentColor: color,
        height: 6,
        cursor: "pointer",
      }}
    />
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        fontSize: 10,
        color: C.gris3,
        marginTop: 2,
      }}
    >
      <span>1 — Muy bajo</span>
      <span
        style={{
          fontSize: 16,
          fontWeight: 700,
          color,
          position: "absolute",
          left: `${((value - 1) / 9) * 90}%`,
          top: -2,
          transform: "translateX(-50%)",
          pointerEvents: "none",
        }}
      >
        {value}
      </span>
      <span>10 — Óptimo</span>
    </div>
  </div>
);

const ts = () => new Date().toISOString().slice(0, 10);
const fmtDate = (iso) => {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("es-MX", { day: "2-digit", month: "short", year: "numeric" });
};

// ─── PANTALLA INICIO ───────────────────────────────────────────────────────
const Inicio = ({ onNav }) => (
  <div style={{ maxWidth: 540, margin: "0 auto", padding: "32px 20px 60px" }}>
    {/* Header ecosistema */}
    <div
      style={{
        background: `linear-gradient(135deg, ${C.bosque}, ${C.cedro})`,
        borderRadius: 18,
        padding: "28px 26px",
        color: C.blanco,
        marginBottom: 32,
      }}
    >
      <p style={{ margin: 0, fontSize: 11, letterSpacing: 1.5, opacity: 0.75, fontWeight: 600, textTransform: "uppercase" }}>
        Proyecto Génesis · App 2 de 3
      </p>
      <h1 style={{ margin: "8px 0 4px", fontSize: 26, fontWeight: 700, lineHeight: 1.2 }}>
        Territorio y Comunidad Personal de Misión
      </h1>
      <p style={{ margin: 0, fontSize: 13, opacity: 0.85, lineHeight: 1.5 }}>
        Herramientas para el disponible que asume la misión en su territorio
      </p>
      <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,.2)", fontSize: 12, opacity: 0.7 }}>
        Rafael Ortega Reyes · rafaglobal@gmail.com
      </div>
    </div>

    {/* Módulos */}
    <h2 style={{ fontSize: 13, fontWeight: 700, color: C.gris3, letterSpacing: 1, textTransform: "uppercase", marginBottom: 14 }}>
      Módulos disponibles
    </h2>

    <div
      onClick={() => onNav("tpm")}
      style={{
        background: C.blanco,
        border: `2px solid ${C.cedro}`,
        borderRadius: 14,
        padding: "22px 22px",
        marginBottom: 14,
        cursor: "pointer",
        transition: "box-shadow .15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 4px 18px ${C.cedro}33`)}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontSize: 34 }}>🗺️</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 17, color: C.bosque }}>TPM — Territorio Personal de Misión</div>
          <div style={{ fontSize: 13, color: C.gris3, marginTop: 3, lineHeight: 1.5 }}>
            Cuatro áreas interdependientes: vida interior, cuerpo, relaciones y recursos. Historial fechado por área.
          </div>
        </div>
        <span style={{ marginLeft: "auto", fontSize: 20, color: C.cedro }}>›</span>
      </div>
    </div>

    <div
      onClick={() => onNav("cpm")}
      style={{
        background: C.blanco,
        border: `2px solid ${C.cielo}`,
        borderRadius: 14,
        padding: "22px 22px",
        marginBottom: 28,
        cursor: "pointer",
        transition: "box-shadow .15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 4px 18px ${C.cielo}33`)}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontSize: 34 }}>🫂</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 17, color: C.bosque }}>CPM — Comunidad Personal de Misión</div>
          <div style={{ fontSize: 13, color: C.gris3, marginTop: 3, lineHeight: 1.5 }}>
            Cinco círculos de hospitalidad. Mesosistemas y microsistemas. Memoria persistente.
          </div>
        </div>
        <span style={{ marginLeft: "auto", fontSize: 20, color: C.cielo }}>›</span>
      </div>
    </div>

    {/* Ecosistema */}
    <div style={{ background: C.gris1, borderRadius: 12, padding: "16px 18px" }}>
      <p style={{ margin: "0 0 10px", fontSize: 12, fontWeight: 700, color: C.gris3, letterSpacing: 1, textTransform: "uppercase" }}>
        Ecosistema Proyecto Génesis
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { num: 1, label: "Escalas de Vida Interior", url: "https://g-nesis-herramientas.vercel.app", done: true },
          { num: 2, label: "Territorio y Comunidad Personal de Misión", url: null, done: true, current: true },
          { num: 3, label: "Experiencias de Misión", url: null, done: false },
        ].map((a) => (
          <div key={a.num} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: 99,
                background: a.current ? C.cedro : a.done ? C.hoja : C.gris2,
                color: C.blanco,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {a.num}
            </span>
            <span style={{ fontSize: 13, color: a.done ? C.texto : C.gris3, fontWeight: a.current ? 700 : 400 }}>
              {a.label}
              {a.current && <span style={{ marginLeft: 6, fontSize: 10, color: C.cedro, fontWeight: 700 }}>(aquí)</span>}
            </span>
            {a.url && (
              <a href={a.url} target="_blank" rel="noreferrer" style={{ marginLeft: "auto", fontSize: 11, color: C.cedro, textDecoration: "underline" }}>
                abrir
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── MÓDULO TPM ────────────────────────────────────────────────────────────
const ModuloTPM = ({ onBack }) => {
  const defaultCurrent = () =>
    Object.fromEntries(TPM_AREAS.map((a) => [a.id, { valor: 5, nota: "", fecha: ts() }]));

  const [current, setCurrent] = useState(() => lsGet(LSK.tpmCurrent) || defaultCurrent());
  const [historial, setHistorial] = useState(() => lsGet(LSK.tpm) || []);
  const [areaActiva, setAreaActiva] = useState(TPM_AREAS[0].id);
  const [vista, setVista] = useState("eval"); // "eval" | "historial" | "preguntas"
  const [guardado, setGuardado] = useState(false);

  useEffect(() => { lsSet(LSK.tpmCurrent, current); }, [current]);

  const area = TPM_AREAS.find((a) => a.id === areaActiva);

  const updateArea = (field, val) => {
    setCurrent((prev) => ({
      ...prev,
      [areaActiva]: { ...prev[areaActiva], [field]: val, fecha: ts() },
    }));
    setGuardado(false);
  };

  const guardar = () => {
    const entry = { fecha: ts(), areas: JSON.parse(JSON.stringify(current)) };
    const nuevo = [entry, ...historial].slice(0, 52); // max 52 semanas
    setHistorial(nuevo);
    lsSet(LSK.tpm, nuevo);
    setGuardado(true);
  };

  const promedioTotal = () => {
    const vals = TPM_AREAS.map((a) => current[a.id]?.valor || 5);
    return (vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(1);
  };

  return (
    <div style={{ maxWidth: 540, margin: "0 auto", padding: "20px 16px 60px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: C.gris3, padding: 0 }}>←</button>
        <div>
          <div style={{ fontSize: 11, color: C.gris3, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>Proyecto Génesis · App 2</div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: C.bosque }}>🗺️ Territorio Personal de Misión</h2>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {[
          { id: "eval", label: "Evaluación" },
          { id: "preguntas", label: "Preguntas" },
          { id: "historial", label: "Historial" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setVista(t.id)}
            style={{
              flex: 1,
              padding: "8px 4px",
              borderRadius: 8,
              border: "none",
              background: vista === t.id ? C.cedro : C.gris1,
              color: vista === t.id ? C.blanco : C.gris3,
              fontWeight: 600,
              fontSize: 12,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ─ Vista Evaluación ─ */}
      {vista === "eval" && (
        <>
          {/* Resumen visual */}
          <Card style={{ marginBottom: 16, background: C.menta }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: C.bosque }}>Estado actual del TPM</span>
              <Tag color={C.cedro}>{ts()}</Tag>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {TPM_AREAS.map((a) => (
                <div
                  key={a.id}
                  onClick={() => setAreaActiva(a.id)}
                  style={{
                    background: areaActiva === a.id ? a.color + "22" : C.blanco,
                    border: `2px solid ${areaActiva === a.id ? a.color : C.gris2}`,
                    borderRadius: 10,
                    padding: "10px 12px",
                    cursor: "pointer",
                    transition: "border .15s",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 18 }}>{a.emoji}</span>
                    <span style={{ fontSize: 18, fontWeight: 700, color: a.color }}>{current[a.id]?.valor || 5}</span>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: C.bosque, marginTop: 4 }}>{a.label}</div>
                  {/* mini bar */}
                  <div style={{ height: 4, background: C.gris2, borderRadius: 99, marginTop: 6, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${((current[a.id]?.valor || 5) / 10) * 100}%`, background: a.color, borderRadius: 99 }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, textAlign: "center", fontSize: 13, color: C.bosque }}>
              Promedio total: <strong>{promedioTotal()}</strong> / 10
            </div>
          </Card>

          {/* Editor de área */}
          <Card style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 14, flexWrap: "wrap" }}>
              {TPM_AREAS.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setAreaActiva(a.id)}
                  style={{
                    padding: "6px 12px",
                    borderRadius: 99,
                    border: `1.5px solid ${areaActiva === a.id ? a.color : C.gris2}`,
                    background: areaActiva === a.id ? a.color + "18" : C.blanco,
                    color: areaActiva === a.id ? a.color : C.gris3,
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  {a.emoji} {a.label}
                </button>
              ))}
            </div>

            <div style={{ padding: "14px 16px", background: area.bg, borderRadius: 10, marginBottom: 14 }}>
              <div style={{ fontWeight: 700, color: area.color, fontSize: 15, marginBottom: 4 }}>
                {area.emoji} {area.label}
              </div>
              <div style={{ fontSize: 12, color: C.gris3 }}>{area.desc}</div>
            </div>

            <p style={{ margin: "0 0 10px", fontSize: 13, color: C.bosque, fontWeight: 600 }}>{area.pregunta}</p>
            <Slider
              value={current[areaActiva]?.valor || 5}
              onChange={(v) => updateArea("valor", v)}
              color={area.color}
            />

            <textarea
              placeholder="Notas para esta área (opcional)…"
              value={current[areaActiva]?.nota || ""}
              onChange={(e) => updateArea("nota", e.target.value)}
              style={{
                width: "100%",
                marginTop: 14,
                minHeight: 72,
                border: `1.5px solid ${C.gris2}`,
                borderRadius: 8,
                padding: "10px 12px",
                fontSize: 13,
                fontFamily: "inherit",
                color: C.texto,
                resize: "vertical",
                boxSizing: "border-box",
              }}
            />
          </Card>

          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            {guardado && <span style={{ fontSize: 12, color: C.hoja, alignSelf: "center" }}>✓ Guardado en historial</span>}
            <Btn onClick={guardar}>Guardar en historial</Btn>
          </div>
        </>
      )}

      {/* ─ Vista Preguntas ─ */}
      {vista === "preguntas" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <p style={{ margin: "0 0 6px", fontSize: 13, color: C.gris3 }}>
            Preguntas operativas para la revisión del TPM:
          </p>
          {[
            "¿Con qué frecuencia evalúo cómo se mueven los límites de mi TPM?",
            "¿Cómo fortalezco mi vida interior para el cuidado de mi TPM?",
            "¿Cómo sostengo y mejoro la vitalidad de mi cuerpo para cuidar y expandir mi TPM?",
          ].map((q, i) => (
            <Card key={i} style={{ borderLeft: `4px solid ${C.cedro}` }}>
              <p style={{ margin: 0, fontSize: 14, color: C.bosque, fontWeight: 600, lineHeight: 1.5 }}>
                {q}
              </p>
            </Card>
          ))}

          <div style={{ background: C.menta, borderRadius: 12, padding: "16px 18px", marginTop: 4 }}>
            <p style={{ margin: 0, fontSize: 13, color: C.cedro, fontWeight: 700 }}>
              Recuerda: el TPM no se asigna, se reconoce.
            </p>
            <p style={{ margin: "6px 0 0", fontSize: 12, color: C.bosque, lineHeight: 1.5 }}>
              La familia, el trabajo, el barrio y las relaciones cotidianas no son el obstáculo a la misión —son el campo de la misión. «Allí están llamados por Dios» (LG 31).
            </p>
          </div>
        </div>
      )}

      {/* ─ Vista Historial ─ */}
      {vista === "historial" && (
        <div>
          {historial.length === 0 ? (
            <div style={{ textAlign: "center", color: C.gris3, padding: "40px 0", fontSize: 14 }}>
              Aún no hay registros.<br />Guarda tu primera evaluación.
            </div>
          ) : (
            historial.map((entry, idx) => (
              <Card key={idx} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <Tag color={C.cedro}>{fmtDate(entry.fecha)}</Tag>
                  <span style={{ fontSize: 12, color: C.gris3 }}>
                    Prom:{" "}
                    {(
                      TPM_AREAS.map((a) => entry.areas[a.id]?.valor || 5).reduce((s, v) => s + v, 0) /
                      TPM_AREAS.length
                    ).toFixed(1)}
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {TPM_AREAS.map((a) => (
                    <div key={a.id}>
                      <div style={{ fontSize: 11, color: C.gris3, marginBottom: 3 }}>
                        {a.emoji} {a.label}
                      </div>
                      <div style={{ height: 6, background: C.gris2, borderRadius: 99, overflow: "hidden" }}>
                        <div
                          style={{
                            height: "100%",
                            width: `${((entry.areas[a.id]?.valor || 5) / 10) * 100}%`,
                            background: a.color,
                            borderRadius: 99,
                          }}
                        />
                      </div>
                      <div style={{ fontSize: 11, color: a.color, fontWeight: 700, marginTop: 2 }}>
                        {entry.areas[a.id]?.valor || 5}/10
                      </div>
                      {entry.areas[a.id]?.nota && (
                        <div style={{ fontSize: 11, color: C.gris3, marginTop: 2, fontStyle: "italic", lineHeight: 1.4 }}>
                          "{entry.areas[a.id].nota}"
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
};

// ─── MÓDULO CPM ────────────────────────────────────────────────────────────
const ModuloCPM = ({ onBack }) => {
  const defaultCurrent = () =>
    Object.fromEntries(
      CPM_CIRCULOS.map((c) => [c.id, { personas: "", nota: "", intensidad: 5, fecha: ts() }])
    );

  const [current, setCurrent] = useState(() => lsGet(LSK.cpmCurrent) || defaultCurrent());
  const [historial, setHistorial] = useState(() => lsGet(LSK.cpm) || []);
  const [circuloActivo, setCirculoActivo] = useState(CPM_CIRCULOS[0].id);
  const [vista, setVista] = useState("mapa"); // "mapa" | "editar" | "preguntas" | "historial"
  const [guardado, setGuardado] = useState(false);

  useEffect(() => { lsSet(LSK.cpmCurrent, current); }, [current]);

  const circ = CPM_CIRCULOS.find((c) => c.id === circuloActivo);

  const updateCirc = (field, val) => {
    setCurrent((prev) => ({
      ...prev,
      [circuloActivo]: { ...prev[circuloActivo], [field]: val, fecha: ts() },
    }));
    setGuardado(false);
  };

  const guardar = () => {
    const entry = { fecha: ts(), circulos: JSON.parse(JSON.stringify(current)) };
    const nuevo = [entry, ...historial].slice(0, 52);
    setHistorial(nuevo);
    lsSet(LSK.cpm, nuevo);
    setGuardado(true);
  };

  return (
    <div style={{ maxWidth: 540, margin: "0 auto", padding: "20px 16px 60px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: C.gris3, padding: 0 }}>←</button>
        <div>
          <div style={{ fontSize: 11, color: C.gris3, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>Proyecto Génesis · App 2</div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: C.bosque }}>🫂 Comunidad Personal de Misión</h2>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {[
          { id: "mapa", label: "Mapa CPM" },
          { id: "editar", label: "Editar" },
          { id: "preguntas", label: "Preguntas" },
          { id: "historial", label: "Historial" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setVista(t.id)}
            style={{
              flex: 1,
              padding: "8px 2px",
              borderRadius: 8,
              border: "none",
              background: vista === t.id ? C.cielo : C.gris1,
              color: vista === t.id ? C.blanco : C.gris3,
              fontWeight: 600,
              fontSize: 11,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ─ Vista Mapa ─ */}
      {vista === "mapa" && (
        <div>
          <p style={{ fontSize: 13, color: C.gris3, margin: "0 0 16px" }}>
            Los cinco círculos de hospitalidad. Toca cada uno para ver el detalle.
          </p>
          {/* Mapa visual concéntrico */}
          <div style={{ position: "relative", width: "100%", paddingBottom: "100%", marginBottom: 20 }}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {[...CPM_CIRCULOS].reverse().map((c, i) => {
                const size = 95 - i * 17;
                const intensidad = current[c.id]?.intensidad || 5;
                const alpha = Math.round((intensidad / 10) * 0.35 * 255).toString(16).padStart(2, "0");
                return (
                  <div
                    key={c.id}
                    onClick={() => { setCirculoActivo(c.id); setVista("editar"); }}
                    style={{
                      position: "absolute",
                      width: `${size}%`,
                      paddingBottom: `${size}%`,
                      borderRadius: "50%",
                      background: c.color + alpha,
                      border: `2px solid ${c.color}55`,
                      cursor: "pointer",
                      transition: "transform .15s",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  >
                    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 6 }}>
                      <span style={{ fontSize: Math.max(10, 22 - i * 3) }}>{c.emoji}</span>
                      <span style={{ fontSize: Math.max(8, 11 - i * 1.5), fontWeight: 700, color: c.color, textAlign: "center", lineHeight: 1.2, marginTop: 2 }}>
                        {c.label.replace("Círculo de ", "")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Lista rápida */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {CPM_CIRCULOS.map((c) => (
              <div
                key={c.id}
                onClick={() => { setCirculoActivo(c.id); setVista("editar"); }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 14px",
                  background: C.blanco,
                  border: `1.5px solid ${C.gris2}`,
                  borderRadius: 10,
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: 22 }}>{c.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: C.bosque }}>{c.label}</div>
                  <div style={{ fontSize: 11, color: C.gris3, marginTop: 2 }}>{c.tipo}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: c.color }}>{current[c.id]?.intensidad || 5}</div>
                  <div style={{ fontSize: 10, color: C.gris3 }}>/10</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─ Vista Editar ─ */}
      {vista === "editar" && (
        <>
          {/* Selector */}
          <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
            {CPM_CIRCULOS.map((c) => (
              <button
                key={c.id}
                onClick={() => setCirculoActivo(c.id)}
                style={{
                  padding: "5px 10px",
                  borderRadius: 99,
                  border: `1.5px solid ${circuloActivo === c.id ? c.color : C.gris2}`,
                  background: circuloActivo === c.id ? c.color + "18" : C.blanco,
                  color: circuloActivo === c.id ? c.color : C.gris3,
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                {c.emoji} Círculo {c.nivel}
              </button>
            ))}
          </div>

          <Card style={{ marginBottom: 14 }}>
            <div style={{ padding: "12px 14px", background: circ.bg, borderRadius: 8, marginBottom: 14 }}>
              <div style={{ fontWeight: 700, color: circ.color, fontSize: 15 }}>{circ.emoji} {circ.label}</div>
              <div style={{ fontSize: 12, color: C.gris3, marginTop: 4 }}>{circ.desc}</div>
              <div style={{ fontSize: 11, color: circ.color, marginTop: 6, fontWeight: 600 }}>{circ.tipo}</div>
            </div>

            <p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 600, color: C.bosque }}>
              Intensidad de las relaciones en este círculo
            </p>
            <Slider
              value={current[circuloActivo]?.intensidad || 5}
              onChange={(v) => updateCirc("intensidad", v)}
              color={circ.color}
            />

            <p style={{ margin: "14px 0 6px", fontSize: 13, fontWeight: 600, color: C.bosque }}>
              Personas en este círculo
            </p>
            <textarea
              placeholder="Nombres, grupos o roles (ej. familia inmediata, equipo del trabajo, grupo de fe…)"
              value={current[circuloActivo]?.personas || ""}
              onChange={(e) => updateCirc("personas", e.target.value)}
              style={{
                width: "100%",
                minHeight: 60,
                border: `1.5px solid ${C.gris2}`,
                borderRadius: 8,
                padding: "10px 12px",
                fontSize: 13,
                fontFamily: "inherit",
                color: C.texto,
                resize: "vertical",
                boxSizing: "border-box",
              }}
            />

            <p style={{ margin: "12px 0 6px", fontSize: 13, fontWeight: 600, color: C.bosque }}>
              Notas de movimiento en este círculo
            </p>
            <textarea
              placeholder="¿Qué está pasando en estas relaciones? ¿Se están profundizando, estancando, enfriando?"
              value={current[circuloActivo]?.nota || ""}
              onChange={(e) => updateCirc("nota", e.target.value)}
              style={{
                width: "100%",
                minHeight: 72,
                border: `1.5px solid ${C.gris2}`,
                borderRadius: 8,
                padding: "10px 12px",
                fontSize: 13,
                fontFamily: "inherit",
                color: C.texto,
                resize: "vertical",
                boxSizing: "border-box",
              }}
            />
          </Card>

          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            {guardado && <span style={{ fontSize: 12, color: C.hoja, alignSelf: "center" }}>✓ Guardado</span>}
            <Btn onClick={guardar}>Guardar en historial</Btn>
          </div>
        </>
      )}

      {/* ─ Vista Preguntas ─ */}
      {vista === "preguntas" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <p style={{ margin: "0 0 6px", fontSize: 13, color: C.gris3 }}>
            Preguntas operativas para la revisión de la CPM:
          </p>
          {CPM_PREGUNTAS.map((q, i) => (
            <Card key={i} style={{ borderLeft: `4px solid ${C.cielo}` }}>
              <p style={{ margin: 0, fontSize: 14, color: C.bosque, fontWeight: 600, lineHeight: 1.5 }}>{q}</p>
            </Card>
          ))}

          <div style={{ background: "#f0f4f8", borderRadius: 12, padding: "16px 18px", marginTop: 4 }}>
            <p style={{ margin: 0, fontSize: 13, color: C.cielo, fontWeight: 700 }}>
              Recuerda: la CPM no se recluta, se reconoce.
            </p>
            <p style={{ margin: "6px 0 0", fontSize: 12, color: C.bosque, lineHeight: 1.5 }}>
              Las personas que ya habitan tu historia —familia, colegas, vecinos, amigos— son tu Comunidad Personal de Misión antes de llamarse así. No hay dos vidas paralelas: la eclesial y la real (ChL 59).
            </p>
          </div>

          <div style={{ marginTop: 8 }}>
            <p style={{ margin: "0 0 10px", fontSize: 12, fontWeight: 700, color: C.gris3, letterSpacing: 1, textTransform: "uppercase" }}>
              Los cinco círculos de hospitalidad
            </p>
            {CPM_CIRCULOS.map((c) => (
              <div key={c.id} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{c.emoji}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: c.color }}>{c.label}</div>
                  <div style={{ fontSize: 12, color: C.gris3, lineHeight: 1.4 }}>{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─ Vista Historial ─ */}
      {vista === "historial" && (
        <div>
          {historial.length === 0 ? (
            <div style={{ textAlign: "center", color: C.gris3, padding: "40px 0", fontSize: 14 }}>
              Aún no hay registros.<br />Guarda tu primera evaluación de la CPM.
            </div>
          ) : (
            historial.map((entry, idx) => (
              <Card key={idx} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <Tag color={C.cielo}>{fmtDate(entry.fecha)}</Tag>
                </div>
                {CPM_CIRCULOS.map((c) => {
                  const d = entry.circulos[c.id] || {};
                  return (
                    <div key={c.id} style={{ marginBottom: 8 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 12, color: C.bosque, fontWeight: 600 }}>{c.emoji} {c.label}</span>
                        <span style={{ fontSize: 12, color: c.color, fontWeight: 700 }}>{d.intensidad || 5}/10</span>
                      </div>
                      <div style={{ height: 4, background: C.gris2, borderRadius: 99, marginTop: 4, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${((d.intensidad || 5) / 10) * 100}%`, background: c.color, borderRadius: 99 }} />
                      </div>
                      {d.personas && <div style={{ fontSize: 11, color: C.gris3, marginTop: 4 }}>👥 {d.personas}</div>}
                      {d.nota && <div style={{ fontSize: 11, color: C.gris3, marginTop: 2, fontStyle: "italic" }}>"{d.nota}"</div>}
                    </div>
                  );
                })}
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
};

// ─── APP PRINCIPAL ─────────────────────────────────────────────────────────
export default function App() {
  const [pantalla, setPantalla] = useState("inicio"); // "inicio" | "tpm" | "cpm"

  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.arena,
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: C.texto,
      }}
    >
      {pantalla === "inicio" && <Inicio onNav={setPantalla} />}
      {pantalla === "tpm" && <ModuloTPM onBack={() => setPantalla("inicio")} />}
      {pantalla === "cpm" && <ModuloCPM onBack={() => setPantalla("inicio")} />}
    </div>
  );
}
