import { ErrorValidacion } from "../errores/ErrorValidacion";

/** Con qué se etiqueta el día. Los tres cierran la agenda igual. */
export const TIPOS_DIA_NO_LABORABLE = [
  "NO_LABORABLE",
  "FERIADO",
  "VACACIONES",
] as const;
export type TipoDiaNoLaborable = (typeof TIPOS_DIA_NO_LABORABLE)[number];

export const ETIQUETAS_DIA_NO_LABORABLE: Record<TipoDiaNoLaborable, string> = {
  NO_LABORABLE: "No laborable",
  FERIADO: "Feriado",
  VACACIONES: "Vacaciones",
};

/** Tope de un período: más largo es casi siempre un año mal tipeado. */
export const MAXIMO_DIAS_NO_LABORABLES = 366;
/** Largo máximo del motivo, compartido con el DTO y el formulario. */
export const LARGO_MAXIMO_MOTIVO_NO_LABORABLE = 120;

const MS_POR_DIA = 24 * 60 * 60 * 1000;

/** Datos para marcar uno o varios días corridos como no laborables. */
export interface DatosDiaNoLaborable {
  tipo: TipoDiaNoLaborable;
  desde: Date;
  /** Último día, inclusive. Sin valor, es un solo día. */
  hasta?: Date | null;
  motivo?: string | null;
  /** Sin valor, cierran todos los consultorios. */
  establecimientoId?: string | null;
}

/** Estado completo persistido. */
export interface PropiedadesDiaNoLaborable {
  id: string;
  tipo: TipoDiaNoLaborable;
  desde: Date;
  hasta: Date;
  motivo: string | null;
  establecimientoId: string | null;
  creadoEn: Date;
}

/**
 * Entidad de dominio DiaNoLaborable: un feriado, unas vacaciones o un día
 * suelto en que no se atiende AUNQUE la agenda de la sede diga que sí.
 *
 * La agenda (`Establecimiento.diasAtencion`) habla de días de la semana; esto
 * habla de fechas, y le gana. Es un período inclusivo y no un día por fila:
 * unas vacaciones de quince días son una sola cosa que se carga y se saca una
 * vez.
 *
 * El `tipo` es una ETIQUETA —qué se lee en el calendario—, no una regla: un
 * feriado, unas vacaciones y un día no laborable cierran lo mismo.
 *
 * Es inmutable: no se edita, se quita y se vuelve a cargar. Y no toca los
 * turnos ya dados en esas fechas: eso lo decide el profesional turno por
 * turno.
 *
 * Invariantes: período no invertido y de hasta un año; motivo de hasta 120
 * caracteres. Las fechas son DÍAS (medianoche UTC), como `Turno.fecha`.
 */
export class DiaNoLaborable {
  private constructor(private readonly props: PropiedadesDiaNoLaborable) {}

  static crear(
    datos: DatosDiaNoLaborable,
    id: string = crypto.randomUUID(),
    ahora: Date = new Date(),
  ): DiaNoLaborable {
    const desde = aDia(datos.desde);
    const hasta = aDia(datos.hasta ?? datos.desde);
    const dias = (hasta.getTime() - desde.getTime()) / MS_POR_DIA + 1;

    if (dias < 1) {
      throw new ErrorValidacion(
        "El último día no puede ser anterior al primero.",
      );
    }
    if (dias > MAXIMO_DIAS_NO_LABORABLES) {
      throw new ErrorValidacion(
        "Un período no laborable no puede superar el año. Revisá las fechas.",
      );
    }

    const motivo = datos.motivo?.trim() || null;
    if (motivo && motivo.length > LARGO_MAXIMO_MOTIVO_NO_LABORABLE) {
      throw new ErrorValidacion(
        `El motivo no puede superar los ${LARGO_MAXIMO_MOTIVO_NO_LABORABLE} caracteres.`,
      );
    }

    return new DiaNoLaborable({
      id,
      tipo: datos.tipo,
      desde,
      hasta,
      motivo,
      establecimientoId: datos.establecimientoId || null,
      creadoEn: ahora,
    });
  }

  static reconstruir(props: PropiedadesDiaNoLaborable): DiaNoLaborable {
    return new DiaNoLaborable(props);
  }

  get id(): string {
    return this.props.id;
  }
  get tipo(): TipoDiaNoLaborable {
    return this.props.tipo;
  }
  get desde(): Date {
    return this.props.desde;
  }
  get hasta(): Date {
    return this.props.hasta;
  }
  get motivo(): string | null {
    return this.props.motivo;
  }
  get establecimientoId(): string | null {
    return this.props.establecimientoId;
  }

  /** Cómo se lee: «Feriado (Navidad)», o la etiqueta sola sin motivo. */
  get rotulo(): string {
    const etiqueta = ETIQUETAS_DIA_NO_LABORABLE[this.props.tipo];
    return this.props.motivo ? `${etiqueta} (${this.props.motivo})` : etiqueta;
  }

  /** ¿Deja sin atención a esa sede en esa fecha? */
  cierra(establecimientoId: string, fecha: Date): boolean {
    const { establecimientoId: propio, desde, hasta } = this.props;
    if (propio !== null && propio !== establecimientoId) return false;
    const dia = aDia(fecha).getTime();
    return dia >= desde.getTime() && dia <= hasta.getTime();
  }

  /**
   * Mismo período y mismo alcance: cargarlo dos veces no agrega nada. La
   * etiqueta no cuenta: un mismo día no es feriado y además vacaciones.
   */
  coincideCon(otro: DiaNoLaborable): boolean {
    return (
      this.props.establecimientoId === otro.props.establecimientoId &&
      this.props.desde.getTime() === otro.props.desde.getTime() &&
      this.props.hasta.getTime() === otro.props.hasta.getTime()
    );
  }

  aPrimitivos(): PropiedadesDiaNoLaborable {
    return { ...this.props };
  }
}

/** El día, a medianoche UTC: es como llega un DATE de Postgres. */
function aDia(fecha: Date): Date {
  if (!(fecha instanceof Date) || Number.isNaN(fecha.getTime())) {
    throw new ErrorValidacion("La fecha del día no laborable no es válida.");
  }
  return new Date(
    Date.UTC(fecha.getUTCFullYear(), fecha.getUTCMonth(), fecha.getUTCDate()),
  );
}
