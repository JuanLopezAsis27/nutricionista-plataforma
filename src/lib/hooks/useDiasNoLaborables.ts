"use client";

import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useInvalidar } from "@/lib/hooks/useInvalidar";
import { avisarError } from "@/lib/errores";

/** Encapsula las llamadas tRPC de los feriados y días no laborables. */
export function useDiasNoLaborables() {
  const invalidar = useInvalidar();

  const conAviso = (mensaje: string) => ({
    onSuccess: () => {
      toast.success(mensaje);
      invalidar();
    },
    onError: (error: { message: string }) => avisarError(error),
  });

  return {
    listar: trpc.diasNoLaborables.listar.useQuery,
    crear: trpc.diasNoLaborables.crear.useMutation(
      conAviso("Quedó marcado en el calendario."),
    ),
    eliminar: trpc.diasNoLaborables.eliminar.useMutation(
      conAviso("Se quitó la marca del calendario."),
    ),
  };
}
