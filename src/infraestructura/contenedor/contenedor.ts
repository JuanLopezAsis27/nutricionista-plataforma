/**
 * Contenedor de inyección de dependencias (manual, sin librerías).
 *
 * Arma los servicios de aplicación a partir de los adaptadores y repositorios
 * de ./nucleo. El resto de la aplicación depende solo de interfaces y
 * servicios, nunca de las implementaciones.
 *
 * Todo se expone como GETTER PEREZOSO (`servicioPaciente()`, no
 * `servicioPaciente`). Antes eran constantes evaluadas al cargar el módulo, y
 * eso significaba que importar un solo servicio construía los 36 repositorios,
 * el cliente S3 y los adaptadores de IA — con el worker arrastrando los 27
 * servicios para usar dos, y el build de Next necesitando credenciales falsas.
 * Ahora cada pieza se construye la primera vez que se la pide (ver ./perezoso).
 *
 * IMPORTANTE: este archivo no debe importar nada de Next (lo consume también
 * el worker de trabajos en segundo plano).
 */

import { perezoso } from "./perezoso";
import * as nucleo from "./nucleo";

import { crearServicioPaciente } from "./modulos/pacientes";
import {
  crearServicioAccesoPortal,
  type DependenciasAccesoPortal,
} from "./modulos/accesoPortal";
import { crearServicioTurno } from "./modulos/turnos";
import { crearServicioEstablecimiento } from "./modulos/establecimientos";
import { crearServicioDiasNoLaborables } from "./modulos/diasNoLaborables";
import { crearServicioWhatsapp } from "./modulos/whatsapp";
import { crearServicioRecordatorios } from "./modulos/recordatorios";
import { crearServicioArchivo } from "./modulos/archivos";
import { crearServicioEvaluacion } from "./modulos/evaluacion";
import { crearServicioDiario } from "./modulos/diario";
import { crearServicioReceta } from "./modulos/recetas";
import { crearServicioRecetasBase } from "./modulos/recetasBase";
import { crearServicioGrabaciones } from "./modulos/grabaciones";
import { crearServicioPlan } from "./modulos/planes";
import { crearServicioPlanSemanal } from "./modulos/planes-semanales";
import { crearServicioObjetivo } from "./modulos/objetivos";
import { crearServicioBiblioteca } from "./modulos/biblioteca";
import { crearServicioSeguimiento } from "./modulos/seguimiento";
import { crearServicioSecretaria } from "./modulos/secretaria";
import { crearServicioEstadisticas } from "./modulos/estadisticas";
import { crearServicioMensajeria } from "./modulos/mensajeria";
import { crearServicioPerfil } from "./modulos/perfil";
import { crearServicioNotificaciones } from "./modulos/notificaciones";
import { crearServicioConfiguracion } from "./modulos/configuracion";
import { crearServicioRespaldo } from "./modulos/respaldo";
import { crearServicioAxiomas } from "./modulos/axiomas";
import { crearServicioTracking } from "./modulos/tracking";
import { crearServicioMetricas } from "./modulos/metricas";
import { crearServicioSuperAdmin } from "./modulos/superadmin";
import { crearServicioIA } from "./modulos/ia";
import { crearServicioAutenticacion } from "./modulos/autenticacion";
import {
  crearServicioDeportes,
  crearServicioDeportivo,
} from "./modulos/deportivo";
import { crearServicioPlanificacionDeportiva } from "./modulos/planificacion-deportiva";
import { crearServicioNutricion } from "./modulos/nutricion";
import {
  crearServicioCredenciales,
  crearServicioIAPlataforma,
} from "./modulos/credenciales";
import { crearServicioPromptsIA } from "./modulos/promptsIA";

import { ServicioIntegraciones } from "@/aplicacion/servicios/ServicioIntegraciones";
import { ObtenerCuentaGoogle } from "@/aplicacion/casos-de-uso/integraciones/ObtenerCuentaGoogle";
import { GuardarConexionGoogle } from "@/aplicacion/casos-de-uso/integraciones/GuardarConexionGoogle";
import { DesconectarGoogle } from "@/aplicacion/casos-de-uso/integraciones/DesconectarGoogle";

import { ServicioAlimentosPropios } from "@/aplicacion/servicios/ServicioAlimentosPropios";
import type { IAlimentoPropioRepositorio } from "@/dominio/repositorios/IAlimentoPropioRepositorio";
import { ImportarAlimentos } from "@/aplicacion/casos-de-uso/nutricion/ImportarAlimentos";
import { AgregarAlimentos } from "@/aplicacion/casos-de-uso/nutricion/AgregarAlimentos";
import { ObtenerTodosLosAlimentos } from "@/aplicacion/casos-de-uso/nutricion/ObtenerTodosLosAlimentos";
import { ObtenerEstadoAlimentosPropios } from "@/aplicacion/casos-de-uso/nutricion/ObtenerEstadoAlimentosPropios";
import { VaciarAlimentosPropios } from "@/aplicacion/casos-de-uso/nutricion/VaciarAlimentosPropios";
import { CrearAlimentoPropio } from "@/aplicacion/casos-de-uso/nutricion/CrearAlimentoPropio";
import { ActualizarAlimentoPropio } from "@/aplicacion/casos-de-uso/nutricion/ActualizarAlimentoPropio";
import { EliminarAlimentoPropio } from "@/aplicacion/casos-de-uso/nutricion/EliminarAlimentoPropio";
import { ListarAlimentosPropios } from "@/aplicacion/casos-de-uso/nutricion/ListarAlimentosPropios";
import { CambiarImagenAlimento } from "@/aplicacion/casos-de-uso/nutricion/CambiarImagenAlimento";
import { ImagenesDeAlimentos } from "@/aplicacion/casos-de-uso/nutricion/imagenesDeAlimentos";
import { QuitarImagenAlimento } from "@/aplicacion/casos-de-uso/nutricion/QuitarImagenAlimento";
import { ObtenerImagenAlimento } from "@/aplicacion/casos-de-uso/nutricion/ObtenerImagenAlimento";
import { ContarUsosDeAlimento } from "@/aplicacion/casos-de-uso/nutricion/ContarUsosDeAlimento";
import { BuscarCoincidenciaEnCatalogo } from "@/aplicacion/casos-de-uso/nutricion/BuscarCoincidenciaEnCatalogo";
import type { CategoriasDisponibles } from "@/aplicacion/casos-de-uso/categorias-alimento/CategoriasDisponibles";
import {
  categoriasDeLista,
  crearServicioCategoriasConsultorio,
  crearServicioCategoriasPlataforma,
} from "./modulos/categorias-alimento";
import { limitadorLogin } from "@/infraestructura/seguridad/LimitadorIntentos";

// --- Reexportes del núcleo que consume la presentación --------------------------
export {
  busEventos,
  proveedorGoogle,
  directorioWhatsapp,
  urlApp,
  enlacesTurno,
} from "./nucleo";

/** El repositorio de usuario se expone para la configuración de Auth.js. */
export const repositorioUsuarioCompartido = nucleo.repositorioUsuario;

// --- Servicios de aplicación (armados por módulo) ---------------------------------

/** Lo que necesita el acceso al portal, lo use el alta o la ficha. */
function dependenciasAccesoPortal(): DependenciasAccesoPortal {
  return {
    pacientes: nucleo.repositorioPaciente(),
    usuarios: nucleo.repositorioUsuario(),
    cuentas: nucleo.repositorioCuentaPaciente(),
    invitaciones: nucleo.repositorioInvitacionPortal(),
    nutricionistas: nucleo.repositorioNutricionista(),
    tokensRefresco: nucleo.repositorioTokenRefresco(),
    hasheador: nucleo.hasheador(),
    generadorContrasenas: nucleo.generadorContrasenas(),
    generadorCodigos: nucleo.generadorCodigoInvitacion(),
    servicioEmail: nucleo.servicioEmail(),
    reloj: nucleo.reloj(),
    baseUrl: nucleo.urlApp(),
  };
}

export const servicioAccesoPortal = perezoso(() =>
  crearServicioAccesoPortal(dependenciasAccesoPortal()),
);

export const servicioPaciente = perezoso(() =>
  crearServicioPaciente({
    pacientes: nucleo.repositorioPaciente(),
    usuarios: nucleo.repositorioUsuario(),
    cuentas: nucleo.repositorioCuentaPaciente(),
    plantillas: nucleo.repositorioPlantillaEmail(),
    hasheador: nucleo.hasheador(),
    generadorContrasenas: nucleo.generadorContrasenas(),
    tokensRefresco: nucleo.repositorioTokenRefresco(),
    reloj: nucleo.reloj(),
    servicioEmail: nucleo.servicioEmail(),
    notificaciones: nucleo.repositorioNotificacion(),
    verificadorEmail: nucleo.verificadorDominioEmail(),
    // El prefijo de país del consultorio define cómo se canoniza el teléfono
    // del paciente a E.164 al darlo de alta o editarlo.
    configuracion: nucleo.repositorioConfiguracion(),
    historias: nucleo.repositorioHistoriaClinica(),
    camposHistoria: nucleo.repositorioCampoHistoriaClinica(),
    antropometrias: nucleo.repositorioAntropometria(),
    laboratorios: nucleo.repositorioLaboratorio(),
    archivos: nucleo.repositorioArchivo(),
    interpretadorFicha: nucleo.interpretadorFichaPaciente(),
    nutricionistas: nucleo.repositorioNutricionista(),
    accesoPortal: dependenciasAccesoPortal(),
  }),
);

export const servicioWhatsapp = perezoso(() =>
  crearServicioWhatsapp({
    pacientes: nucleo.repositorioPaciente(),
    configuracion: nucleo.repositorioConfiguracion(),
    recordatorios: nucleo.repositorioRecordatorioWhatsapp(),
    mensajes: nucleo.repositorioMensajeWhatsapp(),
    usuarios: nucleo.repositorioUsuario(),
    proveedor: nucleo.proveedorWhatsapp(),
    bus: nucleo.busEventos(),
    notificaciones: nucleo.repositorioNotificacion(),
    reloj: nucleo.reloj(),
    turnos: nucleo.repositorioTurno(),
    plantillas: nucleo.repositorioPlantillaWhatsapp(),
    establecimientos: nucleo.repositorioEstablecimiento(),
    servicioEmail: nucleo.servicioEmail(),
    enlacesTurno: nucleo.enlacesTurno(),
    nutricionistas: nucleo.repositorioNutricionista(),
  }),
);

/**
 * Recordatorios de turno: la política de los tres medios (WhatsApp, email y
 * calendario), las plantillas propias y el envío —manual y automático— por
 * WhatsApp.
 */
export const servicioRecordatorios = perezoso(() =>
  crearServicioRecordatorios({
    turnos: nucleo.repositorioTurno(),
    pacientes: nucleo.repositorioPaciente(),
    configuracion: nucleo.repositorioConfiguracion(),
    plantillas: nucleo.repositorioPlantillaWhatsapp(),
    establecimientos: nucleo.repositorioEstablecimiento(),
    configRecordatorios: nucleo.repositorioConfiguracionRecordatorios(),
    recordatorios: nucleo.repositorioRecordatorioWhatsapp(),
    mensajes: nucleo.repositorioMensajeWhatsapp(),
    cuentas: nucleo.repositorioCuentaConectada(),
    proveedor: nucleo.proveedorWhatsapp(),
    reloj: nucleo.reloj(),
    plantillasEmailRecordatorio: nucleo.repositorioPlantillaEmailRecordatorio(),
    emailsEnviados: nucleo.repositorioEmailEnviado(),
    servicioEmail: nucleo.servicioEmail(),
    usuarios: nucleo.repositorioUsuario(),
    bus: nucleo.busEventos(),
    enlacesTurno: nucleo.enlacesTurno(),
    administradorPlantillasMeta: nucleo.administradorPlantillasMeta(),
    nutricionistas: nucleo.repositorioNutricionista(),
  }),
);

export const servicioEstablecimiento = perezoso(() =>
  crearServicioEstablecimiento({
    establecimientos: nucleo.repositorioEstablecimiento(),
  }),
);

export const servicioDiasNoLaborables = perezoso(() =>
  crearServicioDiasNoLaborables({
    diasNoLaborables: nucleo.repositorioDiaNoLaborable(),
    establecimientos: nucleo.repositorioEstablecimiento(),
  }),
);

export const servicioTurno = perezoso(() =>
  crearServicioTurno({
    turnos: nucleo.repositorioTurno(),
    pacientes: nucleo.repositorioPaciente(),
    establecimientos: nucleo.repositorioEstablecimiento(),
    diasNoLaborables: nucleo.repositorioDiaNoLaborable(),
    sincronizador: nucleo.sincronizadorCalendario(),
    usuarios: nucleo.repositorioUsuario(),
    servicioEmail: nucleo.servicioEmail(),
    bus: nucleo.busEventos(),
    notificaciones: nucleo.repositorioNotificacion(),
    reloj: nucleo.reloj(),
  }),
);

export const servicioArchivo = perezoso(() =>
  crearServicioArchivo({
    archivos: nucleo.repositorioArchivo(),
    recetas: nucleo.repositorioReceta(),
    materiales: nucleo.repositorioMaterial(),
    planes: nucleo.repositorioPlan(),
    usuarios: nucleo.repositorioUsuario(),
    almacenamiento: nucleo.almacenamiento(),
    // Sin estas dos, el barrido borraría las imágenes de los alimentos.
    otrasFuentesDeClaves: [
      nucleo.repositorioAlimentoPropio(),
      nucleo.repositorioAlimentoBase(),
    ],
  }),
);

export const servicioEvaluacion = perezoso(() =>
  crearServicioEvaluacion({
    historias: nucleo.repositorioHistoriaClinica(),
    antropometrias: nucleo.repositorioAntropometria(),
    objetivosComposicion: nucleo.repositorioObjetivoComposicion(),
    plantillasAntropometricas: nucleo.repositorioPlantillaAntropometrica(),
    laboratorios: nucleo.repositorioLaboratorio(),
    archivos: nucleo.repositorioArchivo(),
    pacientes: nucleo.repositorioPaciente(),
    almacenamiento: nucleo.almacenamiento(),
    interpretadorHistoriaClinica: nucleo.interpretadorHistoriaClinica(),
    interpretadorMediciones: nucleo.interpretadorMediciones(),
    camposHistoria: nucleo.repositorioCampoHistoriaClinica(),
    evoluciones: nucleo.repositorioEvolucion(),
    camposEvolucion: nucleo.repositorioCampoEvolucion(),
    configuracion: nucleo.repositorioConfiguracion(),
    bioimpedancias: nucleo.repositorioBioimpedancia(),
    objetivosBioimpedancia: nucleo.repositorioObjetivoBioimpedancia(),
  }),
);

export const servicioDiario = perezoso(() =>
  crearServicioDiario({
    registros: nucleo.repositorioRegistroDiario(),
    pacientes: nucleo.repositorioPaciente(),
    archivos: nucleo.repositorioArchivo(),
    almacenamiento: nucleo.almacenamiento(),
    configuracion: nucleo.repositorioConfiguracion(),
  }),
);

export const servicioReceta = perezoso(() =>
  crearServicioReceta({
    recetas: nucleo.repositorioReceta(),
    gruposReceta: nucleo.repositorioGrupoReceta(),
    pacientes: nucleo.repositorioPaciente(),
    archivos: nucleo.repositorioArchivo(),
    almacenamiento: nucleo.almacenamiento(),
  }),
);

export const servicioGrabaciones = perezoso(() =>
  crearServicioGrabaciones({
    grabaciones: nucleo.repositorioGrabacion(),
    turnos: nucleo.repositorioTurno(),
    pacientes: nucleo.repositorioPaciente(),
    archivos: nucleo.repositorioArchivo(),
    almacenamiento: nucleo.almacenamiento(),
    cola: nucleo.colaTrabajos(),
    transcriptor: nucleo.transcriptorAudio(),
    resumidor: nucleo.resumidorConsulta(),
  }),
);

export const servicioPlan = perezoso(() =>
  crearServicioPlan({
    planes: nucleo.repositorioPlan(),
    pacientes: nucleo.repositorioPaciente(),
    grupos: nucleo.repositorioGrupoPlan(),
    recetas: nucleo.repositorioReceta(),
  }),
);

/**
 * Planes semanales de referencia, con sus propias metas (migración 91).
 */
export const servicioPlanSemanal = perezoso(() =>
  crearServicioPlanSemanal({
    semanales: nucleo.repositorioPlanSemanal(),
    pacientes: nucleo.repositorioPaciente(),
  }),
);

/** Búsqueda de datos nutricionales para autocompletar ingredientes de recetas. */
export const servicioNutricion = perezoso(() =>
  crearServicioNutricion({
    proveedor: nucleo.proveedorNutricion(),
    credenciales: nucleo.repositorioCredenciales(),
  }),
);

/**
 * Una lista de alimentos gestionable: importar (reemplazando o agregando),
 * descargar, ver, editar y vaciar. La del consultorio y la de la plataforma
 * son la misma colección con otro dueño, así que comparten casos de uso y
 * cambian solo el repositorio.
 */
function servicioDeListaDeAlimentos(
  repositorio: IAlimentoPropioRepositorio,
  prefijoImagenes: string,
  /** El catálogo de la plataforma, para los avisos de coincidencia. Null en el catálogo mismo. */
  catalogo: IAlimentoPropioRepositorio | null,
  /** Las categorías que pueden llevar sus alimentos (migración 93). */
  categorias: CategoriasDisponibles,
): ServicioAlimentosPropios {
  const almacenamiento = nucleo.almacenamiento();
  // La misma regla para la imagen subida a mano y la que llega en un Excel.
  const imagenes = new ImagenesDeAlimentos(
    almacenamiento,
    nucleo.optimizadorImagenes(),
    prefijoImagenes,
  );
  return new ServicioAlimentosPropios(
    new ImportarAlimentos(repositorio, catalogo, imagenes, categorias),
    new AgregarAlimentos(repositorio, catalogo, imagenes, categorias),
    new ObtenerTodosLosAlimentos(repositorio),
    new ObtenerEstadoAlimentosPropios(repositorio),
    new VaciarAlimentosPropios(repositorio),
    new CrearAlimentoPropio(repositorio, categorias),
    new ActualizarAlimentoPropio(repositorio, categorias),
    new EliminarAlimentoPropio(repositorio),
    new ListarAlimentosPropios(repositorio),
    new CambiarImagenAlimento(repositorio, imagenes),
    new QuitarImagenAlimento(repositorio, almacenamiento),
    new ObtenerImagenAlimento(repositorio, almacenamiento),
    new ContarUsosDeAlimento(nucleo.repositorioUsosDeAlimento()),
    catalogo ? new BuscarCoincidenciaEnCatalogo(catalogo) : null,
  );
}

/** Alimentos propios del profesional (su Excel), que desplazan a Open Food Facts. */
export const servicioAlimentosPropios = perezoso(() =>
  servicioDeListaDeAlimentos(
    nucleo.repositorioAlimentoPropio(),
    "alimentos-propios",
    nucleo.repositorioAlimentoBase(),
    categoriasDeLista({
      predeterminadas: nucleo.repositorioCategoriaAlimentoBase(),
      propias: nucleo.repositorioCategoriaAlimentoPropia(),
    }),
  ),
);

/** Alimentos predeterminados de la plataforma: los gestiona el SUPERADMIN. */
export const servicioAlimentosBase = perezoso(() =>
  servicioDeListaDeAlimentos(
    nucleo.repositorioAlimentoBase(),
    "alimentos-base",
    null,
    categoriasDeLista({
      predeterminadas: nucleo.repositorioCategoriaAlimentoBase(),
      propias: null,
    }),
  ),
);

/**
 * Categorías de alimento del consultorio: ve las predeterminadas y las suyas,
 * y gestiona solo las suyas (migración 93).
 */
export const servicioCategoriasAlimento = perezoso(() =>
  crearServicioCategoriasConsultorio({
    predeterminadas: nucleo.repositorioCategoriaAlimentoBase(),
    propias: nucleo.repositorioCategoriaAlimentoPropia(),
  }),
);

/** Categorías predeterminadas de alimento: las administra el SUPERADMIN. */
export const servicioCategoriasAlimentoBase = perezoso(() =>
  crearServicioCategoriasPlataforma({
    predeterminadas: nucleo.repositorioCategoriaAlimentoBase(),
  }),
);

/** Recetas predeterminadas de la plataforma y su copia a cada recetario. */
export const servicioRecetasBase = perezoso(() =>
  crearServicioRecetasBase({
    catalogo: nucleo.repositorioRecetaBase(),
    recetario: nucleo.repositorioReceta(),
  }),
);

export const servicioObjetivo = perezoso(() =>
  crearServicioObjetivo({
    objetivos: nucleo.repositorioObjetivo(),
    pacientes: nucleo.repositorioPaciente(),
  }),
);

export const servicioBiblioteca = perezoso(() =>
  crearServicioBiblioteca({
    materiales: nucleo.repositorioMaterial(),
    gruposMaterial: nucleo.repositorioGrupoMaterial(),
    pacientes: nucleo.repositorioPaciente(),
    archivos: nucleo.repositorioArchivo(),
    almacenamiento: nucleo.almacenamiento(),
  }),
);

export const servicioSeguimiento = perezoso(() =>
  crearServicioSeguimiento({
    suplementos: nucleo.repositorioSuplemento(),
    alertas: nucleo.repositorioAlertaSeguimiento(),
    pacientes: nucleo.repositorioPaciente(),
    registros: nucleo.repositorioRegistroDiario(),
    antropometrias: nucleo.repositorioAntropometria(),
    turnos: nucleo.repositorioTurno(),
    usuarios: nucleo.repositorioUsuario(),
    reloj: nucleo.reloj(),
    bus: nucleo.busEventos(),
  }),
);

export const servicioSecretaria = perezoso(() =>
  crearServicioSecretaria({
    plantillas: nucleo.repositorioPlantillaEmail(),
    emails: nucleo.repositorioEmailEnviado(),
    servicioEmail: nucleo.servicioEmail(),
    reloj: nucleo.reloj(),
    nutricionistas: nucleo.repositorioNutricionista(),
  }),
);

export const servicioEstadisticas = perezoso(() =>
  crearServicioEstadisticas({
    estadisticas: nucleo.repositorioEstadisticas(),
    reloj: nucleo.reloj(),
  }),
);

export const servicioMensajeria = perezoso(() =>
  crearServicioMensajeria({
    mensajeria: nucleo.repositorioMensajeria(),
    mensajesWhatsapp: nucleo.repositorioMensajeWhatsapp(),
    usuarios: nucleo.repositorioUsuario(),
    pacientes: nucleo.repositorioPaciente(),
    bus: nucleo.busEventos(),
    notificaciones: nucleo.repositorioNotificacion(),
    reloj: nucleo.reloj(),
    nutricionistas: nucleo.repositorioNutricionista(),
  }),
);

/**
 * Mi perfil: la cuenta propia (foto y contraseña), para los dos roles.
 *
 * Toma el repositorio de pacientes y el de configuración porque el NOMBRE que
 * muestra la pantalla no vive en `Usuario`: el del paciente está en su ficha y
 * el del profesional en la configuración del consultorio.
 */
export const servicioPerfil = perezoso(() =>
  crearServicioPerfil({
    usuarios: nucleo.repositorioUsuario(),
    pacientes: nucleo.repositorioPaciente(),
    archivos: nucleo.repositorioArchivo(),
    almacenamiento: nucleo.almacenamiento(),
    hasheador: nucleo.hasheador(),
    tokensRefresco: nucleo.repositorioTokenRefresco(),
    reloj: nucleo.reloj(),
    nutricionistas: nucleo.repositorioNutricionista(),
  }),
);

/** Centro de notificaciones: compone alertas, mensajería y correos (solo lectura). */
export const servicioNotificaciones = perezoso(() =>
  crearServicioNotificaciones({
    notificaciones: nucleo.repositorioNotificacion(),
    reloj: nucleo.reloj(),
    emails: nucleo.repositorioEmailEnviado(),
  }),
);

export const servicioConfiguracion = perezoso(() =>
  crearServicioConfiguracion({
    configuracion: nucleo.repositorioConfiguracion(),
    nutricionistas: nucleo.repositorioNutricionista(),
  }),
);

/** Respaldo del consultorio: qué va en el ZIP y en qué carpeta. */
export const servicioRespaldo = perezoso(() =>
  crearServicioRespaldo({
    pacientes: nucleo.repositorioPaciente(),
    asignaciones: nucleo.repositorioPlan(),
    archivos: nucleo.repositorioUbicacionArchivos(),
    planificaciones: nucleo.repositorioPlanificacionDeportiva(),
    asignacionesPlanificacion: nucleo.repositorioPlanificacionDeportiva(),
  }),
);

export const servicioAxiomas = perezoso(() =>
  crearServicioAxiomas({
    axiomas: nucleo.repositorioAxioma(),
  }),
);

/** Tracking del paciente: read-model compuesto (diario + plan + axiomas + antropometría). */
export const servicioTracking = perezoso(() =>
  crearServicioTracking({
    pacientes: nucleo.repositorioPaciente(),
    registros: nucleo.repositorioRegistroDiario(),
    planes: nucleo.repositorioPlan(),
    axiomas: nucleo.repositorioAxioma(),
    antropometrias: nucleo.repositorioAntropometria(),
    metricas: nucleo.repositorioMetrica(),
  }),
);

/** Métricas de dispositivo (wearables): importación, consulta y opt-in por día. */
export const servicioMetricas = perezoso(() =>
  crearServicioMetricas({ metricas: nucleo.repositorioMetrica() }),
);

/**
 * Planificación deportiva (migración 94): planificaciones por deporte
 * (carreras), sus carpetas y sus asignaciones a pacientes y competencias.
 */
export const servicioPlanificacionDeportiva = perezoso(() =>
  crearServicioPlanificacionDeportiva({
    planificaciones: nucleo.repositorioPlanificacionDeportiva(),
    grupos: nucleo.repositorioGrupoPlanificacion(),
    pacientes: nucleo.repositorioPaciente(),
    competencias: nucleo.repositorioCompetencia(),
  }),
);

/** Módulo deportivo: perfil del deportista + calendario de competencias. */
export const servicioDeportivo = perezoso(() =>
  crearServicioDeportivo({
    perfiles: nucleo.repositorioPerfilDeportivo(),
    competencias: nucleo.repositorioCompetencia(),
    pacientes: nucleo.repositorioPaciente(),
    deportes: nucleo.repositorioDeporte(),
  }),
);

/** La lista de deportes de la plataforma: la administra el SUPERADMIN. */
export const servicioDeportes = perezoso(() =>
  crearServicioDeportes({
    deportes: nucleo.repositorioDeporte(),
    perfiles: nucleo.repositorioPerfilDeportivo(),
  }),
);

/** Credenciales de integración del profesional (WhatsApp y criterios). */
export const servicioCredenciales = perezoso(() =>
  crearServicioCredenciales({
    credenciales: nucleo.repositorioCredenciales(),
    disponibilidadIA: async () => {
      const [ia, transcripcion] = await Promise.all([
        nucleo.tieneIA(),
        nucleo.transcriptorAudio().estaConfigurado(),
      ]);
      return { ia, transcripcion };
    },
  }),
);

/** IA de la plataforma: claves, saldo y uso (solo SUPERADMIN). */
export const servicioIAPlataforma = perezoso(() =>
  crearServicioIAPlataforma({
    configuracion: nucleo.repositorioConfiguracionIAGlobal(),
    registro: nucleo.repositorioRegistroUsoIA(),
    saldo: nucleo.consultorSaldoIA(),
  }),
);

/** System prompts personalizables de cada funcionalidad de IA. */
export const servicioPromptsIA = perezoso(() =>
  crearServicioPromptsIA({
    prompts: nucleo.repositorioPromptIA(),
  }),
);

/** SuperAdmin: alta/gestión de cuentas de nutricionista (cada una un inquilino). */
export const servicioSuperAdmin = perezoso(() =>
  crearServicioSuperAdmin({
    usuarios: nucleo.repositorioUsuario(),
    hasheador: nucleo.hasheador(),
    provisionador: nucleo.provisionadorNutricionista(),
    nutricionistas: nucleo.repositorioNutricionista(),
  }),
);

/** Integraciones (Google). Los casos de uso son null si no está configurada. */
export const servicioIntegraciones = perezoso(() => {
  const cuentas = nucleo.repositorioCuentaConectada();
  return new ServicioIntegraciones(
    nucleo.hayGoogle(),
    cuentas ? new ObtenerCuentaGoogle(cuentas) : null,
    cuentas ? new GuardarConexionGoogle(cuentas) : null,
    cuentas ? new DesconectarGoogle(cuentas) : null,
  );
});

export const servicioIA = perezoso(() =>
  crearServicioIA({
    pacientes: nucleo.repositorioPaciente(),
    objetivos: nucleo.repositorioObjetivo(),
    planes: nucleo.repositorioPlan(),
    recetas: nucleo.repositorioReceta(),
    turnos: nucleo.repositorioTurno(),
    historias: nucleo.repositorioHistoriaClinica(),
    axiomas: nucleo.repositorioAxioma(),
    historial: nucleo.repositorioHistorialIA(),
    archivos: nucleo.repositorioArchivo(),
    perfilesDeportivos: nucleo.repositorioPerfilDeportivo(),
    competencias: nucleo.repositorioCompetencia(),
    asistente: nucleo.asistenteNutricional(),
    asistenteAnalitico: nucleo.asistenteAnalitico(),
    analisisComida: nucleo.analisisComidaIA(),
    analisisPredictivo: nucleo.analisisPredictivo(),
    retroalimentacion: nucleo.repositorioRetroalimentacion(),
    conversaciones: nucleo.repositorioConversacionIA(),
    reloj: nucleo.reloj(),
    estado: {
      asistenteActivo: () => nucleo.tieneIA(),
      insightsActivo: nucleo.hayML(),
    },
  }),
);

/**
 * Autenticación: recuperación de contraseña y sesiones persistentes (endpoints
 * públicos, alcance global). El enlace del email usa la URL pública de la app.
 */
export const servicioAutenticacion = perezoso(() =>
  crearServicioAutenticacion({
    usuarios: nucleo.repositorioUsuario(),
    cuentas: nucleo.repositorioCuentaPaciente(),
    tokens: nucleo.repositorioTokenRecuperacion(),
    tokensRefresco: nucleo.repositorioTokenRefresco(),
    generador: nucleo.generadorTokens(),
    hasheador: nucleo.hasheador(),
    servicioEmail: nucleo.servicioEmail(),
    reloj: nucleo.reloj(),
    baseUrl: nucleo.urlApp(),
    nutricionistas: nucleo.repositorioNutricionista(),
    diasSesionPersistente: nucleo.DIAS_SESION_PERSISTENTE,
    limitadorLogin,
  }),
);
