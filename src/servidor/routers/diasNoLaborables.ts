import { crearRouter, nutricionistaProcedimiento } from "../trpc";
import {
  crearDiaNoLaborableDto,
  idDiaNoLaborableDto,
} from "@/aplicacion/dtos/diaNoLaborable.dto";

/**
 * Router de feriados y días no laborables (solo NUTRICIONISTA): fechas en que
 * no se atiende aunque la agenda de la sede diga que ese día de la semana sí.
 */
export const routerDiasNoLaborables = crearRouter({
  listar: nutricionistaProcedimiento.query(async ({ ctx }) => {
    return await ctx.servicios.diasNoLaborables.listar();
  }),

  crear: nutricionistaProcedimiento
    .input(crearDiaNoLaborableDto)
    .mutation(async ({ ctx, input }) => {
      return await ctx.servicios.diasNoLaborables.crear(input);
    }),

  eliminar: nutricionistaProcedimiento
    .input(idDiaNoLaborableDto)
    .mutation(async ({ ctx, input }) => {
      await ctx.servicios.diasNoLaborables.eliminar(input.id);
    }),
});
