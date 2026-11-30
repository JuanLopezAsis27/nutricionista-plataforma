"use client";

import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import type { DiaNoLaborableSalidaDto } from "@/aplicacion/dtos/diaNoLaborable.dto";
import {
  ETIQUETAS_DIA_NO_LABORABLE,
  LARGO_MAXIMO_MOTIVO_NO_LABORABLE,
  TIPOS_DIA_NO_LABORABLE,
  type TipoDiaNoLaborable,
} from "@/dominio/entidades/DiaNoLaborable";
import { useDiasNoLaborables } from "@/lib/hooks/useDiasNoLaborables";
import { useTurnos } from "@/lib/hooks/useTurnos";
import { periodoEnTexto, turnosDelPeriodo } from "@/lib/diasNoLaborables";
import { etiquetaSede, type SedeConCierres } from "@/lib/sedes";
import { aFechaISO, hoyArgentinaISO } from "@/lib/formato";
import { Badge } from "@/componentes/ui/badge";
import { Button } from "@/componentes/ui/button";
import { Input } from "@/componentes/ui/input";
import { Label } from "@/componentes/ui/label";
import { Skeleton } from "@/componentes/ui/skeleton";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/componentes/ui/select";

/** Valor del selector para «todos»: Radix no admite un item vacío. */
const TODOS = "TODOS";

/** Qué escribir en el motivo, según con qué se lo etiqueta. */
const EJEMPLO_MOTIVO: Record<TipoDiaNoLaborable, string> = {
  NO_LABORABLE: "Congreso, trámite, día personal…",
  FERIADO: "Navidad, Día de la Independencia…",
  VACACIONES: "Verano, invierno…",
};

/**
 * Marcar y quitar feriados y días no laborables, desde el calendario.
 *
 * Los turnos que ya estaban dados en esas fechas no se tocan —cancelarlos le
 * avisa al paciente—, así que la pantalla dice cuántos hay: antes de marcar y
 * en la lista, mientras sigan ahí.
 */
export function DiasNoLaborables({
  fechaInicial,
  sedes,
}: {
  /** Día (YYYY-MM-DD) cuyo encabezado se clickeó, o null si fue el botón. */
  fechaInicial: string | null;
  sedes: ReadonlyArray<SedeConCierres>;
}) {
  const { listar, crear, eliminar } = useDiasNoLaborables();
  const { listar: listarTurnos } = useTurnos();
  const consulta = listar();
  // Sin los filtros de la pantalla: un turno de otra sede o de otro estado
  // también queda adentro del período que se está marcando.
  const turnos = listarTurnos({}).data ?? [];

  const [desde, setDesde] = useState(fechaInicial ?? "");
  const [hasta, setHasta] = useState("");
  const [tipo, setTipo] = useState<TipoDiaNoLaborable>("NO_LABORABLE");
  const [motivo, setMotivo] = useState("");
  const [alcance, setAlcance] = useState(TODOS);

  const hoyISO = hoyArgentinaISO();
  const dias = useMemo(() => consulta.data ?? [], [consulta.data]);
  const proximos = dias.filter((d) => aFechaISO(d.hasta) >= hoyISO);
  const anteriores = dias.filter((d) => aFechaISO(d.hasta) < hoyISO).reverse();

  const establecimientoId = alcance === TODOS ? null : alcance;
  const invertido = hasta !== "" && hasta < desde;
  const turnosAfectados =
    desde && !invertido
      ? turnosDelPeriodo(turnos, {
          desde,
          hasta: hasta || desde,
          establecimientoId,
        })
      : 0;

  function marcar() {
    crear.mutate(
      {
        tipo,
        desde: new Date(desde),
        hasta: hasta ? new Date(hasta) : null,
        motivo: motivo.trim() || null,
        establecimientoId,
      },
      {
        onSuccess: () => {
          setDesde("");
          setHasta("");
          setMotivo("");
        },
      },
    );
  }

  const fila = (dia: DiaNoLaborableSalidaDto) => (
    <FilaDiaNoLaborable
      key={dia.id}
      dia={dia}
      sedes={sedes}
      turnosAgendados={turnosDelPeriodo(turnos, {
        desde: aFechaISO(dia.desde),
        hasta: aFechaISO(dia.hasta),
        establecimientoId: dia.establecimientoId,
      })}
      resaltado={
        fechaInicial != null &&
        aFechaISO(dia.desde) <= fechaInicial &&
        fechaInicial <= aFechaISO(dia.hasta)
      }
      onQuitar={() => eliminar.mutate({ id: dia.id })}
      quitando={eliminar.isPending}
    />
  );

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="nolab-desde">Día</Label>
          <Input
            id="nolab-desde"
            type="date"
            max="9999-12-31"
            value={desde}
            onChange={(e) => setDesde(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="nolab-hasta">Hasta (si son varios)</Label>
          <Input
            id="nolab-hasta"
            type="date"
            min={desde || undefined}
            max="9999-12-31"
            value={hasta}
            onChange={(e) => setHasta(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="nolab-tipo">Etiqueta</Label>
          <Select
            value={tipo}
            onValueChange={(valor) => setTipo(valor as TipoDiaNoLaborable)}
          >
            <SelectTrigger id="nolab-tipo">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TIPOS_DIA_NO_LABORABLE.map((opcion) => (
                <SelectItem key={opcion} value={opcion}>
                  {ETIQUETAS_DIA_NO_LABORABLE[opcion]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="nolab-motivo">Motivo (opcional)</Label>
          <Input
            id="nolab-motivo"
            placeholder={EJEMPLO_MOTIVO[tipo]}
            maxLength={LARGO_MAXIMO_MOTIVO_NO_LABORABLE}
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
          />
        </div>
        {/* Con una sola sede no hay nada que elegir. */}
        {sedes.length > 1 && (
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="nolab-sede">Dónde no se atiende</Label>
            <Select value={alcance} onValueChange={setAlcance}>
              <SelectTrigger id="nolab-sede">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={TODOS}>Todos los consultorios</SelectItem>
                {sedes.map((sede) => (
                  <SelectItem key={sede.id} value={sede.id}>
                    {etiquetaSede(sede)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {invertido && (
          <p className="text-sm text-destructive sm:col-span-2">
            El último día no puede ser anterior al primero.
          </p>
        )}
        {turnosAfectados > 0 && (
          <p className="text-sm text-yellow-800 dark:text-yellow-200 sm:col-span-2">
            En esas fechas ya hay {turnosEnTexto(turnosAfectados)}. Marcarlas no
            cancela turnos ni avisa a los pacientes: eso se hace desde la
            agenda.
          </p>
        )}

        <div className="flex justify-end sm:col-span-2">
          <Button
            onClick={marcar}
            disabled={!desde || invertido || crear.isPending}
          >
            {crear.isPending
              ? "Guardando…"
              : `Marcar como ${ETIQUETAS_DIA_NO_LABORABLE[tipo].toLowerCase()}`}
          </Button>
        </div>
      </div>

      <div className="space-y-2 border-t pt-4">
        {consulta.isLoading ? (
          <Skeleton className="h-20 w-full" />
        ) : consulta.isError ? (
          <p className="text-sm text-destructive">
            No se pudieron cargar los días no laborables.
          </p>
        ) : (
          <>
            {proximos.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No hay próximos días no laborables marcados.
              </p>
            )}
            <ul className="max-h-64 space-y-2 overflow-y-auto">
              {proximos.map(fila)}
            </ul>
            {anteriores.length > 0 && (
              <details
                // Si se abrió desde un día que ya pasó, su marca está acá.
                open={fechaInicial != null && fechaInicial < hoyISO}
              >
                <summary className="cursor-pointer text-sm text-muted-foreground">
                  Anteriores ({anteriores.length})
                </summary>
                <ul className="mt-2 max-h-48 space-y-2 overflow-y-auto">
                  {anteriores.map(fila)}
                </ul>
              </details>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function FilaDiaNoLaborable({
  dia,
  sedes,
  turnosAgendados,
  resaltado,
  onQuitar,
  quitando,
}: {
  dia: DiaNoLaborableSalidaDto;
  sedes: ReadonlyArray<SedeConCierres>;
  turnosAgendados: number;
  resaltado: boolean;
  onQuitar: () => void;
  quitando: boolean;
}) {
  // Con una sola sede vigente, «todos los consultorios» no dice nada.
  const alcance =
    dia.establecimientoId !== null
      ? (sedes.find((s) => s.id === dia.establecimientoId)?.nombre ??
        "Consultorio archivado")
      : sedes.length > 1
        ? "Todos los consultorios"
        : null;

  return (
    <li
      className={`flex items-start justify-between gap-3 rounded-md border p-2.5 ${
        resaltado ? "border-primary" : ""
      }`}
    >
      <div className="min-w-0 space-y-0.5">
        <p className="text-sm font-medium">{periodoEnTexto(dia)}</p>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          <Badge variant="secondary">
            {ETIQUETAS_DIA_NO_LABORABLE[dia.tipo]}
          </Badge>
          <span className="min-w-0 break-words">
            {[dia.motivo, alcance].filter(Boolean).join(" · ")}
          </span>
        </div>
        {turnosAgendados > 0 && (
          <p className="text-xs text-yellow-800 dark:text-yellow-200">
            Tiene {turnosEnTexto(turnosAgendados)} para reprogramar o cancelar.
          </p>
        )}
      </div>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Quitar ${periodoEnTexto(dia)}`}
        title="Quitar: vuelve a ser un día común"
        onClick={onQuitar}
        disabled={quitando}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </li>
  );
}

function turnosEnTexto(cantidad: number): string {
  return cantidad === 1 ? "1 turno agendado" : `${cantidad} turnos agendados`;
}
