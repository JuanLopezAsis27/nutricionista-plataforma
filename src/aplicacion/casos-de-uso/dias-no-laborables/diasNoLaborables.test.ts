import { describe, it, expect, vi } from "vitest";
import { CrearDiaNoLaborable } from "./CrearDiaNoLaborable";
import { EliminarDiaNoLaborable } from "./EliminarDiaNoLaborable";
import { DiaNoLaborable } from "@/dominio/entidades/DiaNoLaborable";
import { ErrorDiaNoLaborableDuplicado } from "@/dominio/errores/ErrorDiaNoLaborableDuplicado";
import { ErrorDiaNoLaborableNoEncontrado } from "@/dominio/errores/ErrorDiaNoLaborableNoEncontrado";
import { ErrorEstablecimientoNoEncontrado } from "@/dominio/errores/ErrorEstablecimientoNoEncontrado";
import { ErrorValidacion } from "@/dominio/errores/ErrorValidacion";
import {
  establecimientoEjemplo,
  mockDiaNoLaborableRepositorio,
  mockEstablecimientoRepositorio,
} from "../_ayudas-test";

const NAVIDAD = new Date("2026-12-25");

describe("CrearDiaNoLaborable", () => {
  it("marca un feriado para todos los consultorios", async () => {
    const dias = mockDiaNoLaborableRepositorio();
    const establecimientos = mockEstablecimientoRepositorio();

    const creado = await new CrearDiaNoLaborable(
      dias,
      establecimientos,
    ).ejecutar({ tipo: "FERIADO", desde: NAVIDAD, motivo: "Navidad" });

    expect(creado.tipo).toBe("FERIADO");
    expect(creado.establecimientoId).toBeNull();
    expect(dias.crear).toHaveBeenCalledOnce();
    expect(establecimientos.obtenerPorId).not.toHaveBeenCalled();
  });

  it("marca un período para una sola sede", async () => {
    const dias = mockDiaNoLaborableRepositorio();

    const creado = await new CrearDiaNoLaborable(
      dias,
      mockEstablecimientoRepositorio(),
    ).ejecutar({
      tipo: "FERIADO",
      desde: NAVIDAD,
      hasta: new Date("2026-12-31"),
      establecimientoId: "est-1",
    });

    expect(creado.establecimientoId).toBe("est-1");
    expect(creado.hasta).toEqual(new Date("2026-12-31"));
  });

  it("rechaza una sede que no es del consultorio", async () => {
    const dias = mockDiaNoLaborableRepositorio();

    await expect(
      new CrearDiaNoLaborable(dias, mockEstablecimientoRepositorio()).ejecutar({
        tipo: "FERIADO",
        desde: NAVIDAD,
        establecimientoId: "ajena",
      }),
    ).rejects.toBeInstanceOf(ErrorEstablecimientoNoEncontrado);
    expect(dias.crear).not.toHaveBeenCalled();
  });

  it("rechaza una sede archivada", async () => {
    const dias = mockDiaNoLaborableRepositorio();
    const archivada = establecimientoEjemplo().archivar();

    await expect(
      new CrearDiaNoLaborable(
        dias,
        mockEstablecimientoRepositorio({
          obtenerPorId: vi.fn(async () => archivada),
        }),
      ).ejecutar({
        tipo: "FERIADO",
        desde: NAVIDAD,
        establecimientoId: "est-1",
      }),
    ).rejects.toBeInstanceOf(ErrorValidacion);
    expect(dias.crear).not.toHaveBeenCalled();
  });

  it("rechaza el mismo período cargado dos veces y dice cuál es", async () => {
    const dias = mockDiaNoLaborableRepositorio({
      listarQueCubren: vi.fn(async () => [
        DiaNoLaborable.crear({
          tipo: "FERIADO",
          desde: NAVIDAD,
          motivo: "Navidad",
        }),
      ]),
    });
    const intento = new CrearDiaNoLaborable(
      dias,
      mockEstablecimientoRepositorio(),
    ).ejecutar({ tipo: "FERIADO", desde: NAVIDAD });

    await expect(intento).rejects.toBeInstanceOf(ErrorDiaNoLaborableDuplicado);
    await expect(intento).rejects.toThrow(/Feriado \(Navidad\)/);
    expect(dias.crear).not.toHaveBeenCalled();
  });

  it("admite un feriado adentro de unas vacaciones", async () => {
    const dias = mockDiaNoLaborableRepositorio({
      listarQueCubren: vi.fn(async () => [
        DiaNoLaborable.crear({
          tipo: "FERIADO",
          desde: new Date("2026-12-20"),
          hasta: new Date("2026-12-31"),
          motivo: "Vacaciones",
        }),
      ]),
    });

    await new CrearDiaNoLaborable(
      dias,
      mockEstablecimientoRepositorio(),
    ).ejecutar({ tipo: "FERIADO", desde: NAVIDAD, motivo: "Navidad" });

    expect(dias.crear).toHaveBeenCalledOnce();
  });
});

describe("EliminarDiaNoLaborable", () => {
  it("quita la marca", async () => {
    const existente = DiaNoLaborable.crear(
      { tipo: "FERIADO", desde: NAVIDAD },
      "dia-1",
    );
    const dias = mockDiaNoLaborableRepositorio({
      obtenerPorId: vi.fn(async () => existente),
    });

    await new EliminarDiaNoLaborable(dias).ejecutar("dia-1");

    expect(dias.eliminar).toHaveBeenCalledWith("dia-1");
  });

  it("falla si no existe", async () => {
    const dias = mockDiaNoLaborableRepositorio();

    await expect(
      new EliminarDiaNoLaborable(dias).ejecutar("x"),
    ).rejects.toBeInstanceOf(ErrorDiaNoLaborableNoEncontrado);
    expect(dias.eliminar).not.toHaveBeenCalled();
  });
});
