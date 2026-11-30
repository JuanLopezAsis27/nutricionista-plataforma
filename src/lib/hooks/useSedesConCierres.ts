"use client";

import { useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { conCierres } from "@/lib/diasNoLaborables";
import type { SedeConCierres } from "@/lib/sedes";

/**
 * Las sedes con sus feriados y días no laborables ya resueltos.
 *
 * Es por donde tiene que pasar toda pantalla que pregunte si una FECHA se
 * atiende (el calendario y los dos formularios de turno): la sede pelada sabe
 * de días de la semana y contestaría que el 25 de diciembre se atiende.
 *
 * `cargando` espera a las DOS consultas: el alta abre en el próximo día de
 * atención, y sin los feriados a mano abriría justo en uno.
 */
export function useSedesConCierres(opciones?: {
  incluirArchivados?: boolean;
}): {
  sedes: SedeConCierres[];
  cargando: boolean;
} {
  const consultaSedes = trpc.establecimientos.listar.useQuery(opciones);
  const consultaDias = trpc.diasNoLaborables.listar.useQuery();

  const sedes = useMemo(
    () =>
      (consultaSedes.data ?? []).map((sede) =>
        conCierres(sede, consultaDias.data ?? []),
      ),
    [consultaSedes.data, consultaDias.data],
  );

  return {
    sedes,
    cargando: consultaSedes.isLoading || consultaDias.isLoading,
  };
}
