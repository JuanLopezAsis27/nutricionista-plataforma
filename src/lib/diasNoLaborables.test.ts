import { describe, it, expect } from "vitest";
import type { DiaNoLaborableSalidaDto } from "@/aplicacion/dtos/diaNoLaborable.dto";
import type { EstablecimientoSalidaDto } from "@/aplicacion/dtos/establecimiento.dto";
import type { TurnoSalidaDto } from "@/aplicacion/dtos/turno.dto";
import {
  DiaNoLaborable,
  type DatosDiaNoLaborable,
} from "@/dominio/entidades/DiaNoLaborable";
import { conCierres, turnosDelPeriodo } from "./diasNoLaborables";

const SEDE = { id: "est-1", nombre: "Centro" } as EstablecimientoSalidaDto;

function dia(
  desde: string,
  hasta: string = desde,
  cambios: Partial<DatosDiaNoLaborable> = {},
): DiaNoLaborableSalidaDto {
  const entidad = DiaNoLaborable.crear({
    tipo: "NO_LABORABLE",
    desde: new Date(desde),
    hasta: new Date(hasta),
    ...cambios,
  });
  return { ...entidad.aPrimitivos(), rotulo: entidad.rotulo };
}

describe("conCierres", () => {
  it("abre el período en fechas, con los dos extremos y cruzando el mes", () => {
    const { diasNoLaborables } = conCierres(SEDE, [
      dia("2026-12-30", "2027-01-02", { tipo: "VACACIONES" }),
    ]);

    expect([...diasNoLaborables.keys()]).toEqual([
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
      "2027-01-02",
    ]);
    expect(diasNoLaborables.get("2027-01-01")).toBe("Vacaciones");
  });

  it("ignora los cierres de otra sede", () => {
    const { diasNoLaborables } = conCierres(SEDE, [
      dia("2026-12-25", "2026-12-25", { establecimientoId: "est-2" }),
    ]);

    expect(diasNoLaborables.size).toBe(0);
  });

  it("un feriado adentro de las vacaciones muestra las dos etiquetas", () => {
    const { diasNoLaborables } = conCierres(SEDE, [
      dia("2027-01-01", "2027-01-05", { tipo: "VACACIONES" }),
      dia("2027-01-01", "2027-01-01", {
        tipo: "FERIADO",
        motivo: "Año Nuevo",
      }),
    ]);

    expect(diasNoLaborables.get("2027-01-01")).toBe(
      "Vacaciones · Feriado (Año Nuevo)",
    );
    expect(diasNoLaborables.get("2027-01-02")).toBe("Vacaciones");
  });

  it("el «No laborable» a secas no le agrega nada a otra marca", () => {
    const rotulo = (...marcas: DiaNoLaborableSalidaDto[]) =>
      conCierres(SEDE, marcas).diasNoLaborables.get("2026-12-25");
    const feriado = dia("2026-12-25", "2026-12-25", { tipo: "FERIADO" });
    const aSecas = dia("2026-12-25", "2026-12-25", {
      establecimientoId: "est-1",
    });
    const congreso = dia("2026-12-25", "2026-12-26", { motivo: "Congreso" });

    expect(rotulo(feriado, aSecas)).toBe("Feriado");
    expect(rotulo(aSecas, feriado)).toBe("Feriado");
    expect(rotulo(aSecas)).toBe("No laborable");
    // Con motivo sí dice algo.
    expect(rotulo(feriado, congreso)).toBe("Feriado · No laborable (Congreso)");
  });

  it("la misma marca no se lee dos veces", () => {
    const verano = dia("2027-01-01", "2027-01-05", { tipo: "VACACIONES" });
    const soloAca = dia("2027-01-03", "2027-01-04", {
      tipo: "VACACIONES",
      establecimientoId: "est-1",
    });

    expect(
      conCierres(SEDE, [verano, soloAca]).diasNoLaborables.get("2027-01-03"),
    ).toBe("Vacaciones");
  });

  it("cierra exactamente las fechas que cierra el dominio", () => {
    // Es el espejo en pantalla de `DiaNoLaborable.cierra`: si una de las dos
    // cambia, el formulario ofrece días que el servidor rechaza.
    const datos = [
      dia("2026-12-24", "2026-12-26"),
      dia("2027-01-01", "2027-01-01", { establecimientoId: "est-1" }),
      dia("2027-01-03", "2027-01-04", { establecimientoId: "est-2" }),
    ];
    const entidades = datos.map((d) => DiaNoLaborable.crear(d));
    const { diasNoLaborables } = conCierres(SEDE, datos);

    for (let i = 0; i < 20; i += 1) {
      const fecha = new Date(Date.UTC(2026, 11, 20 + i));
      expect(diasNoLaborables.has(fecha.toISOString().slice(0, 10))).toBe(
        entidades.some((e) => e.cierra(SEDE.id, fecha)),
      );
    }
  });
});

describe("turnosDelPeriodo", () => {
  const turno = (
    fecha: string,
    cambios: Partial<TurnoSalidaDto> = {},
  ): TurnoSalidaDto =>
    ({
      fecha: new Date(fecha),
      estado: "PENDIENTE",
      establecimientoId: "est-1",
      ...cambios,
    }) as TurnoSalidaDto;

  const turnos = [
    turno("2026-12-24"),
    turno("2026-12-25"),
    turno("2026-12-25", { estado: "CONFIRMADO", establecimientoId: "est-2" }),
    turno("2026-12-25", { estado: "CANCELADO" }),
    turno("2026-12-25", { estado: "COMPLETADO" }),
    turno("2026-12-26"),
  ];

  it("cuenta solo lo que queda por atender adentro del período", () => {
    expect(
      turnosDelPeriodo(turnos, {
        desde: "2026-12-25",
        hasta: "2026-12-26",
        establecimientoId: null,
      }),
    ).toBe(3);
  });

  it("si el cierre es de una sede, solo cuenta los de esa", () => {
    expect(
      turnosDelPeriodo(turnos, {
        desde: "2026-12-25",
        hasta: "2026-12-25",
        establecimientoId: "est-2",
      }),
    ).toBe(1);
  });
});
