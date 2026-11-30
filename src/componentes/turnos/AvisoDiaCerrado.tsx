import { CalendarOff } from "lucide-react";
import { diasDeAtencionEnTexto, type AgendaConCierres } from "@/lib/agenda";

/**
 * Por qué no se puede agendar el día elegido, en los dos formularios de turno.
 *
 * Distingue el feriado del día de la semana porque se resuelven en lugares
 * distintos: uno se quita desde el calendario, el otro se cambia en
 * Configuración.
 */
export function AvisoDiaCerrado({
  agenda,
  fechaISO,
}: {
  agenda: AgendaConCierres;
  fechaISO: string;
}) {
  const rotulo = agenda.diasNoLaborables.get(fechaISO);

  return (
    <p className="flex items-start gap-2 rounded-md border border-yellow-300/60 bg-yellow-50 p-3 text-sm text-yellow-800 dark:border-yellow-500/30 dark:bg-yellow-500/10 dark:text-yellow-200">
      <CalendarOff className="mt-0.5 h-4 w-4 shrink-0" />
      {rotulo ? (
        <span>
          Ese día está marcado como «{rotulo}». Se quita en Turnos → Días no
          laborables.
        </span>
      ) : (
        <span>
          Ese día el consultorio no atiende. Días de atención:{" "}
          {diasDeAtencionEnTexto(agenda)}. Se cambian en Configuración →
          Establecimientos.
        </span>
      )}
    </p>
  );
}
