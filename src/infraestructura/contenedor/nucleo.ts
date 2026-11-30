/**
 * Núcleo del contenedor: adaptadores compartidos y repositorios.
 *
 * Acá vive el cableado con el mundo exterior (Prisma, S3, SMTP, Claude, ML,
 * Google, WhatsApp). El armado de los servicios de aplicación queda en
 * ./contenedor, que consume esto. La separación es lo que evita que un solo
 * archivo concentre las ~90 dependencias concretas del sistema.
 *
 * TODO se expone como getter perezoso (ver ./perezoso): nada se construye al
 * importar el módulo, solo cuando alguien lo pide por primera vez.
 *
 * IMPORTANTE: este archivo no debe importar nada de Next (lo consume también
 * el worker de trabajos en segundo plano).
 */

import { VerificadorDominioEmailDns } from "@/infraestructura/email/VerificadorDominioEmailDns";
import { perezoso } from "./perezoso";
import { urlPublica } from "@/infraestructura/configuracion/urlPublica";

import { PrismaClienteSingleton } from "@/infraestructura/repositorios/PrismaClienteSingleton";
import { PrismaRepositorioPaciente } from "@/infraestructura/repositorios/PrismaRepositorioPaciente";
import { PrismaRepositorioTurno } from "@/infraestructura/repositorios/PrismaRepositorioTurno";
import { PrismaRepositorioUsuario } from "@/infraestructura/repositorios/PrismaRepositorioUsuario";
import { PrismaRepositorioCuentaPaciente } from "@/infraestructura/repositorios/PrismaRepositorioCuentaPaciente";
import { PrismaRepositorioInvitacionPortal } from "@/infraestructura/repositorios/PrismaRepositorioInvitacionPortal";
import { PrismaRepositorioTokenRecuperacion } from "@/infraestructura/repositorios/PrismaRepositorioTokenRecuperacion";
import { PrismaRepositorioTokenRefresco } from "@/infraestructura/repositorios/PrismaRepositorioTokenRefresco";
import { PrismaRepositorioNotificacion } from "@/infraestructura/repositorios/PrismaRepositorioNotificacion";
import { PrismaRepositorioArchivo } from "@/infraestructura/repositorios/PrismaRepositorioArchivo";
import { PrismaRepositorioUbicacionArchivos } from "@/infraestructura/repositorios/PrismaRepositorioUbicacionArchivos";
import { PrismaRepositorioHistoriaClinica } from "@/infraestructura/repositorios/PrismaRepositorioHistoriaClinica";
import { PrismaRepositorioCampoHistoriaClinica } from "@/infraestructura/repositorios/PrismaRepositorioCampoHistoriaClinica";
import { PrismaRepositorioEvolucion } from "@/infraestructura/repositorios/PrismaRepositorioEvolucion";
import { PrismaRepositorioCampoEvolucion } from "@/infraestructura/repositorios/PrismaRepositorioCampoEvolucion";
import { PrismaRepositorioConversacionIA } from "@/infraestructura/repositorios/PrismaRepositorioConversacionIA";
import { PrismaRepositorioAntropometria } from "@/infraestructura/repositorios/PrismaRepositorioAntropometria";
import { PrismaRepositorioObjetivoComposicion } from "@/infraestructura/repositorios/PrismaRepositorioObjetivoComposicion";
import { PrismaRepositorioBioimpedancia } from "@/infraestructura/repositorios/PrismaRepositorioBioimpedancia";
import { PrismaRepositorioObjetivoBioimpedancia } from "@/infraestructura/repositorios/PrismaRepositorioObjetivoBioimpedancia";
import { PrismaRepositorioPlantillaAntropometrica } from "@/infraestructura/repositorios/PrismaRepositorioPlantillaAntropometrica";
import { PrismaRepositorioLaboratorio } from "@/infraestructura/repositorios/PrismaRepositorioLaboratorio";
import { PrismaRepositorioRegistroDiario } from "@/infraestructura/repositorios/PrismaRepositorioRegistroDiario";
import { PrismaRepositorioReceta } from "@/infraestructura/repositorios/PrismaRepositorioReceta";
import { PrismaRepositorioPlan } from "@/infraestructura/repositorios/PrismaRepositorioPlan";
import { PrismaRepositorioPlanSemanal } from "@/infraestructura/repositorios/PrismaRepositorioPlanSemanal";
import { PrismaRepositorioPlanificacionDeportiva } from "@/infraestructura/repositorios/PrismaRepositorioPlanificacionDeportiva";
import { PrismaRepositorioGrupoPlanificacion } from "@/infraestructura/repositorios/PrismaRepositorioGrupoPlanificacion";
import { PrismaRepositorioGrupoPlan } from "@/infraestructura/repositorios/PrismaRepositorioGrupoPlan";
import { PrismaRepositorioGrupoReceta } from "@/infraestructura/repositorios/PrismaRepositorioGrupoReceta";
import { PrismaRepositorioGrupoMaterial } from "@/infraestructura/repositorios/PrismaRepositorioGrupoMaterial";
import { PrismaRepositorioGrabacionConsulta } from "@/infraestructura/repositorios/PrismaRepositorioGrabacionConsulta";
import { PrismaRepositorioObjetivo } from "@/infraestructura/repositorios/PrismaRepositorioObjetivo";
import { PrismaRepositorioPerfilDeportivo } from "@/infraestructura/repositorios/PrismaRepositorioPerfilDeportivo";
import { PrismaRepositorioDeporte } from "@/infraestructura/repositorios/PrismaRepositorioDeporte";
import { PrismaRepositorioCompetencia } from "@/infraestructura/repositorios/PrismaRepositorioCompetencia";
import { PrismaRepositorioMaterial } from "@/infraestructura/repositorios/PrismaRepositorioMaterial";
import { PrismaRepositorioSuplemento } from "@/infraestructura/repositorios/PrismaRepositorioSuplemento";
import { PrismaRepositorioAlertaSeguimiento } from "@/infraestructura/repositorios/PrismaRepositorioAlertaSeguimiento";
import { PrismaRepositorioPlantillaEmail } from "@/infraestructura/repositorios/PrismaRepositorioPlantillaEmail";
import { PrismaRepositorioEmailEnviado } from "@/infraestructura/repositorios/PrismaRepositorioEmailEnviado";
import { PrismaRepositorioEstadisticas } from "@/infraestructura/repositorios/PrismaRepositorioEstadisticas";
import { PrismaRepositorioMensajeria } from "@/infraestructura/repositorios/PrismaRepositorioMensajeria";
import { PrismaRepositorioHistorialIA } from "@/infraestructura/repositorios/PrismaRepositorioHistorialIA";
import { PrismaRepositorioEstablecimiento } from "@/infraestructura/repositorios/PrismaRepositorioEstablecimiento";
import { PrismaRepositorioDiaNoLaborable } from "@/infraestructura/repositorios/PrismaRepositorioDiaNoLaborable";
import { PrismaRepositorioConfiguracion } from "@/infraestructura/repositorios/PrismaRepositorioConfiguracion";
import { PrismaRepositorioNutricionista } from "@/infraestructura/repositorios/PrismaRepositorioNutricionista";
import { PrismaRepositorioRecordatorioWhatsapp } from "@/infraestructura/repositorios/PrismaRepositorioRecordatorioWhatsapp";
import { PrismaRepositorioMensajeWhatsapp } from "@/infraestructura/repositorios/PrismaRepositorioMensajeWhatsapp";
import { PrismaRepositorioPlantillaWhatsapp } from "@/infraestructura/repositorios/PrismaRepositorioPlantillaWhatsapp";
import { PrismaRepositorioPlantillaEmailRecordatorio } from "@/infraestructura/repositorios/PrismaRepositorioPlantillaEmailRecordatorio";
import { PrismaRepositorioConfiguracionRecordatorios } from "@/infraestructura/repositorios/PrismaRepositorioConfiguracionRecordatorios";
import { PrismaRepositorioAxioma } from "@/infraestructura/repositorios/PrismaRepositorioAxioma";
import { PrismaRepositorioMetricaDispositivo } from "@/infraestructura/repositorios/PrismaRepositorioMetricaDispositivo";
import { PrismaRepositorioAlimentoPropio } from "@/infraestructura/repositorios/PrismaRepositorioAlimentoPropio";
import { PrismaRepositorioAlimentoBase } from "@/infraestructura/repositorios/PrismaRepositorioAlimentoBase";
import { PrismaRepositorioCategoriaAlimentoBase } from "@/infraestructura/repositorios/PrismaRepositorioCategoriaAlimentoBase";
import { PrismaRepositorioCategoriaAlimentoPropia } from "@/infraestructura/repositorios/PrismaRepositorioCategoriaAlimentoPropia";
import { PrismaRepositorioRecetaBase } from "@/infraestructura/repositorios/PrismaRepositorioRecetaBase";
import { PrismaRepositorioUsosDeAlimento } from "@/infraestructura/repositorios/PrismaRepositorioUsosDeAlimento";
import { PrismaRepositorioRetroalimentacionInsight } from "@/infraestructura/repositorios/PrismaRepositorioRetroalimentacionInsight";
import { PrismaRepositorioCredenciales } from "@/infraestructura/repositorios/PrismaRepositorioCredenciales";
import { PrismaRepositorioConfiguracionIAGlobal } from "@/infraestructura/repositorios/PrismaRepositorioConfiguracionIAGlobal";
import { PrismaRepositorioRegistroUsoIA } from "@/infraestructura/repositorios/PrismaRepositorioRegistroUsoIA";
import { ConsultorSaldoIA } from "@/infraestructura/ia/ConsultorSaldoIA";
import { PrismaRepositorioPromptIA } from "@/infraestructura/repositorios/PrismaRepositorioPromptIA";
import { PrismaRepositorioCuentaConectada } from "@/infraestructura/repositorios/PrismaRepositorioCuentaConectada";
import { PrismaRepositorioSincronizacionTurno } from "@/infraestructura/repositorios/PrismaRepositorioSincronizacionTurno";

import { BcryptHasheador } from "@/infraestructura/seguridad/BcryptHasheador";
import { GeneradorTokensCrypto } from "@/infraestructura/seguridad/GeneradorTokensCrypto";
import { GeneradorCodigoInvitacionCrypto } from "@/infraestructura/seguridad/GeneradorCodigoInvitacionCrypto";
import { GeneradorContrasenasCrypto } from "@/infraestructura/seguridad/GeneradorContrasenasCrypto";
import { CifradorTokens } from "@/infraestructura/seguridad/CifradorTokens";
import { FirmaEnlacesTurno } from "@/infraestructura/seguridad/FirmaEnlacesTurno";
import { OptimizadorImagenesSharp } from "@/infraestructura/imagenes/OptimizadorImagenesSharp";
import { AlmacenamientoMinIO } from "@/infraestructura/almacenamiento/AlmacenamientoMinIO";
import { RelojSistema } from "@/infraestructura/fecha/RelojSistema";
import { NodemailerServicioEmail } from "@/infraestructura/email/NodemailerServicioEmail";
import { BusEventosPostgres } from "@/infraestructura/tiempo-real/BusEventosPostgres";
import { PgBossColaTrabajos } from "@/infraestructura/cola/PgBossColaTrabajos";

// IA (Claude + ML).
import { AsistenteNutricionalStub } from "@/infraestructura/ia/AsistenteNutricionalStub";
import { AnalisisComidaIAStub } from "@/infraestructura/ia/AnalisisComidaIAStub";
import { AnalisisPredictivoStub } from "@/infraestructura/ia/AnalisisPredictivoStub";
import { AsistenteNutricionalClaude } from "@/infraestructura/ia/AsistenteNutricionalClaude";
import { AsistenteAnaliticoClaude } from "@/infraestructura/ia/AsistenteAnaliticoClaude";
import { AsistenteAnaliticoStub } from "@/infraestructura/ia/AsistenteAnaliticoStub";
import { AnalisisComidaIAClaude } from "@/infraestructura/ia/AnalisisComidaIAClaude";
import { InterpretadorHistoriaClinicaLLM } from "@/infraestructura/ia/InterpretadorHistoriaClinicaLLM";
import { InterpretadorFichaPacienteLLM } from "@/infraestructura/ia/InterpretadorFichaPacienteLLM";
import { InterpretadorMedicionesLLM } from "@/infraestructura/ia/InterpretadorMedicionesLLM";
import { ResolvedorConfigIA } from "@/infraestructura/ia/ResolvedorConfigIA";
import { ResolvedorPromptsIA } from "@/infraestructura/ia/ResolvedorPromptsIA";
import { ResolvedorTranscripcion } from "@/infraestructura/ia/ResolvedorTranscripcion";
import { ResumidorConsultaLLM } from "@/infraestructura/ia/ResumidorConsultaLLM";
import { obtenerConfigML } from "@/infraestructura/ml/configML";
import { ClienteML } from "@/infraestructura/ml/clienteML";
import { AnalisisPredictivoHTTP } from "@/infraestructura/ml/AnalisisPredictivoHTTP";
import { AnalisisComidaIAHTTP } from "@/infraestructura/ml/AnalisisComidaIAHTTP";
import type { IAnalisisComidaIA } from "@/dominio/servicios/IAnalisisComidaIA";

// Datos nutricionales de ingredientes.
import { obtenerConfigNutricion } from "@/infraestructura/nutricion/configNutricion";
import { ProveedorOpenFoodFacts } from "@/infraestructura/nutricion/ProveedorOpenFoodFacts";
import { ProveedorNutricionNulo } from "@/infraestructura/nutricion/ProveedorNutricionNulo";
import { ProveedorNutricionPropio } from "@/infraestructura/nutricion/ProveedorNutricionPropio";
import { ProveedorNutricionDespachador } from "@/infraestructura/nutricion/ProveedorNutricionDespachador";
import type { IProveedorDatosNutricionales } from "@/dominio/servicios/IProveedorDatosNutricionales";

// Integraciones (Google).
import { obtenerConfigGoogle } from "@/infraestructura/integraciones/configGoogle";
import { ProveedorGoogle } from "@/infraestructura/integraciones/ProveedorGoogle";
import { SincronizadorCalendarioGoogle } from "@/infraestructura/integraciones/SincronizadorCalendarioGoogle";
import { SincronizadorNulo } from "@/infraestructura/integraciones/SincronizadorNulo";
import { ServicioEmailConGoogle } from "@/infraestructura/integraciones/ServicioEmailConGoogle";
import type { IProveedorGoogle } from "@/dominio/servicios/IProveedorGoogle";
import type { ISincronizadorCalendario } from "@/dominio/servicios/ISincronizadorCalendario";
import type { ICuentaConectadaRepositorio } from "@/dominio/repositorios/ICuentaConectadaRepositorio";
import type { IServicioEmail } from "@/dominio/servicios/IServicioEmail";

// WhatsApp.
import { ResolvedorProveedorWhatsapp } from "@/infraestructura/whatsapp/ResolvedorProveedorWhatsapp";
import { AdministradorPlantillasMeta } from "@/infraestructura/whatsapp/AdministradorPlantillasMeta";
import { DirectorioWhatsapp } from "@/infraestructura/whatsapp/DirectorioWhatsapp";

// Aprovisionamiento de inquilinos.
import { ProvisionadorNutricionista } from "@/infraestructura/aprovisionamiento/ProvisionadorNutricionista";

// --- Configuración de entorno -------------------------------------------------

/** URL pública de la app (la usan los enlaces de los emails y el OAuth). */
export const urlApp = (): string => urlPublica();

/**
 * Cuánto dura la sesión persistente: el tiempo máximo que alguien puede pasar
 * sin tipear su contraseña.
 *
 * No se confunde con `session.maxAge` de Auth.js (12 h), que es la vida del JWT
 * y sigue siendo corta a propósito. Esto es la vida del token de refresco, que
 * es revocable porque vive en la base. Ver `docs/SESIONES.md`.
 */
export const DIAS_SESION_PERSISTENTE = leerEnteroPositivo(
  process.env.SESION_PERSISTENTE_DIAS,
  30,
);

function leerEnteroPositivo(
  valor: string | undefined,
  porDefecto: number,
): number {
  const numero = Number(valor);
  return Number.isInteger(numero) && numero > 0 ? numero : porDefecto;
}

/** Firma y verifica los enlaces "Confirmar asistencia" de los recordatorios. */
export const enlacesTurno = perezoso(
  () => new FirmaEnlacesTurno(process.env.AUTH_SECRET, urlPublica()),
);

// --- Cliente de base de datos --------------------------------------------------

const prisma = perezoso(() => PrismaClienteSingleton.obtenerInstancia());

// --- Repositorios ---------------------------------------------------------------

export const repositorioPaciente = perezoso(
  () => new PrismaRepositorioPaciente(prisma()),
);
export const repositorioTurno = perezoso(
  () => new PrismaRepositorioTurno(prisma()),
);
export const repositorioUsuario = perezoso(
  () => new PrismaRepositorioUsuario(prisma()),
);
export const repositorioInvitacionPortal = perezoso(
  () => new PrismaRepositorioInvitacionPortal(prisma()),
);
export const repositorioCuentaPaciente = perezoso(
  () => new PrismaRepositorioCuentaPaciente(prisma()),
);
export const repositorioTokenRecuperacion = perezoso(
  () => new PrismaRepositorioTokenRecuperacion(prisma()),
);
export const repositorioTokenRefresco = perezoso(
  () => new PrismaRepositorioTokenRefresco(prisma()),
);
export const repositorioNotificacion = perezoso(
  () => new PrismaRepositorioNotificacion(prisma()),
);
export const repositorioArchivo = perezoso(
  () => new PrismaRepositorioArchivo(prisma()),
);
export const repositorioUbicacionArchivos = perezoso(
  () => new PrismaRepositorioUbicacionArchivos(prisma()),
);
export const repositorioHistoriaClinica = perezoso(
  () => new PrismaRepositorioHistoriaClinica(prisma()),
);
export const repositorioCampoHistoriaClinica = perezoso(
  () => new PrismaRepositorioCampoHistoriaClinica(prisma()),
);
export const repositorioEvolucion = perezoso(
  () => new PrismaRepositorioEvolucion(prisma()),
);
export const repositorioCampoEvolucion = perezoso(
  () => new PrismaRepositorioCampoEvolucion(prisma()),
);
export const repositorioConversacionIA = perezoso(
  () => new PrismaRepositorioConversacionIA(prisma()),
);
export const repositorioAntropometria = perezoso(
  () => new PrismaRepositorioAntropometria(prisma()),
);
export const repositorioObjetivoComposicion = perezoso(
  () => new PrismaRepositorioObjetivoComposicion(prisma()),
);
export const repositorioBioimpedancia = perezoso(
  () => new PrismaRepositorioBioimpedancia(prisma()),
);
export const repositorioObjetivoBioimpedancia = perezoso(
  () => new PrismaRepositorioObjetivoBioimpedancia(prisma()),
);
export const repositorioPlantillaAntropometrica = perezoso(
  () => new PrismaRepositorioPlantillaAntropometrica(prisma()),
);
export const repositorioLaboratorio = perezoso(
  () => new PrismaRepositorioLaboratorio(prisma()),
);
export const repositorioRegistroDiario = perezoso(
  () => new PrismaRepositorioRegistroDiario(prisma()),
);
export const repositorioReceta = perezoso(
  () => new PrismaRepositorioReceta(prisma()),
);
export const repositorioPlan = perezoso(
  () => new PrismaRepositorioPlan(prisma()),
);
export const repositorioPlanSemanal = perezoso(
  () => new PrismaRepositorioPlanSemanal(prisma()),
);
/** Planificaciones deportivas y sus asignaciones (migración 94). */
export const repositorioPlanificacionDeportiva = perezoso(
  () => new PrismaRepositorioPlanificacionDeportiva(prisma()),
);
/** Carpetas de planificaciones deportivas (migración 94). */
export const repositorioGrupoPlanificacion = perezoso(
  () => new PrismaRepositorioGrupoPlanificacion(prisma()),
);
export const repositorioGrupoPlan = perezoso(
  () => new PrismaRepositorioGrupoPlan(prisma()),
);
export const repositorioGrupoReceta = perezoso(
  () => new PrismaRepositorioGrupoReceta(prisma()),
);
export const repositorioGrabacion = perezoso(
  () => new PrismaRepositorioGrabacionConsulta(prisma()),
);
export const repositorioObjetivo = perezoso(
  () => new PrismaRepositorioObjetivo(prisma()),
);
export const repositorioPerfilDeportivo = perezoso(
  () => new PrismaRepositorioPerfilDeportivo(prisma()),
);
export const repositorioCompetencia = perezoso(
  () => new PrismaRepositorioCompetencia(prisma()),
);
export const repositorioMaterial = perezoso(
  () => new PrismaRepositorioMaterial(prisma()),
);
export const repositorioGrupoMaterial = perezoso(
  () => new PrismaRepositorioGrupoMaterial(prisma()),
);
export const repositorioSuplemento = perezoso(
  () => new PrismaRepositorioSuplemento(prisma()),
);
export const repositorioAlertaSeguimiento = perezoso(
  () => new PrismaRepositorioAlertaSeguimiento(prisma()),
);
export const repositorioPlantillaEmail = perezoso(
  () => new PrismaRepositorioPlantillaEmail(prisma()),
);
export const repositorioEmailEnviado = perezoso(
  () => new PrismaRepositorioEmailEnviado(prisma()),
);
export const repositorioEstadisticas = perezoso(
  () => new PrismaRepositorioEstadisticas(prisma()),
);
export const repositorioMensajeria = perezoso(
  () => new PrismaRepositorioMensajeria(prisma()),
);
export const repositorioHistorialIA = perezoso(
  () => new PrismaRepositorioHistorialIA(prisma()),
);
export const repositorioConfiguracion = perezoso(
  () => new PrismaRepositorioConfiguracion(prisma()),
);
export const repositorioEstablecimiento = perezoso(
  () => new PrismaRepositorioEstablecimiento(prisma()),
);
export const repositorioDiaNoLaborable = perezoso(
  () => new PrismaRepositorioDiaNoLaborable(prisma()),
);
/**
 * Registro de inquilinos: la fila que ahora referencian por FK las 45 tablas
 * de inquilino. No es una tabla de inquilino, es la tabla DE los inquilinos.
 */
export const repositorioNutricionista = perezoso(
  () => new PrismaRepositorioNutricionista(prisma()),
);
export const repositorioRecordatorioWhatsapp = perezoso(
  () => new PrismaRepositorioRecordatorioWhatsapp(prisma()),
);
export const repositorioMensajeWhatsapp = perezoso(
  () => new PrismaRepositorioMensajeWhatsapp(prisma()),
);
export const repositorioPlantillaWhatsapp = perezoso(
  () => new PrismaRepositorioPlantillaWhatsapp(prisma()),
);
export const repositorioPlantillaEmailRecordatorio = perezoso(
  () => new PrismaRepositorioPlantillaEmailRecordatorio(prisma()),
);
export const repositorioConfiguracionRecordatorios = perezoso(
  () => new PrismaRepositorioConfiguracionRecordatorios(prisma()),
);
export const repositorioAxioma = perezoso(
  () => new PrismaRepositorioAxioma(prisma()),
);
export const repositorioMetrica = perezoso(
  () => new PrismaRepositorioMetricaDispositivo(prisma()),
);
export const repositorioAlimentoPropio = perezoso(
  () => new PrismaRepositorioAlimentoPropio(prisma()),
);
/** Alimentos predeterminados de la plataforma (sin inquilino, migración 82). */
export const repositorioAlimentoBase = perezoso(
  () => new PrismaRepositorioAlimentoBase(prisma()),
);
/** Categorías predeterminadas de alimento (sin inquilino, migración 93). */
export const repositorioCategoriaAlimentoBase = perezoso(
  () => new PrismaRepositorioCategoriaAlimentoBase(prisma()),
);
/** Categorías de alimento propias de cada consultorio (migración 93). */
export const repositorioCategoriaAlimentoPropia = perezoso(
  () => new PrismaRepositorioCategoriaAlimentoPropia(prisma()),
);
/** Deportes de la plataforma (sin inquilino, migración 97). */
export const repositorioDeporte = perezoso(
  () => new PrismaRepositorioDeporte(prisma()),
);
/** Recetas predeterminadas de la plataforma (sin inquilino, migración 82). */
export const repositorioRecetaBase = perezoso(
  () => new PrismaRepositorioRecetaBase(prisma()),
);
/** Dónde se usa un alimento (migración 85). */
export const repositorioUsosDeAlimento = perezoso(
  () => new PrismaRepositorioUsosDeAlimento(prisma()),
);
export const repositorioRetroalimentacion = perezoso(
  () => new PrismaRepositorioRetroalimentacionInsight(prisma()),
);

// --- Adaptadores base -----------------------------------------------------------

export const hasheador = perezoso(() => new BcryptHasheador());
export const generadorTokens = perezoso(() => new GeneradorTokensCrypto());
export const generadorCodigoInvitacion = perezoso(
  () => new GeneradorCodigoInvitacionCrypto(),
);
export const generadorContrasenas = perezoso(
  () => new GeneradorContrasenasCrypto(),
);
export const almacenamiento = perezoso(() => new AlmacenamientoMinIO());
/** Achica las imágenes de los alimentos antes de guardarlas (sharp). */
export const optimizadorImagenes = perezoso(
  () => new OptimizadorImagenesSharp(),
);
export const reloj = perezoso(() => new RelojSistema());
export const verificadorDominioEmail = perezoso(
  () => new VerificadorDominioEmailDns(),
);

/**
 * Bus de eventos en tiempo real (Postgres LISTEN/NOTIFY). Lo usan los
 * servicios (publicar) y la subscription tRPC (suscribir); el worker solo
 * publica desde su propio proceso.
 */
export const busEventos = perezoso(() => new BusEventosPostgres());

// --- Credenciales por profesional ------------------------------------------------

/** Cifrador de credenciales; null si no hay TOKENS_SECRET configurado. */
const cifradorCredenciales = perezoso(() =>
  process.env.TOKENS_SECRET ? new CifradorTokens() : null,
);

/**
 * Credenciales de integración por profesional: repo cifrado que resuelve la
 * clave del inquilino POR REQUEST. Hoy son las de WhatsApp: las de IA pasaron
 * a la plataforma (migración 71).
 */
export const repositorioCredenciales = perezoso(
  () => new PrismaRepositorioCredenciales(prisma(), cifradorCredenciales()),
);

/**
 * Claves y modelos de IA de la PLATAFORMA (los carga el SUPERADMIN) y el
 * registro de cada llamada, que es de donde salen las estadísticas del panel.
 */
export const repositorioConfiguracionIAGlobal = perezoso(
  () =>
    new PrismaRepositorioConfiguracionIAGlobal(
      prisma(),
      cifradorCredenciales(),
    ),
);
export const repositorioRegistroUsoIA = perezoso(
  () => new PrismaRepositorioRegistroUsoIA(prisma()),
);
export const consultorSaldoIA = perezoso(() => new ConsultorSaldoIA());

const resolvedorIA = perezoso(
  () =>
    new ResolvedorConfigIA(
      repositorioConfiguracionIAGlobal(),
      repositorioRegistroUsoIA(),
    ),
);

/**
 * System prompts propios del consultorio (Integraciones → IA), o los de fábrica
 * si no escribió ninguno. Lo consumen los siete adaptadores de IA.
 */
export const repositorioPromptIA = perezoso(
  () => new PrismaRepositorioPromptIA(prisma()),
);

const promptsIA = perezoso(
  () => new ResolvedorPromptsIA(repositorioPromptIA()),
);

/** ¿Hay alguna clave de IA disponible (de la plataforma o del entorno)? */
export const tieneIA = (): Promise<boolean> => resolvedorIA().tieneIA();

/**
 * Voz a texto de las grabaciones de consulta.
 *
 * Es un resolvedor aparte del de IA y no una capacidad más de aquel: son dos
 * proveedores distintos —Anthropic no transcribe audio— y se configuran por
 * separado. El propio resolvedor implementa el puerto y cae al stub si no hay
 * clave, así que el consumidor no vuelve a preguntar.
 */
export const transcriptorAudio = perezoso(
  () =>
    new ResolvedorTranscripcion(
      repositorioConfiguracionIAGlobal(),
      repositorioRegistroUsoIA(),
    ),
);

/** Resume la consulta con el MISMO proveedor de LLM que el resto de la app. */
export const resumidorConsulta = perezoso(
  () => new ResumidorConsultaLLM(resolvedorIA(), promptsIA()),
);

/**
 * Cola de trabajos (solo emisor: el consumo vive en el proceso worker).
 *
 * Perezosa como todo lo demás, y eso importa acá más que en otros lados: abrir
 * el pool de pg-boss al importar el módulo haría que el build de Next
 * necesitara una base.
 */
export const colaTrabajos = perezoso(() => new PgBossColaTrabajos());

// --- ML (microservicio opcional) --------------------------------------------------

const configML = perezoso(() => obtenerConfigML());

/**
 * Si hay microservicio configurado (ML_SERVICE_URL) se usa el adaptador HTTP
 * con FALLBACK al stub; si no, el stub directo. La UI no cambia.
 */
const clienteML = perezoso(() => {
  const config = configML();
  return config ? new ClienteML(config) : null;
});

export const hayML = (): boolean => clienteML() != null;

// --- IA (Claude, con degradación) --------------------------------------------------

/**
 * El asistente (chat) y el análisis de comida (visión) usan Claude si hay
 * clave —del profesional o del entorno— y DEGRADAN al stub/ML si no.
 */
export const asistenteNutricional = perezoso(
  () =>
    new AsistenteNutricionalClaude(
      resolvedorIA(),
      new AsistenteNutricionalStub(),
      promptsIA(),
    ),
);

/** Asistente analítico del nutricionista (chat sobre los datos del consultorio). */
export const asistenteAnalitico = perezoso(
  () =>
    new AsistenteAnaliticoClaude(
      resolvedorIA(),
      new AsistenteAnaliticoStub(),
      promptsIA(),
    ),
);

export const analisisComidaIA = perezoso(() => {
  const cliente = clienteML();
  const respaldo: IAnalisisComidaIA = cliente
    ? new AnalisisComidaIAHTTP(cliente, new AnalisisComidaIAStub())
    : new AnalisisComidaIAStub();
  return new AnalisisComidaIAClaude(
    resolvedorIA(),
    almacenamiento(),
    respaldo,
    promptsIA(),
  );
});

/** Sugiere los campos de la historia clínica a partir del documento subido. */
export const interpretadorHistoriaClinica = perezoso(
  () =>
    new InterpretadorHistoriaClinicaLLM(
      resolvedorIA(),
      almacenamiento(),
      promptsIA(),
    ),
);

/** Lee la ficha de un paciente nuevo (PDF, Word o foto) para precargar el alta. */
export const interpretadorFichaPaciente = perezoso(
  () =>
    new InterpretadorFichaPacienteLLM(
      resolvedorIA(),
      almacenamiento(),
      promptsIA(),
    ),
);

/**
 * Lee la planilla de evolución de un paciente (Excel, PDF o foto) y devuelve
 * TODAS las mediciones que trae, para importar la serie histórica de una vez.
 */
export const interpretadorMediciones = perezoso(
  () =>
    new InterpretadorMedicionesLLM(
      resolvedorIA(),
      almacenamiento(),
      promptsIA(),
    ),
);

/** El análisis predictivo del nutricionista lo sirve el ML. */
export const analisisPredictivo = perezoso(() => {
  const cliente = clienteML();
  return cliente
    ? new AnalisisPredictivoHTTP(cliente, new AnalisisPredictivoStub())
    : new AnalisisPredictivoStub();
});

// --- Datos nutricionales -----------------------------------------------------------

/**
 * Cadena de proveedores, de más específico a más genérico:
 *   alimentos propios del profesional → Open Food Facts → nulo.
 * Cada eslabón degrada al siguiente en vez de romper la búsqueda.
 *
 * Antes había dos eslabones más en el medio, un microservicio en Go y FatSecret,
 * ambos eliminados. Open Food Facts es gratuito y no necesita credenciales, así
 * que la búsqueda sigue funcionando sin configurar nada.
 */
export const proveedorNutricion = perezoso((): IProveedorDatosNutricionales => {
  const configNutricion = obtenerConfigNutricion();
  const externo: IProveedorDatosNutricionales = configNutricion
    ? new ProveedorOpenFoodFacts(configNutricion)
    : new ProveedorNutricionNulo();

  // Si hay alimentos cargados —los del consultorio o los predeterminados de
  // la plataforma—, la búsqueda usa ESAS listas y no sale a internet. El
  // despachador decide por request.
  return new ProveedorNutricionDespachador(
    [
      {
        proveedor: new ProveedorNutricionPropio(
          repositorioAlimentoPropio(),
          "PROPIO",
        ),
        repositorio: repositorioAlimentoPropio(),
      },
      {
        proveedor: new ProveedorNutricionPropio(
          repositorioAlimentoBase(),
          "BASE",
        ),
        repositorio: repositorioAlimentoBase(),
      },
    ],
    externo,
  );
});

// --- Integraciones con Google (degradación elegante) --------------------------------

/**
 * Si NO hay credenciales configuradas, la app funciona igual que siempre:
 * email por SMTP y sin sincronización de calendario.
 */
const configGoogle = perezoso(() => obtenerConfigGoogle());

export const proveedorGoogle = perezoso((): IProveedorGoogle | null => {
  const config = configGoogle();
  return config ? new ProveedorGoogle(config) : null;
});

export const hayGoogle = (): boolean => configGoogle() != null;

export const repositorioCuentaConectada = perezoso(
  (): ICuentaConectadaRepositorio | null =>
    configGoogle() && proveedorGoogle()
      ? new PrismaRepositorioCuentaConectada(prisma(), new CifradorTokens())
      : null,
);

export const sincronizadorCalendario = perezoso(
  (): ISincronizadorCalendario => {
    const cuentas = repositorioCuentaConectada();
    const google = proveedorGoogle();
    if (!cuentas || !google) {
      return new SincronizadorNulo();
    }
    return new SincronizadorCalendarioGoogle(
      cuentas,
      new PrismaRepositorioSincronizacionTurno(prisma()),
      google,
      repositorioPaciente(),
      // El sincronizador consulta la config para saber si el medio CALENDARIO
      // está activo y si hay que invitar al paciente al evento.
      repositorioConfiguracionRecordatorios(),
      // Y la sede, para el `location` del evento.
      repositorioEstablecimiento(),
    );
  },
);

/** El email sale de la casilla del profesional (Gmail) si la conectó; si no, SMTP. */
export const servicioEmail = perezoso((): IServicioEmail => {
  const smtp = new NodemailerServicioEmail();
  const cuentas = repositorioCuentaConectada();
  const google = proveedorGoogle();
  return cuentas && google
    ? new ServicioEmailConGoogle(cuentas, google, smtp)
    : smtp;
});

// --- WhatsApp ------------------------------------------------------------------------

/**
 * Se resuelve por request: con las credenciales de la Cloud API cargadas
 * envía de verdad, y sin ellas degrada al enlace wa.me.
 */
export const proveedorWhatsapp = perezoso(
  () => new ResolvedorProveedorWhatsapp(repositorioCredenciales()),
);

/**
 * Alta, edición y estado de las plantillas en la cuenta de WhatsApp Business
 * del consultorio. Se resuelve por llamada, como el proveedor de envío.
 */
export const administradorPlantillasMeta = perezoso(
  () => new AdministradorPlantillasMeta(repositorioCredenciales()),
);

/** Resuelve el inquilino dueño de un webhook de WhatsApp (corre sin sesión). */
export const directorioWhatsapp = perezoso(
  () => new DirectorioWhatsapp(prisma(), cifradorCredenciales()),
);

// --- Aprovisionamiento ----------------------------------------------------------------

export const provisionadorNutricionista = perezoso(
  () =>
    new ProvisionadorNutricionista(
      repositorioConfiguracion(),
      repositorioEstablecimiento(),
      repositorioPlantillaEmail(),
      repositorioAxioma(),
      repositorioPlantillaWhatsapp(),
      repositorioPlantillaEmailRecordatorio(),
      repositorioConfiguracionRecordatorios(),
    ),
);
