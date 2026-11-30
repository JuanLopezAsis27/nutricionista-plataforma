import type {
  PrismaClient,
  DiaNoLaborable as DiaNoLaborableFila,
} from "@prisma/client";
import type { IDiaNoLaborableRepositorio } from "@/dominio/repositorios/IDiaNoLaborableRepositorio";
import { DiaNoLaborable } from "@/dominio/entidades/DiaNoLaborable";
import { inquilinoActual } from "@/infraestructura/multitenancy/inquilino";
import { RepositorioPrismaBase } from "./base/RepositorioPrismaBase";
import { soloFecha } from "./base/fechas";

/**
 * Implementación con Prisma del repositorio de días no laborables.
 * El aislamiento por inquilino lo aplica la extensión de Prisma.
 */
export class PrismaRepositorioDiaNoLaborable
  extends RepositorioPrismaBase<DiaNoLaborableFila, DiaNoLaborable>
  implements IDiaNoLaborableRepositorio
{
  constructor(private readonly prisma: PrismaClient) {
    super(prisma.diaNoLaborable);
  }

  async crear(dia: DiaNoLaborable): Promise<DiaNoLaborable> {
    const d = dia.aPrimitivos();
    const fila = await this.prisma.diaNoLaborable.create({
      data: {
        nutricionistaId: inquilinoActual(),
        id: d.id,
        tipo: d.tipo,
        establecimientoId: d.establecimientoId,
        desde: soloFecha(d.desde),
        hasta: soloFecha(d.hasta),
        motivo: d.motivo,
        creadoEn: d.creadoEn,
      },
    });
    return mapearDiaNoLaborable(fila);
  }

  async listar(): Promise<DiaNoLaborable[]> {
    const filas = await this.prisma.diaNoLaborable.findMany({
      orderBy: [{ desde: "asc" }, { hasta: "asc" }],
    });
    return this.mapearTodas(filas);
  }

  async listarQueCubren(fecha: Date): Promise<DiaNoLaborable[]> {
    const dia = soloFecha(fecha);
    const filas = await this.prisma.diaNoLaborable.findMany({
      where: { desde: { lte: dia }, hasta: { gte: dia } },
      orderBy: [{ desde: "asc" }, { hasta: "asc" }],
    });
    return this.mapearTodas(filas);
  }

  protected override mapear(fila: DiaNoLaborableFila): DiaNoLaborable {
    return mapearDiaNoLaborable(fila);
  }
}

/** Mapea una fila de Prisma a la entidad de dominio DiaNoLaborable. */
export function mapearDiaNoLaborable(fila: DiaNoLaborableFila): DiaNoLaborable {
  return DiaNoLaborable.reconstruir({
    id: fila.id,
    tipo: fila.tipo,
    desde: fila.desde,
    hasta: fila.hasta,
    motivo: fila.motivo,
    establecimientoId: fila.establecimientoId,
    creadoEn: fila.creadoEn,
  });
}
