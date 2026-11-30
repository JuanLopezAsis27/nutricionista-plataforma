import { z } from "zod";
import {
  LARGO_MAXIMO_MOTIVO_NO_LABORABLE,
  TIPOS_DIA_NO_LABORABLE,
} from "@/dominio/entidades/DiaNoLaborable";

/** DTOs de los feriados y días no laborables. */

export const crearDiaNoLaborableDto = z.object({
  tipo: z.enum(TIPOS_DIA_NO_LABORABLE),
  desde: z.coerce.date(),
  /** Último día, inclusive. Sin valor, es un solo día. */
  hasta: z.coerce.date().nullable().optional(),
  motivo: z
    .string()
    .max(LARGO_MAXIMO_MOTIVO_NO_LABORABLE)
    .nullable()
    .optional(),
  /** Sin valor, cierran todos los consultorios. */
  establecimientoId: z.string().min(1).nullable().optional(),
});
export type CrearDiaNoLaborableDto = z.infer<typeof crearDiaNoLaborableDto>;

export const idDiaNoLaborableDto = z.object({ id: z.string().min(1) });
export type IdDiaNoLaborableDto = z.infer<typeof idDiaNoLaborableDto>;

export const diaNoLaborableSalidaDto = z.object({
  id: z.string(),
  tipo: z.enum(TIPOS_DIA_NO_LABORABLE),
  desde: z.date(),
  hasta: z.date(),
  motivo: z.string().nullable(),
  /** Etiqueta y motivo juntos: «Feriado (Navidad)». Lo arma la entidad. */
  rotulo: z.string(),
  establecimientoId: z.string().nullable(),
  creadoEn: z.date(),
});
export type DiaNoLaborableSalidaDto = z.infer<typeof diaNoLaborableSalidaDto>;
