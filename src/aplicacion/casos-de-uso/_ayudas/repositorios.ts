import { vi } from "vitest";
import type { IPlanificacionDeportivaRepositorio } from "@/dominio/repositorios/IPlanificacionDeportivaRepositorio";
import type {
  IAsignacionPlanificacionRepositorio,
  AsignacionPlanificacion,
} from "@/dominio/repositorios/IAsignacionPlanificacionRepositorio";
import type { PlanificacionDeportiva } from "@/dominio/entidades/PlanificacionDeportiva";
import type { ICategoriaAlimentoRepositorio } from "@/dominio/repositorios/ICategoriaAlimentoRepositorio";
import type { CategoriaAlimento } from "@/dominio/entidades/CategoriaAlimento";
import type { IPacienteRepositorio } from "@/dominio/repositorios/IPacienteRepositorio";
import type { ITurnoRepositorio } from "@/dominio/repositorios/ITurnoRepositorio";
import type { IUsuarioRepositorio } from "@/dominio/repositorios/IUsuarioRepositorio";
import type { ICuentaPacienteRepositorio } from "@/dominio/repositorios/ICuentaPacienteRepositorio";
import type { ITokenRecuperacionRepositorio } from "@/dominio/repositorios/ITokenRecuperacionRepositorio";
import type { ITokenRefrescoRepositorio } from "@/dominio/repositorios/ITokenRefrescoRepositorio";
import type { INotificacionRepositorio } from "@/dominio/repositorios/INotificacionRepositorio";
import type { IArchivoRepositorio } from "@/dominio/repositorios/IArchivoRepositorio";
import type { IHistoriaClinicaRepositorio } from "@/dominio/repositorios/IHistoriaClinicaRepositorio";
import type { ICampoHistoriaClinicaRepositorio } from "@/dominio/repositorios/ICampoHistoriaClinicaRepositorio";
import type { IEvolucionRepositorio } from "@/dominio/repositorios/IEvolucionRepositorio";
import type { ICampoEvolucionRepositorio } from "@/dominio/repositorios/ICampoEvolucionRepositorio";
import type { IConversacionIARepositorio } from "@/dominio/repositorios/IConversacionIARepositorio";
import type { IAntropometriaRepositorio } from "@/dominio/repositorios/IAntropometriaRepositorio";
import type { IObjetivoComposicionRepositorio } from "@/dominio/repositorios/IObjetivoComposicionRepositorio";
import type { IPlantillaAntropometricaRepositorio } from "@/dominio/repositorios/IPlantillaAntropometricaRepositorio";
import type { ILaboratorioRepositorio } from "@/dominio/repositorios/ILaboratorioRepositorio";
import type { IRegistroDiarioRepositorio } from "@/dominio/repositorios/IRegistroDiarioRepositorio";
import type { IRecetaRepositorio } from "@/dominio/repositorios/IRecetaRepositorio";
import type { IMetricaDispositivoRepositorio } from "@/dominio/repositorios/IMetricaDispositivoRepositorio";
import type { IAsignacionPlanRepositorio } from "@/dominio/repositorios/IAsignacionPlanRepositorio";
import type { IPlanRepositorio } from "@/dominio/repositorios/IPlanRepositorio";
import type { IPlanSemanalRepositorio } from "@/dominio/repositorios/IPlanSemanalRepositorio";
import type { IAsignacionPlanSemanalRepositorio } from "@/dominio/repositorios/IAsignacionPlanSemanalRepositorio";
import type { IGrupoPlanRepositorio } from "@/dominio/repositorios/IGrupoPlanRepositorio";
import type { IGrupoRecetaRepositorio } from "@/dominio/repositorios/IGrupoRecetaRepositorio";
import type { IGrupoMaterialRepositorio } from "@/dominio/repositorios/IGrupoMaterialRepositorio";
import type { IGrabacionConsultaRepositorio } from "@/dominio/repositorios/IGrabacionConsultaRepositorio";
import type { IObjetivoRepositorio } from "@/dominio/repositorios/IObjetivoRepositorio";
import type { IPerfilDeportivoRepositorio } from "@/dominio/repositorios/IPerfilDeportivoRepositorio";
import type { ICompetenciaRepositorio } from "@/dominio/repositorios/ICompetenciaRepositorio";
import type { IMaterialRepositorio } from "@/dominio/repositorios/IMaterialRepositorio";
import type { ISuplementoRepositorio } from "@/dominio/repositorios/ISuplementoRepositorio";
import type { IAlertaSeguimientoRepositorio } from "@/dominio/repositorios/IAlertaSeguimientoRepositorio";
import type { IPlantillaEmailRepositorio } from "@/dominio/repositorios/IPlantillaEmailRepositorio";
import type { IEmailEnviadoRepositorio } from "@/dominio/repositorios/IEmailEnviadoRepositorio";
import type { IEstadisticasRepositorio } from "@/dominio/repositorios/IEstadisticasRepositorio";
import type { IMensajeriaRepositorio } from "@/dominio/repositorios/IMensajeriaRepositorio";
import type { IHistorialIARepositorio } from "@/dominio/repositorios/IHistorialIARepositorio";
import type { IConfiguracionRepositorio } from "@/dominio/repositorios/IConfiguracionRepositorio";
import type { IEstablecimientoRepositorio } from "@/dominio/repositorios/IEstablecimientoRepositorio";
import { Establecimiento } from "@/dominio/entidades/Establecimiento";
import type { IDiaNoLaborableRepositorio } from "@/dominio/repositorios/IDiaNoLaborableRepositorio";
import type { DiaNoLaborable } from "@/dominio/entidades/DiaNoLaborable";
import type { IPlantillaWhatsappRepositorio } from "@/dominio/repositorios/IPlantillaWhatsappRepositorio";
import type { IPlantillaEmailRecordatorioRepositorio } from "@/dominio/repositorios/IPlantillaEmailRecordatorioRepositorio";
import type { IConfiguracionRecordatoriosRepositorio } from "@/dominio/repositorios/IConfiguracionRecordatoriosRepositorio";
import type { INutricionistaRepositorio } from "@/dominio/repositorios/INutricionistaRepositorio";
import type { IRecordatorioWhatsappRepositorio } from "@/dominio/repositorios/IRecordatorioWhatsappRepositorio";
import type { IMensajeWhatsappRepositorio } from "@/dominio/repositorios/IMensajeWhatsappRepositorio";
import { MensajeWhatsapp } from "@/dominio/entidades/MensajeWhatsapp";
import { PlantillaAntropometrica } from "@/dominio/entidades/PlantillaAntropometrica";
import { RecordatorioWhatsapp } from "@/dominio/entidades/RecordatorioWhatsapp";
import type { IAxiomaRepositorio } from "@/dominio/repositorios/IAxiomaRepositorio";
import type { IAlimentoPropioRepositorio } from "@/dominio/repositorios/IAlimentoPropioRepositorio";
import type { AlimentoPropio } from "@/dominio/entidades/AlimentoPropio";
import type { IRetroalimentacionInsightRepositorio } from "@/dominio/repositorios/IRetroalimentacionInsightRepositorio";
import type { ICuentaConectadaRepositorio } from "@/dominio/repositorios/ICuentaConectadaRepositorio";
import { Paciente } from "@/dominio/entidades/Paciente";
import { ObjetivoComposicion } from "@/dominio/entidades/ObjetivoComposicion";
import { Turno } from "@/dominio/entidades/Turno";
import { Usuario } from "@/dominio/entidades/Usuario";
import { TokenRecuperacion } from "@/dominio/entidades/TokenRecuperacion";
import { TokenRefresco } from "@/dominio/entidades/TokenRefresco";
import { Notificacion } from "@/dominio/entidades/Notificacion";
import { Archivo } from "@/dominio/entidades/Archivo";
import { HistoriaClinica } from "@/dominio/entidades/HistoriaClinica";
import type { CampoHistoriaClinica } from "@/dominio/entidades/CampoHistoriaClinica";
import type { Evolucion } from "@/dominio/entidades/Evolucion";
import type { CampoEvolucion } from "@/dominio/entidades/CampoEvolucion";
import { Antropometria } from "@/dominio/entidades/Antropometria";
import { Laboratorio } from "@/dominio/entidades/Laboratorio";
import { RegistroDiario } from "@/dominio/entidades/RegistroDiario";
import { Receta } from "@/dominio/entidades/Receta";
import { PlanNutricional } from "@/dominio/entidades/PlanNutricional";
import type { PlanSemanal } from "@/dominio/entidades/PlanSemanal";
import { Objetivo } from "@/dominio/entidades/Objetivo";
import { PerfilDeportivo } from "@/dominio/entidades/PerfilDeportivo";
import type { Deporte } from "@/dominio/entidades/Deporte";
import type { IDeporteRepositorio } from "@/dominio/repositorios/IDeporteRepositorio";
import { Competencia } from "@/dominio/entidades/Competencia";
import { MaterialBiblioteca } from "@/dominio/entidades/MaterialBiblioteca";
import { Suplemento } from "@/dominio/entidades/Suplemento";
import { AlertaSeguimiento } from "@/dominio/entidades/AlertaSeguimiento";
import { PlantillaEmail } from "@/dominio/entidades/PlantillaEmail";
import { Conversacion } from "@/dominio/entidades/Conversacion";
import { Mensaje } from "@/dominio/entidades/Mensaje";
import { ConfiguracionConsultorio } from "@/dominio/entidades/ConfiguracionConsultorio";
import { GrupoPlan } from "@/dominio/entidades/GrupoPlan";
import { GrupoReceta } from "@/dominio/entidades/GrupoReceta";
import { GrupoMaterial } from "@/dominio/entidades/GrupoMaterial";
import type { GrabacionConsulta } from "@/dominio/entidades/GrabacionConsulta";
import type { ResumenConsulta } from "@/dominio/entidades/ResumenConsulta";
import { ConfiguracionRecordatorios } from "@/dominio/entidades/ConfiguracionRecordatorios";
import { PlantillaWhatsapp } from "@/dominio/entidades/PlantillaWhatsapp";
import type { PlantillaEmailRecordatorio } from "@/dominio/entidades/PlantillaEmailRecordatorio";
import { AxiomaNutricional } from "@/dominio/entidades/AxiomaNutricional";
import { CuentaConectada } from "@/dominio/entidades/CuentaConectada";

/**
 * Ayudas para los tests de casos de uso.
 *
 * Provee constructores de repositorios mock que implementan las interfaces
 * del dominio (nunca dependen de Prisma) y fábricas de entidades de ejemplo.
 * No es un archivo de test (no contiene `describe`).
 */

import {
  plantillaWhatsappEjemplo,
  plantillaEmailRecordatorioEjemplo,
} from "./entidades";

/**
 * Mocks de los repositorios del dominio.
 *
 * Cada uno devuelve una implementación completa de su puerto con `vi.fn()` en
 * todos los métodos, y acepta un parcial para sobrescribir solo lo que el test
 * necesita. Ese parcial es lo que mantiene los tests legibles: se ve de un
 * vistazo qué respuesta del repositorio está montando el escenario.
 */

export function mockPacienteRepositorio(
  parcial: Partial<IPacienteRepositorio> = {},
): IPacienteRepositorio {
  return {
    crear: vi.fn(async (p: Paciente) => p),
    actualizar: vi.fn(async (p: Paciente) => p),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    obtenerPorIds: vi.fn(async () => []),
    listarPorTelefonoE164: vi.fn(async () => []),
    listarPorTelefonosE164: vi.fn(async () => []),
    listarPorEmail: vi.fn(async () => []),
    listar: vi.fn(async () => []),
    contar: vi.fn(async () => 0),
    ...parcial,
  };
}

export function mockTurnoRepositorio(
  parcial: Partial<ITurnoRepositorio> = {},
): ITurnoRepositorio {
  return {
    crear: vi.fn(async (t: Turno) => t),
    actualizar: vi.fn(async (t: Turno) => t),
    obtenerPorId: vi.fn(async () => null),
    obtenerPorIds: vi.fn(async () => []),
    eliminar: vi.fn(async () => {}),
    obtenerEnFecha: vi.fn(async () => []),
    listarEntreFechas: vi.fn(async () => []),
    obtenerPorPaciente: vi.fn(async () => []),
    listar: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockUsuarioRepositorio(
  parcial: Partial<IUsuarioRepositorio> = {},
): IUsuarioRepositorio {
  return {
    crear: vi.fn(async (u: Usuario) => u),
    actualizar: vi.fn(async (u: Usuario) => u),
    obtenerPorId: vi.fn(async () => null),
    obtenerPorEmail: vi.fn(async () => null),
    obtenerPorPacienteId: vi.fn(async () => null),
    obtenerPorEmailGlobal: vi.fn(async () => null),
    listarPorRol: vi.fn(async () => []),
    eliminar: vi.fn(async () => {}),
    esFotoDePerfil: vi.fn(async () => false),
    emailYaRegistrado: vi.fn(async () => false),
    obtenerPorNombreUsuario: vi.fn(async () => null),
    nombreUsuarioYaRegistrado: vi.fn(async () => false),
    ...parcial,
  };
}

/**
 * Por defecto, cada cuenta tiene UN acceso: la exclusiva de un solo
 * consultorio, que es el caso de casi todos los pacientes.
 */
export function mockCuentaPacienteRepositorio(
  parcial: Partial<ICuentaPacienteRepositorio> = {},
): ICuentaPacienteRepositorio {
  return {
    vincular: vi.fn(async () => {}),
    contarDeUsuario: vi.fn(async () => 1),
    listarDeUsuario: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockTokenRecuperacionRepositorio(
  parcial: Partial<ITokenRecuperacionRepositorio> = {},
): ITokenRecuperacionRepositorio {
  return {
    crear: vi.fn(async (t: TokenRecuperacion) => t),
    obtenerPorHash: vi.fn(async () => null),
    marcarUsado: vi.fn(async () => {}),
    eliminarDeUsuario: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockTokenRefrescoRepositorio(
  parcial: Partial<ITokenRefrescoRepositorio> = {},
): ITokenRefrescoRepositorio {
  return {
    crear: vi.fn(async (t: TokenRefresco) => t),
    obtenerPorHash: vi.fn(async () => null),
    marcarUsado: vi.fn(async () => {}),
    revocarFamilia: vi.fn(async () => {}),
    revocarDeUsuario: vi.fn(async () => {}),
    eliminarCaducados: vi.fn(async () => 0),
    ...parcial,
  };
}

export function mockArchivoRepositorio(
  parcial: Partial<IArchivoRepositorio> = {},
): IArchivoRepositorio {
  return {
    crear: vi.fn(async (a: Archivo) => a),
    obtenerPorId: vi.fn(async () => null),
    eliminar: vi.fn(async () => {}),
    listarPorDueno: vi.fn(async () => []),
    vincularDueno: vi.fn(async () => {}),
    obtenerDueno: vi.fn(async () => null),
    listarClaves: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockHistoriaClinicaRepositorio(
  parcial: Partial<IHistoriaClinicaRepositorio> = {},
): IHistoriaClinicaRepositorio {
  return {
    guardar: vi.fn(async (h: HistoriaClinica) => h),
    obtenerPorPaciente: vi.fn(async () => null),
    ...parcial,
  };
}

export function mockConversacionIARepositorio(
  parcial: Partial<IConversacionIARepositorio> = {},
): IConversacionIARepositorio {
  return {
    crear: vi.fn(async () => {}),
    agregarMensaje: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    eliminar: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockCampoHistoriaClinicaRepositorio(
  parcial: Partial<ICampoHistoriaClinicaRepositorio> = {},
): ICampoHistoriaClinicaRepositorio {
  return {
    obtenerTodos: vi.fn(async () => []),
    obtenerPorId: vi.fn(async () => null),
    obtenerPorNombre: vi.fn(async () => null),
    crear: vi.fn(async (c: CampoHistoriaClinica) => c),
    actualizar: vi.fn(async (c: CampoHistoriaClinica) => c),
    eliminar: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockAntropometriaRepositorio(
  parcial: Partial<IAntropometriaRepositorio> = {},
): IAntropometriaRepositorio {
  return {
    crear: vi.fn(async (m: Antropometria) => m),
    actualizar: vi.fn(async (m: Antropometria) => m),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listarPorPaciente: vi.fn(async () => []),
    existeEnFecha: vi.fn(async () => false),
    ...parcial,
  };
}

export function mockObjetivoComposicionRepositorio(
  parcial: Partial<IObjetivoComposicionRepositorio> = {},
): IObjetivoComposicionRepositorio {
  return {
    guardar: vi.fn(async (objetivo: ObjetivoComposicion) => objetivo),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    obtenerPorVariable: vi.fn(async () => null),
    listarPorPaciente: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockPlantillaAntropometricaRepositorio(
  parcial: Partial<IPlantillaAntropometricaRepositorio> = {},
): IPlantillaAntropometricaRepositorio {
  return {
    guardar: vi.fn(async (p: PlantillaAntropometrica) => p),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockLaboratorioRepositorio(
  parcial: Partial<ILaboratorioRepositorio> = {},
): ILaboratorioRepositorio {
  return {
    crear: vi.fn(async (l: Laboratorio) => l),
    actualizar: vi.fn(async (l: Laboratorio) => l),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listarPorPaciente: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockRegistroDiarioRepositorio(
  parcial: Partial<IRegistroDiarioRepositorio> = {},
): IRegistroDiarioRepositorio {
  return {
    crear: vi.fn(async (r: RegistroDiario) => r),
    actualizarEscalares: vi.fn(async (r: RegistroDiario) => r),
    obtenerPorPacienteYFecha: vi.fn(async () => null),
    listarPorRango: vi.fn(async () => []),
    listarPaginado: vi.fn(async () => []),
    contarRegistros: vi.fn(async () => 0),
    resumenPorPacienteEnRango: vi.fn(async () => new Map()),
    agregarComida: vi.fn(async () => {}),
    eliminarComida: vi.fn(async () => {}),
    obtenerComida: vi.fn(async () => null),
    agregarActividad: vi.fn(async () => {}),
    eliminarActividad: vi.fn(async () => {}),
    obtenerActividad: vi.fn(async () => null),
    ...parcial,
  };
}

export function mockRecetaRepositorio(
  parcial: Partial<IRecetaRepositorio> = {},
): IRecetaRepositorio {
  return {
    crear: vi.fn(async (r: Receta) => r),
    actualizar: vi.fn(async (r: Receta) => r),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    obtenerPorIds: vi.fn(async () => []),
    obtenerPorRecetaBase: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    contar: vi.fn(async () => 0),
    asignarAPaciente: vi.fn(async () => {}),
    asignarAPacientes: vi.fn(async (_id: string, ids: string[]) => ids.length),
    desasignarDePaciente: vi.fn(async () => {}),
    listarPorPaciente: vi.fn(async () => []),
    listarPacientesAsignados: vi.fn(async () => []),
    moverAGrupo: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockMetricaDispositivoRepositorio(
  parcial: Partial<IMetricaDispositivoRepositorio> = {},
): IMetricaDispositivoRepositorio {
  return {
    guardar: vi.fn(async () => {}),
    listarPorRango: vi.fn(async () => []),
    fijarInclusion: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockGrupoPlanRepositorio(
  parcial: Partial<IGrupoPlanRepositorio> = {},
): IGrupoPlanRepositorio {
  return {
    crear: vi.fn(async (g: GrupoPlan) => g),
    actualizar: vi.fn(async (g: GrupoPlan) => g),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    existeNombre: vi.fn(async () => false),
    obtenerPorPaciente: vi.fn(async () => null),
    ...parcial,
  };
}

export function mockGrupoRecetaRepositorio(
  parcial: Partial<IGrupoRecetaRepositorio> = {},
): IGrupoRecetaRepositorio {
  return {
    crear: vi.fn(async (g: GrupoReceta) => g),
    actualizar: vi.fn(async (g: GrupoReceta) => g),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    existeNombre: vi.fn(async () => false),
    ...parcial,
  };
}

export function mockGrupoMaterialRepositorio(
  parcial: Partial<IGrupoMaterialRepositorio> = {},
): IGrupoMaterialRepositorio {
  return {
    crear: vi.fn(async (g: GrupoMaterial) => g),
    actualizar: vi.fn(async (g: GrupoMaterial) => g),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    existeNombre: vi.fn(async () => false),
    ...parcial,
  };
}

export function mockGrabacionRepositorio(
  parcial: Partial<IGrabacionConsultaRepositorio> = {},
): IGrabacionConsultaRepositorio {
  return {
    crear: vi.fn(async (g: GrabacionConsulta) => g),
    guardar: vi.fn(async (g: GrabacionConsulta) => g),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listarPorTurno: vi.fn(async () => []),
    siguienteOrden: vi.fn(async () => 1),
    obtenerInquilinoGlobal: vi.fn(async () => null),
    listarPendientesGlobal: vi.fn(async () => []),
    obtenerResumen: vi.fn(async () => null),
    guardarResumen: vi.fn(async (r: ResumenConsulta) => r),
    ...parcial,
  };
}

export function mockPlanRepositorio(
  parcial: Partial<IPlanRepositorio> = {},
): IPlanRepositorio {
  return {
    crear: vi.fn(async (p: PlanNutricional) => p),
    actualizar: vi.fn(async (p: PlanNutricional) => p),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    contar: vi.fn(async () => 0),
    marcarArchivado: vi.fn(async () => {}),
    moverAGrupo: vi.fn(async () => {}),
    existeNombre: vi.fn(async () => false),
    ...parcial,
  };
}

/**
 * Mock del puerto de asignaciones plan⇄paciente.
 *
 * Separado de `mockPlanRepositorio` desde que el puerto se partió en dos: un
 * test de asignaciones ya no tiene que construir los nueve métodos del plan
 * para ejercitar uno del vínculo.
 */
export function mockAsignacionPlanRepositorio(
  parcial: Partial<IAsignacionPlanRepositorio> = {},
): IAsignacionPlanRepositorio {
  return {
    asignarAPaciente: vi.fn(async (a) => a),
    desasignarDePaciente: vi.fn(async () => {}),
    estaAsignado: vi.fn(async () => false),
    listarAsignacionesDePlan: vi.fn(async () => []),
    listarPlanesDePaciente: vi.fn(async () => []),
    contarAsignacionesDePlan: vi.fn(async () => 0),
    ...parcial,
  };
}

/** Mock del repositorio de planes semanales. */
export function mockPlanSemanalRepositorio(
  parcial: Partial<IPlanSemanalRepositorio> = {},
): IPlanSemanalRepositorio {
  return {
    crear: vi.fn(async (p: PlanSemanal) => p),
    actualizar: vi.fn(async (p: PlanSemanal) => p),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    contar: vi.fn(async () => 0),
    existeNombre: vi.fn(async () => false),
    ...parcial,
  };
}

/** Mock del puerto de asignaciones plan semanal ⇄ paciente. */
export function mockAsignacionPlanSemanalRepositorio(
  parcial: Partial<IAsignacionPlanSemanalRepositorio> = {},
): IAsignacionPlanSemanalRepositorio {
  return {
    asignarAPaciente: vi.fn(async (a) => a),
    desactivarAsignacionesDe: vi.fn(async () => {}),
    obtenerAsignacionActiva: vi.fn(async () => null),
    listarAsignacionesDePaciente: vi.fn(async () => []),
    listarAsignacionesDePlan: vi.fn(async () => []),
    obtenerPlanSemanalActivoDePaciente: vi.fn(async () => null),
    contarAsignacionesActivasDePlan: vi.fn(async () => 0),
    ...parcial,
  };
}

export function mockSuplementoRepositorio(
  parcial: Partial<ISuplementoRepositorio> = {},
): ISuplementoRepositorio {
  return {
    crear: vi.fn(async (s: Suplemento) => s),
    actualizar: vi.fn(async (s: Suplemento) => s),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listarPorPaciente: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockAlertaSeguimientoRepositorio(
  parcial: Partial<IAlertaSeguimientoRepositorio> = {},
): IAlertaSeguimientoRepositorio {
  return {
    crearSiNoExistePendiente: vi.fn(async () => true),
    actualizar: vi.fn(async (a: AlertaSeguimiento) => a),
    obtenerPorId: vi.fn(async () => null),
    listarPendientes: vi.fn(async () => []),
    contarPendientes: vi.fn(async () => 0),
    ...parcial,
  };
}

export function mockObjetivoRepositorio(
  parcial: Partial<IObjetivoRepositorio> = {},
): IObjetivoRepositorio {
  return {
    crear: vi.fn(async (o: Objetivo) => o),
    actualizar: vi.fn(async (o: Objetivo) => o),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listarPorPaciente: vi.fn(async () => []),
    agregarEstrategia: vi.fn(async () => {}),
    actualizarEstrategia: vi.fn(async () => {}),
    eliminarEstrategia: vi.fn(async () => {}),
    listarHistorial: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockPerfilDeportivoRepositorio(
  parcial: Partial<IPerfilDeportivoRepositorio> = {},
): IPerfilDeportivoRepositorio {
  return {
    obtenerPorPaciente: vi.fn(async () => null),
    guardar: vi.fn(async (p: PerfilDeportivo) => p),
    eliminarPorPaciente: vi.fn(async () => {}),
    contarPorDeporte: vi.fn(async () => 0),
    ...parcial,
  };
}

/**
 * Lista de deportes de la plataforma EN MEMORIA (migración 97), para probar
 * nombres repetidos sin armar cada método a mano.
 */
export function mockDeporteRepositorio(
  iniciales: Deporte[] = [],
): IDeporteRepositorio {
  const lista = [...iniciales];
  return {
    crear: vi.fn(async (d: Deporte) => {
      lista.push(d);
      return d;
    }),
    actualizar: vi.fn(async (d: Deporte) => {
      const i = lista.findIndex((x) => x.id === d.id);
      if (i >= 0) lista[i] = d;
      return d;
    }),
    eliminar: vi.fn(async (id: string) => {
      const i = lista.findIndex((x) => x.id === id);
      if (i >= 0) lista.splice(i, 1);
    }),
    obtenerPorId: vi.fn(
      async (id: string) => lista.find((d) => d.id === id) ?? null,
    ),
    listar: vi.fn(async () =>
      [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre)),
    ),
    existeNombre: vi.fn(async (clave: string, excluirId?: string) =>
      lista.some((d) => d.claveNombre === clave && d.id !== excluirId),
    ),
  };
}

export function mockCompetenciaRepositorio(
  parcial: Partial<ICompetenciaRepositorio> = {},
): ICompetenciaRepositorio {
  return {
    crear: vi.fn(async (c: Competencia) => c),
    actualizar: vi.fn(async (c: Competencia) => c),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listarPorPaciente: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockMaterialRepositorio(
  parcial: Partial<IMaterialRepositorio> = {},
): IMaterialRepositorio {
  return {
    crear: vi.fn(async (m: MaterialBiblioteca) => m),
    actualizar: vi.fn(async (m: MaterialBiblioteca) => m),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    contar: vi.fn(async () => 0),
    moverAGrupo: vi.fn(async () => {}),
    asignarAPaciente: vi.fn(async () => {}),
    asignarAPacientes: vi.fn(async (_id: string, ids: string[]) => ids.length),
    desasignarDePaciente: vi.fn(async () => {}),
    listarPorPaciente: vi.fn(async () => []),
    listarPacientesAsignados: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockPlantillaEmailRepositorio(
  parcial: Partial<IPlantillaEmailRepositorio> = {},
): IPlantillaEmailRepositorio {
  return {
    crear: vi.fn(async (p: PlantillaEmail) => p),
    actualizar: vi.fn(async (p: PlantillaEmail) => p),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    obtenerPorClave: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockEmailEnviadoRepositorio(
  parcial: Partial<IEmailEnviadoRepositorio> = {},
): IEmailEnviadoRepositorio {
  return {
    registrar: vi.fn(async () => {}),
    yaEnviado: vi.fn(async () => false),
    ultimoEnviadoParaTurno: vi.fn(async () => null),
    listarRecientes: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockEstadisticasRepositorio(
  parcial: Partial<IEstadisticasRepositorio> = {},
): IEstadisticasRepositorio {
  return {
    obtener: vi.fn(async () => ({
      pacientesActivos: 0,
      pacientesNuevos: 0,
      pacientesEnRiesgo: 0,
      turnosPorEstado: {
        PENDIENTE: 0,
        CONFIRMADO: 0,
        CANCELADO: 0,
        COMPLETADO: 0,
      },
      ingresoCobrado: 0,
      ingresoPendiente: 0,
      serieMensual: [],
      porEstablecimiento: [],
    })),
    listarPacientes: vi.fn(async () => []),
    cobrosEntre: vi.fn(async () => ({
      cobrado: 0,
      pendiente: 0,
      turnosPendientes: 0,
    })),
    ...parcial,
  };
}

export function mockMensajeriaRepositorio(
  parcial: Partial<IMensajeriaRepositorio> = {},
): IMensajeriaRepositorio {
  return {
    obtenerConversacionPorId: vi.fn(async () => null),
    obtenerConversacionPorPaciente: vi.fn(async () => null),
    crearConversacion: vi.fn(async (c: Conversacion) => c),
    actualizarConversacion: vi.fn(async (c: Conversacion) => c),
    listarResumen: vi.fn(async () => []),
    crearMensaje: vi.fn(async (m: Mensaje) => m),
    listarMensajes: vi.fn(async () => []),
    marcarLeidos: vi.fn(async () => {}),
    contarNoLeidos: vi.fn(async () => 0),
    ...parcial,
  };
}

export function mockHistorialIARepositorio(
  parcial: Partial<IHistorialIARepositorio> = {},
): IHistorialIARepositorio {
  return {
    guardarAnalisis: vi.fn(async () => {}),
    listarAnalisis: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockCuentaConectadaRepositorio(
  parcial: Partial<ICuentaConectadaRepositorio> = {},
): ICuentaConectadaRepositorio {
  return {
    obtener: vi.fn(async () => null),
    guardar: vi.fn(async (c: CuentaConectada) => c),
    eliminar: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockRecordatorioWhatsappRepositorio(
  parcial: Partial<IRecordatorioWhatsappRepositorio> = {},
): IRecordatorioWhatsappRepositorio {
  return {
    registrar: vi.fn(async (r: RecordatorioWhatsapp) => r),
    actualizar: vi.fn(async (r: RecordatorioWhatsapp) => r),
    obtenerPorId: vi.fn(async () => null),
    obtenerPorIdExterno: vi.fn(async () => null),
    obtenerPorTurnoYDias: vi.fn(async () => null),
    porTurnos: vi.fn(async () => new Map<string, RecordatorioWhatsapp[]>()),
    pendientesDeConfirmar: vi.fn(async () => []),
    listar: vi.fn(async () => []),
    sinRespuestaDePaciente: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockMensajeWhatsappRepositorio(
  parcial: Partial<IMensajeWhatsappRepositorio> = {},
): IMensajeWhatsappRepositorio {
  return {
    crear: vi.fn(async (m: MensajeWhatsapp) => m),
    actualizar: vi.fn(async (m: MensajeWhatsapp) => m),
    obtenerPorIdExterno: vi.fn(async () => null),
    contarNoLeidos: vi.fn(async () => 0),
    marcarLeidos: vi.fn(async () => 0),
    resumenPorPaciente: vi.fn(async () => []),
    listarPorPaciente: vi.fn(async () => []),
    ultimoSalienteAlTelefono: vi.fn(async () => null),
    ultimoEntrante: vi.fn(async () => null),
    ultimosPorPacientes: vi.fn(async () => new Map<string, MensajeWhatsapp>()),
    ultimosEntrantesPorPacientes: vi.fn(
      async () => new Map<string, MensajeWhatsapp>(),
    ),
    ...parcial,
  };
}

export function mockNutricionistaRepositorio(
  parcial: Partial<INutricionistaRepositorio> = {},
): INutricionistaRepositorio {
  return {
    crear: vi.fn(async () => {}),
    existe: vi.fn(async () => true),
    nombreDe: vi.fn(async () => "Lic. Nutrición"),
    nombreDelActual: vi.fn(async () => "Lic. Nutrición"),
    renombrarActual: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockConfiguracionRepositorio(
  parcial: Partial<IConfiguracionRepositorio> = {},
): IConfiguracionRepositorio {
  return {
    obtener: vi.fn(async () => null),
    guardar: vi.fn(async (c: ConfiguracionConsultorio) => c),
    ...parcial,
  };
}

/**
 * Registro de inquilinos cuyo profesional se llama `nombre`, que es de donde
 * lo leen los emails, los recordatorios y el chat.
 */
export function mockNutricionistaConNombre(
  nombre: string,
): INutricionistaRepositorio {
  return mockNutricionistaRepositorio({
    nombreDe: vi.fn(async () => nombre),
    nombreDelActual: vi.fn(async () => nombre),
  });
}

/**
 * Sede de prueba. Por defecto vigente y principal, que es el estado del
 * "Consultorio principal" que la migración 48 le creó a cada consultorio: un
 * caso de uso que no habla de establecimientos tiene que seguir andando.
 */
export function establecimientoEjemplo(
  cambios: Partial<Parameters<typeof Establecimiento.crear>[0]> = {},
  id = "est-1",
): Establecimiento {
  return Establecimiento.crear(
    { nombre: "Consultorio principal", ...cambios },
    id,
    new Date("2026-07-14T12:00:00Z"),
  ).marcarPrincipal(true, new Date("2026-07-14T12:00:00Z"));
}

export function mockEstablecimientoRepositorio(
  parcial: Partial<IEstablecimientoRepositorio> = {},
): IEstablecimientoRepositorio {
  const principal = establecimientoEjemplo();
  return {
    obtenerPorId: vi.fn(async (id: string) =>
      id === principal.id ? principal : null,
    ),
    listar: vi.fn(async () => [principal]),
    obtenerPrincipal: vi.fn(async () => principal),
    crear: vi.fn(async (e: Establecimiento) => e),
    actualizar: vi.fn(async (e: Establecimiento) => e),
    fijarPrincipal: vi.fn(async () => {}),
    existeNombre: vi.fn(async () => false),
    tieneTurnos: vi.fn(async () => false),
    ...parcial,
  };
}

/** Sin días no laborables: un caso de uso que no habla de feriados no los ve. */
export function mockDiaNoLaborableRepositorio(
  parcial: Partial<IDiaNoLaborableRepositorio> = {},
): IDiaNoLaborableRepositorio {
  return {
    obtenerPorId: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    listarQueCubren: vi.fn(async () => []),
    crear: vi.fn(async (d: DiaNoLaborable) => d),
    eliminar: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockPlantillaWhatsappRepositorio(
  parcial: Partial<IPlantillaWhatsappRepositorio> = {},
): IPlantillaWhatsappRepositorio {
  return {
    listar: vi.fn(async () => []),
    obtenerPorId: vi.fn(async () => null),
    obtenerPredeterminada: vi.fn(async () => plantillaWhatsappEjemplo()),
    obtenerPorDia: vi.fn(async () => null),
    crear: vi.fn(async (p: PlantillaWhatsapp) => p),
    actualizar: vi.fn(async (p: PlantillaWhatsapp) => p),
    eliminar: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockPlantillaEmailRecordatorioRepositorio(
  parcial: Partial<IPlantillaEmailRecordatorioRepositorio> = {},
): IPlantillaEmailRecordatorioRepositorio {
  return {
    listar: vi.fn(async () => []),
    obtenerPorId: vi.fn(async () => null),
    obtenerPredeterminada: vi.fn(async () =>
      plantillaEmailRecordatorioEjemplo(),
    ),
    obtenerPorDia: vi.fn(async () => null),
    crear: vi.fn(async (p: PlantillaEmailRecordatorio) => p),
    actualizar: vi.fn(async (p: PlantillaEmailRecordatorio) => p),
    eliminar: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockConfiguracionRecordatoriosRepositorio(
  parcial: Partial<IConfiguracionRecordatoriosRepositorio> = {},
): IConfiguracionRecordatoriosRepositorio {
  return {
    obtener: vi.fn(async () => null),
    guardar: vi.fn(async (c: ConfiguracionRecordatorios) => c),
    ...parcial,
  };
}

export function mockAxiomaRepositorio(
  parcial: Partial<IAxiomaRepositorio> = {},
): IAxiomaRepositorio {
  return {
    crear: vi.fn(async (a: AxiomaNutricional) => a),
    actualizar: vi.fn(async (a: AxiomaNutricional) => a),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listar: vi.fn(async () => []),
    listarActivos: vi.fn(async () => []),
    ...parcial,
  };
}

export function mockAlimentoPropioRepositorio(
  parcial: Partial<IAlimentoPropioRepositorio> = {},
): IAlimentoPropioRepositorio {
  return {
    reemplazarTodos: vi.fn(async (a) => a.length),
    agregarVarios: vi.fn(async (a) => a.length),
    crear: vi.fn(async (a: AlimentoPropio) => a),
    actualizar: vi.fn(async (a: AlimentoPropio) => a),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    obtenerPorClave: vi.fn(async () => null),
    listarClavesDeImagen: vi.fn(async () => []),
    clavesExistentes: vi.fn(async () => []),
    listar: vi.fn(async () => []),
    buscar: vi.fn(async () => []),
    contar: vi.fn(async () => 0),
    vaciar: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockRetroalimentacionInsightRepositorio(
  parcial: Partial<IRetroalimentacionInsightRepositorio> = {},
): IRetroalimentacionInsightRepositorio {
  return {
    registrar: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockEvolucionRepositorio(
  parcial: Partial<IEvolucionRepositorio> = {},
): IEvolucionRepositorio {
  return {
    crear: vi.fn(async (e: Evolucion) => e),
    actualizar: vi.fn(async (e: Evolucion) => e),
    eliminar: vi.fn(async () => {}),
    obtenerPorId: vi.fn(async () => null),
    listarPorPaciente: vi.fn(async () => []),
    existeEnFecha: vi.fn(async () => false),
    ...parcial,
  };
}

export function mockCampoEvolucionRepositorio(
  parcial: Partial<ICampoEvolucionRepositorio> = {},
): ICampoEvolucionRepositorio {
  return {
    obtenerTodos: vi.fn(async () => []),
    obtenerPorId: vi.fn(async () => null),
    obtenerPorNombre: vi.fn(async () => null),
    crear: vi.fn(async (c: CampoEvolucion) => c),
    actualizar: vi.fn(async (c: CampoEvolucion) => c),
    eliminar: vi.fn(async () => {}),
    ...parcial,
  };
}

export function mockNotificacionRepositorio(
  parcial: Partial<INotificacionRepositorio> = {},
): INotificacionRepositorio {
  return {
    crear: vi.fn(async (n: Notificacion) => n),
    obtenerPorId: vi.fn(async () => null),
    obtenerNoVistaDe: vi.fn(async () => null),
    actualizar: vi.fn(async () => {}),
    listarRecientes: vi.fn(async () => []),
    contarNoVistas: vi.fn(async () => 0),
    marcarVista: vi.fn(async () => {}),
    marcarTodasVistas: vi.fn(async () => 0),
    marcarVistasDePaciente: vi.fn(async () => 0),
    ...parcial,
  };
}

/**
 * Lista de categorías de alimento EN MEMORIA (migración 93): guarda lo que se
 * crea y lo devuelve, para probar nombres repetidos y el orden sin armar cada
 * método a mano.
 */
export function mockCategoriaAlimentoRepositorio(
  iniciales: CategoriaAlimento[] = [],
  parcial: Partial<ICategoriaAlimentoRepositorio> = {},
): ICategoriaAlimentoRepositorio {
  const lista = [...iniciales];
  return {
    crear: vi.fn(async (c: CategoriaAlimento) => {
      lista.push(c);
      return c;
    }),
    actualizar: vi.fn(async (c: CategoriaAlimento) => {
      const i = lista.findIndex((x) => x.id === c.id);
      if (i >= 0) lista[i] = c;
      return c;
    }),
    eliminar: vi.fn(async (id: string) => {
      const i = lista.findIndex((x) => x.id === id);
      if (i >= 0) lista.splice(i, 1);
    }),
    obtenerPorId: vi.fn(
      async (id: string) => lista.find((c) => c.id === id) ?? null,
    ),
    listar: vi.fn(async () =>
      [...lista].sort(
        (a, b) => a.orden - b.orden || a.nombre.localeCompare(b.nombre),
      ),
    ),
    existeNombre: vi.fn(async (clave: string, excluirId?: string) =>
      lista.some((c) => c.claveNombre === clave && c.id !== excluirId),
    ),
    ...parcial,
  };
}

/**
 * Planificaciones deportivas y sus asignaciones EN MEMORIA (migración 94):
 * la misma instancia cumple los dos puertos, como la implementación de Prisma.
 */
export function mockPlanificacionDeportivaRepositorio(
  iniciales: PlanificacionDeportiva[] = [],
): IPlanificacionDeportivaRepositorio &
  IAsignacionPlanificacionRepositorio & {
    planificaciones: PlanificacionDeportiva[];
    asignaciones: AsignacionPlanificacion[];
  } {
  const planificaciones = [...iniciales];
  const asignaciones: AsignacionPlanificacion[] = [];
  const buscar = (id: string) =>
    planificaciones.find((p) => p.id === id) ?? null;
  return {
    planificaciones,
    asignaciones,
    crear: vi.fn(async (p: PlanificacionDeportiva) => {
      planificaciones.push(p);
      return p;
    }),
    actualizar: vi.fn(async (p: PlanificacionDeportiva) => {
      const i = planificaciones.findIndex((x) => x.id === p.id);
      if (i >= 0) planificaciones[i] = p;
      return p;
    }),
    eliminar: vi.fn(async (id: string) => {
      const i = planificaciones.findIndex((x) => x.id === id);
      if (i >= 0) planificaciones.splice(i, 1);
    }),
    obtenerPorId: vi.fn(async (id: string) => buscar(id)),
    listar: vi.fn(async () => [...planificaciones]),
    contar: vi.fn(async () => planificaciones.length),
    existeNombre: vi.fn(async (nombre: string, excluirId?: string) =>
      planificaciones.some(
        (p) =>
          p.nombre.toLowerCase() === nombre.toLowerCase() && p.id !== excluirId,
      ),
    ),
    moverAGrupo: vi.fn(async (id: string, grupoId: string | null) => {
      const p = buscar(id);
      if (p) {
        planificaciones[planificaciones.indexOf(p)] = p.conGrupo(grupoId);
      }
    }),
    asignar: vi.fn(async (a: AsignacionPlanificacion) => {
      const i = asignaciones.findIndex(
        (x) =>
          x.planificacionId === a.planificacionId &&
          x.pacienteId === a.pacienteId,
      );
      if (i >= 0) asignaciones[i] = a;
      else asignaciones.push(a);
      return a;
    }),
    desasignar: vi.fn(async (planificacionId: string, pacienteId: string) => {
      const i = asignaciones.findIndex(
        (x) =>
          x.planificacionId === planificacionId && x.pacienteId === pacienteId,
      );
      if (i >= 0) asignaciones.splice(i, 1);
    }),
    obtenerAsignacion: vi.fn(
      async (planificacionId: string, pacienteId: string) =>
        asignaciones.find(
          (x) =>
            x.planificacionId === planificacionId &&
            x.pacienteId === pacienteId,
        ) ?? null,
    ),
    listarDePaciente: vi.fn(async (pacienteId: string) =>
      asignaciones
        .filter((a) => a.pacienteId === pacienteId)
        .flatMap((a) => {
          const planificacion = buscar(a.planificacionId);
          return planificacion
            ? [{ ...a, planificacion, competencia: null }]
            : [];
        }),
    ),
    contarDePaciente: vi.fn(
      async (pacienteId: string) =>
        asignaciones.filter((a) => a.pacienteId === pacienteId).length,
    ),
    listarDePlanificacion: vi.fn(async (planificacionId: string) =>
      asignaciones
        .filter((a) => a.planificacionId === planificacionId)
        .map((a) => ({
          ...a,
          pacienteNombre: "Ana",
          pacienteApellido: "García",
          competencia: null,
        })),
    ),
    contarPacientes: vi.fn(async (ids: string[]) => {
      const conteo = new Map<string, number>();
      for (const a of asignaciones) {
        if (ids.includes(a.planificacionId)) {
          conteo.set(
            a.planificacionId,
            (conteo.get(a.planificacionId) ?? 0) + 1,
          );
        }
      }
      return conteo;
    }),
  };
}
