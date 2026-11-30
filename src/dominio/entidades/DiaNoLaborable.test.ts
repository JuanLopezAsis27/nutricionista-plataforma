import { describe, it, expect } from "vitest";
import {
  DiaNoLaborable,
  TIPOS_DIA_NO_LABORABLE,
  type TipoDiaNoLaborable,
} from "./DiaNoLaborable";
import { ErrorValidacion } from "../errores/ErrorValidacion";

const NAVIDAD = new Date("2026-12-25");

describe("DiaNoLaborable", () => {
  it("sin último día es un solo día", () => {
    const dia = DiaNoLaborable.crear({
      tipo: "FERIADO",
      desde: NAVIDAD,
      motivo: " Navidad ",
    });

    expect(dia.desde).toEqual(NAVIDAD);
    expect(dia.hasta).toEqual(NAVIDAD);
    expect(dia.motivo).toBe("Navidad");
    expect(dia.establecimientoId).toBeNull();
  });

  it("un motivo en blanco queda sin motivo", () => {
    expect(
      DiaNoLaborable.crear({ tipo: "FERIADO", desde: NAVIDAD, motivo: "  " })
        .motivo,
    ).toBeNull();
  });

  it("se lee con su etiqueta, y con el motivo si lo tiene", () => {
    const rotulo = (tipo: TipoDiaNoLaborable, motivo?: string): string =>
      DiaNoLaborable.crear({ tipo, desde: NAVIDAD, motivo }).rotulo;

    expect(rotulo("FERIADO", "Navidad")).toBe("Feriado (Navidad)");
    expect(rotulo("VACACIONES")).toBe("Vacaciones");
    expect(rotulo("NO_LABORABLE")).toBe("No laborable");
  });

  it("guarda DÍAS: una hora en la fecha no corre el período", () => {
    const dia = DiaNoLaborable.crear({
      tipo: "FERIADO",
      desde: new Date("2026-12-25T15:30:00Z"),
    });

    expect(dia.desde).toEqual(NAVIDAD);
  });

  it("rechaza un período invertido", () => {
    expect(() =>
      DiaNoLaborable.crear({
        tipo: "FERIADO",
        desde: NAVIDAD,
        hasta: new Date("2026-12-24"),
      }),
    ).toThrow(ErrorValidacion);
  });

  it("rechaza un período de más de un año (un año mal tipeado)", () => {
    expect(() =>
      DiaNoLaborable.crear({
        tipo: "FERIADO",
        desde: NAVIDAD,
        hasta: new Date("2062-12-25"),
      }),
    ).toThrow(ErrorValidacion);
  });

  it("rechaza una fecha inválida y un motivo demasiado largo", () => {
    expect(() =>
      DiaNoLaborable.crear({
        tipo: "FERIADO",
        desde: new Date("no es una fecha"),
      }),
    ).toThrow(ErrorValidacion);
    expect(() =>
      DiaNoLaborable.crear({
        tipo: "FERIADO",
        desde: NAVIDAD,
        motivo: "x".repeat(121),
      }),
    ).toThrow(ErrorValidacion);
  });

  describe("cierra", () => {
    const vacaciones = DiaNoLaborable.crear({
      tipo: "FERIADO",
      desde: new Date("2027-01-04"),
      hasta: new Date("2027-01-15"),
    });

    it("incluye los dos extremos del período y nada más", () => {
      expect(vacaciones.cierra("est-1", new Date("2027-01-03"))).toBe(false);
      expect(vacaciones.cierra("est-1", new Date("2027-01-04"))).toBe(true);
      expect(vacaciones.cierra("est-1", new Date("2027-01-15"))).toBe(true);
      expect(vacaciones.cierra("est-1", new Date("2027-01-16"))).toBe(false);
    });

    it("sin establecimiento cierra todos; con uno, solo ese", () => {
      const soloUna = DiaNoLaborable.crear({
        tipo: "FERIADO",
        desde: NAVIDAD,
        establecimientoId: "est-1",
      });

      expect(vacaciones.cierra("est-2", new Date("2027-01-08"))).toBe(true);
      expect(soloUna.cierra("est-1", NAVIDAD)).toBe(true);
      expect(soloUna.cierra("est-2", NAVIDAD)).toBe(false);
    });
  });

  it("la etiqueta no cambia qué cierra ni hace distinto al mismo período", () => {
    const marcas = TIPOS_DIA_NO_LABORABLE.map((tipo) =>
      DiaNoLaborable.crear({ tipo, desde: NAVIDAD }),
    );

    for (const marca of marcas) {
      expect(marca.cierra("est-1", NAVIDAD)).toBe(true);
      expect(marca.coincideCon(marcas[0]!)).toBe(true);
    }
  });

  it("coincide con otro solo si el período Y el alcance son los mismos", () => {
    const base = DiaNoLaborable.crear({ tipo: "FERIADO", desde: NAVIDAD });

    expect(
      base.coincideCon(
        DiaNoLaborable.crear({ tipo: "FERIADO", desde: NAVIDAD }),
      ),
    ).toBe(true);
    expect(
      base.coincideCon(
        DiaNoLaborable.crear({
          tipo: "FERIADO",
          desde: NAVIDAD,
          establecimientoId: "est-1",
        }),
      ),
    ).toBe(false);
    expect(
      base.coincideCon(
        DiaNoLaborable.crear({
          tipo: "FERIADO",
          desde: NAVIDAD,
          hasta: new Date("2026-12-26"),
        }),
      ),
    ).toBe(false);
  });
});
