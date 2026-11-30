import type { IDiaNoLaborableRepositorio } from "@/dominio/repositorios/IDiaNoLaborableRepositorio";
import type { IEstablecimientoRepositorio } from "@/dominio/repositorios/IEstablecimientoRepositorio";
import {
  DiaNoLaborable,
  type DatosDiaNoLaborable,
} from "@/dominio/entidades/DiaNoLaborable";
import { ErrorDiaNoLaborableDuplicado } from "@/dominio/errores/ErrorDiaNoLaborableDuplicado";
import { ErrorEstablecimientoNoEncontrado } from "@/dominio/errores/ErrorEstablecimientoNoEncontrado";
import { ErrorValidacion } from "@/dominio/errores/ErrorValidacion";

/**
 * Caso de uso: marcar un día (o varios corridos) como no laborable.
 *
 * Los turnos que ya estaban dados en esas fechas NO se tocan: cancelarlos le
 * avisa al paciente y los saca del calendario sincronizado, y eso no puede
 * pasar como efecto secundario de marcar un feriado. La pantalla avisa cuántos
 * hay.
 */
export class CrearDiaNoLaborable {
  constructor(
    private readonly dias: IDiaNoLaborableRepositorio,
    private readonly establecimientos: IEstablecimientoRepositorio,
  ) {}

  async ejecutar(datos: DatosDiaNoLaborable): Promise<DiaNoLaborable> {
    const nuevo = DiaNoLaborable.crear(datos);

    if (nuevo.establecimientoId) {
      const sede = await this.establecimientos.obtenerPorId(
        nuevo.establecimientoId,
      );
      if (!sede) {
        throw new ErrorEstablecimientoNoEncontrado(nuevo.establecimientoId);
      }
      if (sede.estaArchivado) {
        throw new ErrorValidacion(
          `El establecimiento «${sede.nombre}» está archivado: ya no se atiende ahí.`,
        );
      }
    }

    const existentes = await this.dias.listarQueCubren(nuevo.desde);
    const igual = existentes.find((otro) => otro.coincideCon(nuevo));
    if (igual) {
      throw new ErrorDiaNoLaborableDuplicado(igual.rotulo);
    }

    return this.dias.crear(nuevo);
  }
}
