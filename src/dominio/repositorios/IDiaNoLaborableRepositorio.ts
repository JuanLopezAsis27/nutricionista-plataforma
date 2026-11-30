import type { DiaNoLaborable } from "../entidades/DiaNoLaborable";

/**
 * Contrato de persistencia de los feriados y días no laborables.
 * Tabla de inquilino: la extensión de Prisma aplica el aislamiento por nutri.
 */
export interface IDiaNoLaborableRepositorio {
  obtenerPorId(id: string): Promise<DiaNoLaborable | null>;
  /** Todos, del más viejo al más lejano. Son pocos: no se pagina. */
  listar(): Promise<DiaNoLaborable[]>;
  /**
   * Los que incluyen esa fecha, de CUALQUIER sede: cuál cierra la del turno
   * lo decide la entidad (`DiaNoLaborable.cierra`).
   */
  listarQueCubren(fecha: Date): Promise<DiaNoLaborable[]>;
  crear(dia: DiaNoLaborable): Promise<DiaNoLaborable>;
  eliminar(id: string): Promise<void>;
}
