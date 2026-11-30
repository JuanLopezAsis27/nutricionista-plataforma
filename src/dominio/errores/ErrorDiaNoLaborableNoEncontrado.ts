import { ErrorDominio, type CodigoErrorDominio } from "./ErrorDominio";

/** Se lanza cuando se quita un día no laborable que no existe. */
export class ErrorDiaNoLaborableNoEncontrado extends ErrorDominio {
  readonly codigo: CodigoErrorDominio = "NO_ENCONTRADO";

  constructor(id: string) {
    super(`No se encontró el día no laborable con id «${id}».`);
  }
}
