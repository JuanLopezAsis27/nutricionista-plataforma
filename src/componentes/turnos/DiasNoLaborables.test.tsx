// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { DiaNoLaborableSalidaDto } from "@/aplicacion/dtos/diaNoLaborable.dto";
import { DiasNoLaborables } from "./DiasNoLaborables";

const crear = { mutate: vi.fn(), isPending: false };
const eliminar = { mutate: vi.fn(), isPending: false };
let dias: DiaNoLaborableSalidaDto[] = [];

vi.mock("@/lib/hooks/useDiasNoLaborables", () => ({
  useDiasNoLaborables: () => ({
    listar: () => ({ data: dias, isLoading: false, isError: false }),
    crear,
    eliminar,
  }),
}));

vi.mock("@/lib/hooks/useTurnos", () => ({
  useTurnos: () => ({ listar: () => ({ data: [] }) }),
}));

// Lejos en el futuro: la lista separa lo próximo de lo que ya pasó.
const NAVIDAD = "2099-12-25";

function dia(
  cambios: Partial<DiaNoLaborableSalidaDto>,
): DiaNoLaborableSalidaDto {
  return {
    id: "dia-1",
    tipo: "NO_LABORABLE",
    desde: new Date(NAVIDAD),
    hasta: new Date(NAVIDAD),
    motivo: null,
    rotulo: "No laborable",
    establecimientoId: null,
    creadoEn: new Date(),
    ...cambios,
  };
}

async function elegirEtiqueta(nombre: string): Promise<void> {
  const usuario = userEvent.setup();
  await usuario.click(screen.getByRole("combobox", { name: "Etiqueta" }));
  await usuario.click(await screen.findByRole("option", { name: nombre }));
}

describe("DiasNoLaborables", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    dias = [];
  });

  it.each([
    ["Feriado", "FERIADO", "Marcar como feriado"],
    ["Vacaciones", "VACACIONES", "Marcar como vacaciones"],
  ])(
    "marca el día con la etiqueta elegida: %s",
    async (nombre, tipo, boton) => {
      render(<DiasNoLaborables fechaInicial={NAVIDAD} sedes={[]} />);

      await elegirEtiqueta(nombre);
      await userEvent.click(screen.getByRole("button", { name: boton }));

      expect(crear.mutate).toHaveBeenCalledWith(
        expect.objectContaining({ tipo, desde: new Date(NAVIDAD) }),
        expect.anything(),
      );
    },
  );

  it("sin elegir nada, lo marca como no laborable", async () => {
    render(<DiasNoLaborables fechaInicial={NAVIDAD} sedes={[]} />);

    await userEvent.click(
      screen.getByRole("button", { name: "Marcar como no laborable" }),
    );

    expect(crear.mutate).toHaveBeenCalledWith(
      expect.objectContaining({ tipo: "NO_LABORABLE" }),
      expect.anything(),
    );
  });

  it("la lista muestra la etiqueta de cada marca y la deja quitar", async () => {
    dias = [
      dia({ id: "a", tipo: "FERIADO", motivo: "Navidad" }),
      dia({ id: "b", tipo: "VACACIONES", hasta: new Date("2099-12-31") }),
    ];
    render(<DiasNoLaborables fechaInicial={null} sedes={[]} />);

    const [feriado, vacaciones] = screen.getAllByRole("listitem");
    expect(within(feriado!).getByText("Feriado")).toBeTruthy();
    expect(within(feriado!).getByText("Navidad")).toBeTruthy();
    expect(within(vacaciones!).getByText("Vacaciones")).toBeTruthy();

    await userEvent.click(
      within(vacaciones!).getByRole("button", { name: /^Quitar/ }),
    );
    expect(eliminar.mutate).toHaveBeenCalledWith({ id: "b" });
  });
});
