import { Seccion } from "@/components/stats-ui";
import { nombreEquipo } from "@/lib/stats";
import copas from "../../data/public/copas-2026.json";

// Cuadros de Copa 2026, cargados a mano desde la planilla de la Liga.
// En las series, "ida" y "vuelta" van en el orden [local, visitante] de la llave.

const TARJETA = "rounded-xl border border-line bg-surface p-4";
const SUBTITULO = "mb-3 mt-6 text-sm uppercase tracking-wider text-dim";

function Fila({ equipo, valores, destacado }: { equipo: string; valores: (number | null)[]; destacado?: boolean }) {
  return (
    <div className={destacado ? "flex justify-between gap-3 font-semibold text-accent" : "flex justify-between gap-3"}>
      <span>{nombreEquipo(equipo)}</span>
      <span className="num flex gap-4">{valores.map((v, i) => <span key={i} className="w-4 text-center">{v ?? "–"}</span>)}</span>
    </div>
  );
}

function Llaves({ series }: { series: typeof copas.oro.cuartos }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {series.map((s) => (
        <div key={s.local} className={TARJETA}>
          <div className="mb-1 flex justify-end gap-4 text-xs uppercase text-dim"><span className="w-4 text-center">I</span><span className="w-4 text-center">V</span></div>
          <Fila equipo={s.local} valores={[s.ida[0], s.vuelta[0]]} destacado={s.pasa === s.local} />
          <Fila equipo={s.visitante} valores={[s.ida[1], s.vuelta[1]]} destacado={s.pasa === s.visitante} />
          {"nota" in s && <div className="mt-2 text-xs text-dim">{s.nota}</div>}
        </div>
      ))}
    </div>
  );
}

function Final({ f }: { f: typeof copas.oro.final }) {
  return (
    <div className={TARJETA + " sm:max-w-sm"}>
      <div className="mb-1 text-xs uppercase text-dim">{f.fecha}</div>
      <Fila equipo={f.local} valores={[f.marcador[0]]} destacado={f.marcador[0] > f.marcador[1]} />
      <Fila equipo={f.visitante} valores={[f.marcador[1]]} destacado={f.marcador[1] > f.marcador[0]} />
    </div>
  );
}

export function Copas2026() {
  const { oro, plata } = copas;
  return (
    <>
      <Seccion kicker="2026" titulo="Copa Oro">
        <h3 className={SUBTITULO}>Cuartos de final</h3>
        <Llaves series={oro.cuartos} />
        <h3 className={SUBTITULO}>Semifinal</h3>
        <Llaves series={oro.semifinales as typeof oro.cuartos} />
        <p className="mt-3 text-sm text-dim">{oro.pasoDirecto}</p>
        <h3 className={SUBTITULO}>Final</h3>
        <Final f={oro.final} />
      </Seccion>
      <Seccion kicker="2026" titulo="Copa Plata">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {plata.fechas.map((f) => (
            <div key={f.nro} className={TARJETA}>
              <div className="mb-2 text-xs uppercase text-dim">Fecha {f.nro} · {f.fecha}</div>
              {f.partidos.map(([local, gl, gv, visitante]) => (
                <div key={String(local)} className="flex justify-between gap-2 text-sm">
                  <span>{nombreEquipo(String(local))} – {nombreEquipo(String(visitante))}</span>
                  <span className="num">{gl === null ? "s/d" : gl + "-" + gv}</span>
                </div>
              ))}
              <div className="mt-2 text-xs text-dim">Libre: {nombreEquipo(f.libre)}</div>
            </div>
          ))}
        </div>
        <h3 className={SUBTITULO}>Tabla</h3>
        <div className={TARJETA + " sm:max-w-md"}>
          <div className="mb-1 flex justify-end gap-4 text-xs uppercase text-dim">{["Pts", "Dif", "GF"].map((c) => <span key={c} className="w-6 text-center">{c}</span>)}</div>
          {plata.tabla.map(([equipo, ...v]) => (
            <div key={String(equipo)} className="flex justify-between gap-3">
              <span>{nombreEquipo(String(equipo))}</span>
              <span className="num flex gap-4">{v.map((x, i) => <span key={i} className="w-6 text-center">{x}</span>)}</span>
            </div>
          ))}
        </div>
        <h3 className={SUBTITULO}>Final</h3>
        <Final f={plata.final} />
      </Seccion>
    </>
  );
}
