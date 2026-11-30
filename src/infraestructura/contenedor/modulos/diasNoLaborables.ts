import type { IDiaNoLaborableRepositorio } from "@/dominio/repositorios/IDiaNoLaborableRepositorio";
import type { IEstablecimientoRepositorio } from "@/dominio/repositorios/IEstablecimientoRepositorio";
import { ListarDiasNoLaborables } from "@/aplicacion/casos-de-uso/dias-no-laborables/ListarDiasNoLaborables";
import { CrearDiaNoLaborable } from "@/aplicacion/casos-de-uso/dias-no-laborables/CrearDiaNoLaborable";
import { EliminarDiaNoLaborable } from "@/aplicacion/casos-de-uso/dias-no-laborables/EliminarDiaNoLaborable";
import { ServicioDiasNoLaborables } from "@/aplicacion/servicios/ServicioDiasNoLaborables";

/** Arma el servicio de días no laborables con sus casos de uso. */
export function crearServicioDiasNoLaborables(deps: {
  diasNoLaborables: IDiaNoLaborableRepositorio;
  establecimientos: IEstablecimientoRepositorio;
}): ServicioDiasNoLaborables {
  return new ServicioDiasNoLaborables(
    new ListarDiasNoLaborables(deps.diasNoLaborables),
    new CrearDiaNoLaborable(deps.diasNoLaborables, deps.establecimientos),
    new EliminarDiaNoLaborable(deps.diasNoLaborables),
  );
}
