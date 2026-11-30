import type { CrearDiaNoLaborable } from "@/aplicacion/casos-de-uso/dias-no-laborables/CrearDiaNoLaborable";
import type { ListarDiasNoLaborables } from "@/aplicacion/casos-de-uso/dias-no-laborables/ListarDiasNoLaborables";
import type { EliminarDiaNoLaborable } from "@/aplicacion/casos-de-uso/dias-no-laborables/EliminarDiaNoLaborable";
import type { DiaNoLaborable } from "@/dominio/entidades/DiaNoLaborable";
import type {
  CrearDiaNoLaborableDto,
  DiaNoLaborableSalidaDto,
} from "../dtos/diaNoLaborable.dto";

/** Servicio de aplicación de los feriados y días no laborables de la agenda. */
export class ServicioDiasNoLaborables {
  constructor(
    private readonly listarUC: ListarDiasNoLaborables,
    private readonly crearUC: CrearDiaNoLaborable,
    private readonly eliminarUC: EliminarDiaNoLaborable,
  ) {}

  async listar(): Promise<DiaNoLaborableSalidaDto[]> {
    return (await this.listarUC.ejecutar()).map(aSalida);
  }

  async crear(datos: CrearDiaNoLaborableDto): Promise<DiaNoLaborableSalidaDto> {
    return aSalida(await this.crearUC.ejecutar(datos));
  }

  async eliminar(id: string): Promise<void> {
    await this.eliminarUC.ejecutar(id);
  }
}

function aSalida(dia: DiaNoLaborable): DiaNoLaborableSalidaDto {
  return { ...dia.aPrimitivos(), rotulo: dia.rotulo };
}
