import type { IDiaNoLaborableRepositorio } from "@/dominio/repositorios/IDiaNoLaborableRepositorio";
import { ErrorDiaNoLaborableNoEncontrado } from "@/dominio/errores/ErrorDiaNoLaborableNoEncontrado";

/** Caso de uso: quitar la marca; esas fechas vuelven a la agenda de siempre. */
export class EliminarDiaNoLaborable {
  constructor(private readonly dias: IDiaNoLaborableRepositorio) {}

  async ejecutar(id: string): Promise<void> {
    const existente = await this.dias.obtenerPorId(id);
    if (!existente) {
      throw new ErrorDiaNoLaborableNoEncontrado(id);
    }
    await this.dias.eliminar(id);
  }
}
