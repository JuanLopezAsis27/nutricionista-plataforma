import type { IDiaNoLaborableRepositorio } from "@/dominio/repositorios/IDiaNoLaborableRepositorio";
import type { DiaNoLaborable } from "@/dominio/entidades/DiaNoLaborable";

/** Caso de uso: los feriados y días no laborables del consultorio. */
export class ListarDiasNoLaborables {
  constructor(private readonly dias: IDiaNoLaborableRepositorio) {}

  ejecutar(): Promise<DiaNoLaborable[]> {
    return this.dias.listar();
  }
}
