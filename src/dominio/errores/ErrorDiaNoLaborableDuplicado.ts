import { ErrorDominio, type CodigoErrorDominio } from "./ErrorDominio";

/**
 * Se lanza al marcar como no laborable un período que ya está marcado igual
 * (mismas fechas y mismo alcance). Dos que se pisan sin ser iguales conviven:
 * un feriado puede caer adentro de las vacaciones.
 */
export class ErrorDiaNoLaborableDuplicado extends ErrorDominio {
  readonly codigo: CodigoErrorDominio = "CONFLICTO";

  constructor(rotuloExistente: string) {
    super(
      `Esas fechas ya están marcadas como «${rotuloExistente}». Para cambiarlo, quitá esa marca y volvé a cargarla.`,
    );
  }
}
