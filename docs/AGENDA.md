# Agenda del establecimiento

Qué días y a qué horas se pueden dar turnos, y por qué esa regla vive donde
vive.

> **La agenda es del LUGAR, no del consultorio.** Hasta la migración 49 estos
> campos vivían en `ConfiguracionConsultorio`, uno por profesional. Con dos
> sedes eso no alcanza: "lunes y miércoles en el centro, martes y jueves en el
> barrio" necesita una agenda por establecimiento. La regla y su semántica no
> cambiaron; cambió de quién es. Ver `docs/ESTABLECIMIENTOS.md`.

## El problema que resuelve

Configuración → Turnos siempre dejó elegir **días de atención** y **horario de
atención**. Hasta esta iteración, ninguno de los dos hacía nada:

- el selector de hora del alta de turno **sí** usaba `atencionHoraDesde/Hasta`
  para armar la lista de franjas, pero solo apagaba las horas que ya habían
  pasado;
- `diasAtencion` no lo leía **nadie**: se podía guardar "atiendo lunes a
  viernes" y seguir agendando un domingo;
- nada miraba si la franja ya estaba **ocupada** por otro turno. El choque se
  descubría al apretar "Agendar", cuando el dominio devolvía
  `ErrorTurnoConflicto`.

El resultado práctico era una configuración decorativa y un formulario que
ofrecía horarios que iba a rechazar.

## Dónde está la regla

En el **dominio**, en un solo lugar, y la pantalla la anticipa.

```
Establecimiento.atiendeEl(fecha)         ← ¿se atiende ese día EN ESA SEDE?
Establecimiento.admiteHorario(hora, min) ← ¿entra completo en su horario?
        ↑
dominio/servicios/agendaConsultorio.ts
  verificarDentroDeLaAgenda(establecimiento, { fecha, hora, duracionMinutos },
                            diasNoLaborables)   ← los que tocan esa fecha
        ↑                        ↑
   AgendarTurno          ReprogramarTurno
   (sede resuelta)       (sede donde QUEDA el turno)
        ↑                        ↑
        └── src/lib/agenda.ts (franjasDelDia) → FormularioTurno / FormularioReprogramar
```

`verificarDentroDeLaAgenda` recibe la **entidad ya resuelta**, no un
repositorio: quién decide en qué sede cae el turno es el caso de uso —la
elegida, o la principal— y acá solo se la compara. Es también lo que la volvió
síncrona.

`src/lib/agenda.ts` **no** es la regla: es su anticipo en pantalla. Apaga de
antemano las opciones que el servidor iba a rechazar. El servidor las rechaza
igual: el router tRPC es un entry point propio y una validación de UI no lo
cubre.

**Los dos casos de uso comparten la función a propósito.** Mientras la regla
estuvo solo en el alta, reprogramar era la puerta de atrás para dejar un turno
un domingo. Duplicarla en los dos deja que uno se olvide al cambiarla.

## Las cuatro reglas

### 1. Día de atención

`diasAtencion` es un array de `0..6` (0 = domingo), **por establecimiento**. Se lee **en UTC**
(`fecha.getUTCDay()`), no en el huso del navegador ni del servidor: `Turno.fecha`
es un `DATE` de Postgres y llega como medianoche UTC. Con `getDay()`, en
cualquier zona al oeste de Greenwich —la nuestra— un turno del lunes se leería
como domingo y quedaría rechazado.

**La lista vacía significa "sin restricción", no "no atiende nunca."** Un
consultorio que todavía no configuró su agenda tiene que poder agendar, y
vaciar el campo no puede ser la forma de bloquearse a sí mismo.

### 2. Feriados y días no laborables

`diasAtencion` habla de días de la SEMANA; `DiaNoLaborable` (migración 101)
habla de **fechas**, y le gana: «los martes se atiende, el martes 8 de
diciembre no». También cierra una sede sin restricción de días.

- **Es un período inclusivo** (`desde`–`hasta`), no una fila por día: unas
  vacaciones se cargan y se sacan de una vez. Un feriado es un período de un
  día. Hasta un año, para frenar un año mal tipeado.
- **Lleva una etiqueta** (`TipoDiaNoLaborable`, migración 102): `NO_LABORABLE`,
  `FERIADO` o `VACACIONES`. Es lo que se LEE, no una regla: los tres cierran lo
  mismo. El `motivo` sigue aparte y la precisa, y los dos juntos son el
  `rotulo` de la entidad —«Feriado (Navidad)»—, que es lo que muestran el
  calendario, los formularios y el error. Es obligatoria y sin default en la
  base: un alta que se la olvide falla en vez de guardar una que nadie eligió.
- **`establecimientoId` null = todos los consultorios**, que es lo que es un
  feriado. Con valor cierra solo esa sede. Cuál cierra cuál lo decide la
  entidad (`cierra`), no la consulta.
- **No toca los turnos ya dados.** Cancelar le avisa al paciente y lo saca del
  calendario sincronizado; no puede pasar como efecto secundario de marcar un
  feriado. La pantalla dice cuántos hay, antes de marcar y después en la
  lista, y el profesional los reprograma o los cancela.
- **No se edita**: se quita y se vuelve a cargar, también para cambiarle la
  etiqueta.
- El mismo período con el mismo alcance no se carga dos veces, ni con otra
  etiqueta (lo dice
  `CrearDiaNoLaborable`; en la base, un único `NULLS NOT DISTINCT`, porque
  «todos» es un NULL). Dos que se PISAN sí conviven: un feriado adentro de las
  vacaciones.
- No hay una lista de feriados nacionales precargada: los marca el profesional.

`verificarDentroDeLaAgenda` los recibe como **parámetro obligatorio**, ya
leídos (`listarQueCubren(fecha)`): un camino nuevo que agende sin leerlos no
compila. Lo mismo del lado de la pantalla: `esDiaDeAtencion` y
`proximoDiaDeAtencion` exigen una `AgendaConCierres`, que se arma con
`useSedesConCierres`; con la sede pelada contestarían que un feriado se
atiende.

### 3. Horario de atención

Se mira el **fin** del turno, no solo el inicio: una consulta de 30 minutos que
arranca a la hora de cierre no es un turno válido, es media hora después de
cerrar. Por eso `admiteHorario` recibe la duración.

Consecuencia visible: con atención hasta las 20:00 y consultas de 30 minutos,
la última franja ofrecida es **19:30**, no 20:00 como antes. Y si el profesional
cambia la duración a 60 minutos, la lista se recorta sola.

Sin horario configurado (ambos `null`) no hay restricción.

### 4. Franja ocupada

Solo en la pantalla, porque el dominio ya la tenía: `AgendarTurno` compara con
`Turno.seSolapaCon` y lanza `ErrorTurnoConflicto`. Lo que faltaba era mostrarlo
antes. `franjasDelDia` pide los turnos del día elegido y apaga las franjas que
pisan uno existente, con la misma regla que el dominio:

- los turnos **CANCELADOS no ocupan** (cancelar libera el horario);
- al reprogramar, el turno propio se excluye (`excluirTurnoId`): moverlo quince
  minutos no puede chocar consigo mismo.

## Lo que ve el profesional

En el desplegable de hora cada franja apagada dice por qué:

| Motivo    | Etiqueta           | Qué pasó                               |
| --------- | ------------------ | -------------------------------------- |
| `ocupado` | «ocupado»          | ya hay un turno ahí                    |
| `pasado`  | «ya pasó»          | la hora se fue (solo aplica si es hoy) |
| `cierra`  | «fuera de horario» | la consulta no termina antes de cerrar |

Además:

- el formulario **abre en el próximo día de atención**
  (`proximoDiaDeAtencion`), no en un día cerrado donde nada se puede agendar.
  Busca hasta un año: dos semanas alcanzaban con días de la semana solos, pero
  unas vacaciones de un mes la dejaban corta;
- si el profesional elige a mano un día cerrado, `AvisoDiaCerrado` dice por qué
  —el rótulo del día no laborable, o la lista de días que sí atiende— y el
  botón de agendar se apaga;
- si cambia el día o la duración y la hora elegida deja de estar disponible, se
  reubica sola en la primera libre. Sin eso el formulario se enviaría con una
  hora que el servidor va a rechazar.

## Errores

`ErrorTurnoFueraDeAtencion` (código `VALIDACION`) es distinto de
`ErrorTurnoConflicto` (código `CONFLICTO`) a propósito: no choca con otro turno,
contradice la configuración del propio consultorio. El mensaje dice cuál de las
dos reglas se rompió y dónde se cambia.

## Al tocar esto

- Una regla nueva de agenda va en `agendaConsultorio.ts` y en
  `Establecimiento`, **no** en un caso de uso: si entra en uno solo, el otro
  camino queda abierto.
- La pantalla y el servidor tienen que resolver **la misma sede**, o el
  formulario ofrece horarios que el servidor rechaza. Por eso
  `ObtenerEstablecimientoVigente` (que consume `establecimientos.vigente`)
  repite exactamente el fallback de `AgendarTurno`.
- El espejo de pantalla vive en `src/lib/agenda.ts` y tiene sus propios tests
  (`src/lib/agenda.test.ts`). Si cambia la regla del dominio, hay que cambiar
  las dos —son dos capas, no una duplicación por descuido— y los tests de
  `agenda.test.ts` están escritos para que la diferencia se note.
- Todo lo que compare días de la semana usa **UTC**. Ya se explicó arriba por
  qué; es el error que este módulo tiene más a mano.
