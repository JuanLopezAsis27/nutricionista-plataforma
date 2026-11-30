import type { DiaNoLaborableSalidaDto } from "@/aplicacion/dtos/diaNoLaborable.dto";
import type { EstablecimientoSalidaDto } from "@/aplicacion/dtos/establecimiento.dto";
import type { TurnoSalidaDto } from "@/aplicacion/dtos/turno.dto";
import type { SedeConCierres } from "@/lib/sedes";
import { sumarDias } from "@/lib/calendarioSemanal";
import { aFechaISO, formatearFecha, formatearFechaLarga } from "@/lib/formato";

/**
 * Período inclusivo (YYYY-MM-DD) y su alcance. Son textos y no `Date` porque
 * también sale de los inputs del formulario: a medio tipear, un año de cinco
 * dígitos es un `Date` inválido que rompe al formatearlo.
 */
interface PeriodoISO {
  desde: string;
  hasta: string;
  establecimientoId: string | null;
}

/** ¿El período alcanza a esa sede? Sin sede propia, alcanza a todas. */
function alcanzaA(
  periodo: { establecimientoId: string | null },
  establecimientoId: string,
): boolean {
  return (
    periodo.establecimientoId === null ||
    periodo.establecimientoId === establecimientoId
  );
}

/**
 * La sede con las fechas en que no atiende ("YYYY-MM-DD" → rótulo).
 *
 * Es el espejo en pantalla de `DiaNoLaborable.cierra`: apaga de antemano los
 * días que `verificarDentroDeLaAgenda` va a rechazar.
 */
export function conCierres(
  sede: EstablecimientoSalidaDto,
  dias: ReadonlyArray<DiaNoLaborableSalidaDto>,
): SedeConCierres {
  const porFecha = new Map<string, DiaNoLaborableSalidaDto[]>();
  for (const dia of dias) {
    if (!alcanzaA(dia, sede.id)) continue;
    const hasta = aFechaISO(dia.hasta);
    for (
      let iso = aFechaISO(dia.desde);
      iso <= hasta;
      iso = sumarDias(iso, 1)
    ) {
      porFecha.set(iso, [...(porFecha.get(iso) ?? []), dia]);
    }
  }
  return {
    ...sede,
    diasNoLaborables: new Map(
      [...porFecha].map(([iso, marcas]) => [iso, rotuloDeFecha(marcas)]),
    ),
  };
}

/**
 * Qué se lee en una fecha que marcan varios períodos: un feriado adentro de
 * las vacaciones lee los dos. El «No laborable» a secas no le agrega nada a
 * otra marca.
 */
function rotuloDeFecha(marcas: ReadonlyArray<DiaNoLaborableSalidaDto>): string {
  const conDato = marcas.filter(
    (marca) => marca.tipo !== "NO_LABORABLE" || marca.motivo !== null,
  );
  const aMostrar = conDato.length > 0 ? conDato : marcas;
  return [...new Set(aMostrar.map((marca) => marca.rotulo))].join(" · ");
}

/**
 * Turnos por atender que caen adentro del período. Marcar el día no los toca:
 * esto es para avisar que hay que reprogramarlos o cancelarlos a mano.
 */
export function turnosDelPeriodo(
  turnos: ReadonlyArray<TurnoSalidaDto>,
  periodo: PeriodoISO,
): number {
  return turnos.filter((turno) => {
    if (turno.estado !== "PENDIENTE" && turno.estado !== "CONFIRMADO") {
      return false;
    }
    const fecha = aFechaISO(turno.fecha);
    return (
      fecha >= periodo.desde &&
      fecha <= periodo.hasta &&
      alcanzaA(periodo, turno.establecimientoId)
    );
  }).length;
}

/** "viernes, 25 de diciembre de 2026", o "02/01/2027 al 15/01/2027" si son varios. */
export function periodoEnTexto(
  periodo: Pick<DiaNoLaborableSalidaDto, "desde" | "hasta">,
): string {
  return aFechaISO(periodo.desde) === aFechaISO(periodo.hasta)
    ? formatearFechaLarga(periodo.desde)
    : `${formatearFecha(periodo.desde)} al ${formatearFecha(periodo.hasta)}`;
}
