# Calendario de turnos

La pantalla `/dashboard/turnos`, vista **Calendario**: el mes en chico al
costado y el detalle de 7 días con sus horas.

## El problema que resuelve

La vista anterior era una grilla mensual. Cada día era una casilla de alto fijo
y cada turno, una línea de texto adentro (`09:30 Juan Pérez`); clickear el día
abría un diálogo con la lista de turnos de esa jornada.

Lo que ese formato no muestra es justamente lo que se le pregunta a una agenda:

- **Cuándo, dentro del día.** Dos turnos a las 09:00 y a las 18:00 se veían
  como dos renglones pegados. Los huecos de la jornada —el dato con el que se
  decide dónde entra un paciente nuevo— no existían en pantalla.
- **Cuánto dura.** `duracionMinutos` no se dibujaba en ninguna parte. Una
  consulta de 90 minutos y una de 15 ocupaban el mismo renglón.
- Con más de tres turnos, la casilla hacía scroll interno y el resto quedaba
  escondido sin ningún indicio.

Y el detalle de un turno exigía dos clicks y un diálogo modal que tapaba el
calendario entero: para comparar dos turnos había que abrir, leer, cerrar y
volver a abrir.

## Cómo está armado

```
CalendarioTurnos          ← ancla de la ventana, mes del mini calendario, reloj
├── MiniMes               ← el mes completo; mueve la ventana
└── GrillaSemanal         ← columnas de día × filas de hora
    └── ColumnaDia
        ├── franjas       ← huecos clickeables (lib/agenda.franjasDelDia)
        ├── bloques       ← los turnos, ubicados por lib/calendarioSemanal
        │   └── Popover → DetalleTurno
        └── línea de "ahora"
```

La geometría vive en `src/lib/calendarioSemanal.ts`, fuera de los componentes:
es lo único de la pantalla que se puede probar sin montar nada
(`calendarioSemanal.test.ts`).

### La ventana es de 7 días rodantes, no una semana calendario

Arranca en el día anclado —hoy, por defecto— y sigue seis días más. La pregunta
del profesional es «qué viene ahora»: un viernes a la tarde, una semana
calendario mostraría dos días útiles y el resto vacío hacia atrás.

Navegación con dos velocidades, a propósito:

- las flechas de arriba corren la ventana de a 7 días;
- el mini mes salta a cualquier día —de este mes o de otro— y lo pone como
  primer día del detalle. El punto debajo del número dice qué días tienen
  turnos, así que el salto no es a ciegas.

### La escala

`altoDeHora(horas)` es la única fuente de escala: la posición de un turno, su
alto, el de las franjas y la línea de «ahora» se derivan de ella. Un turno de
30 minutos mide exactamente la mitad que uno de una hora, así que la lectura
visual no puede mentir sobre la duración.

**La escala se adapta al rango visible.** Era fija en 56 px, pensada para una
jornada de 8–12 horas: un consultorio que atiende de 15 a 18 dibujaba tres
franjas chiquitas arriba de todo y dejaba dos tercios de la pantalla en blanco,
con los turnos apretados justo donde más lugar sobraba. Ahora la hora se estira
hasta llenar `ALTO_UTIL` (620 px, el `max-h-[65vh]` del cuerpo traducido a un
número), entre un piso de 56 px y un techo de 132 px:

| Rango visible | px por hora | Alto de la grilla |
| ------------- | ----------- | ----------------- |
| 3 h           | 132 (techo) | 396 px            |
| 6 h           | 103         | 620 px            |
| 10 h          | 62          | 620 px            |
| 12 h o más    | 56 (piso)   | scrollea          |

Los dos límites existen por lo mismo: por debajo de 56 px un turno de 15
minutos deja de ser clickeable, y sin techo dos horas de atención dejarían el
turno de las 15 a media pantalla del de las 16 —la grilla se leería peor, no
mejor—.

Lo que se estira es **la hora, no cada bloque**: es lo que mantiene el
invariante de la mitad/el doble con cualquier rango, y hay un test que lo fija.
La constante `ALTO_UTIL` no se mide del DOM a propósito: así la escala sale
igual en el servidor que en el cliente y no hay un salto de layout al hidratar.

El rango de horas **arranca en el horario de atención y se estira** para que
entre cualquier turno que caiga afuera. Los hay: uno cargado antes de acotar el
horario, o una consulta que se pasa del cierre. Recortarlos los haría
desaparecer de la pantalla sin ningún aviso, que es la peor forma de perder un
turno.

### Turnos que se pisan

`repartirCarriles` agrupa los turnos de un día en cadenas de solapamiento y les
reparte el ancho de la columna. No debería haber cruces —el dominio los
impide—, pero un turno CANCELADO libera el horario y **sigue mostrándose**: en
la grilla el cruce es normal, no una anomalía.

Dos detalles del reparto que se rompen callados:

- el ancho lo fija el momento más poblado de **todo el grupo**, no el de cada
  turno: si no, dos turnos encadenados por un tercero largo se dibujarían con
  anchos distintos y desalineados;
- un carril que dejó libre un turno ya terminado **se reutiliza**. Sin eso, un
  turno largo que abraza a cuatro cortos abriría cinco columnas de 20 % de
  ancho cada una.

### Los huecos libres salen de la misma función que el formulario

Las franjas clickeables son las que devuelve `franjasDelDia`
(`src/lib/agenda.ts`), el espejo en pantalla de la regla del dominio —ver
[AGENDA.md](AGENDA.md)—. No es duplicación: es que la grilla ofrezca
exactamente los huecos que el servidor va a aceptar.

Salen de ahí y no de una rejilla propia cada `turnoPasoMinutos` desde el borde
de la grilla porque **el horario de atención no tiene por qué arrancar en hora
en punto**: con apertura 08:15 y paso 30, una rejilla propia caería siempre
entre franjas y no habría un solo hueco clickeable.

Clickear un hueco abre el alta con ese día y esa hora ya elegidos. `horaInicial`
es una **preferencia, no una imposición**: si para cuando el diálogo termina de
cargar la franja dejó de estar libre, el formulario la reubica en la primera
disponible, igual que si se la hubiera elegido a mano.

**Con varias sedes a la vista los huecos dependen de si el día tiene dueño.**
Un hueco significa "acá se puede agendar", y en general eso depende de en cuál
de las sedes se pregunte. La excepción: cuando todas comparten horario y
duración y sus días no se pisan, el día YA dice el consultorio y el hueco
vuelve a ser clickeable —el formulario se abre con esa sede puesta—. Lo resuelve
`sedePorDiaDeLaSemana`; ver [ESTABLECIMIENTOS.md](ESTABLECIMIENTOS.md).

### Varias sedes en la misma grilla

El selector de establecimiento de la barra decide qué se ve, y su valor por
defecto es **todos juntos**: el profesional no puede estar en dos lugares a la
vez, así que su semana es una sola agenda.

- La ventana horaria y los días son la **unión** de las sedes visibles
  (`agendaUnificada`), nunca la intersección: recortar escondería turnos.
- El relleno del globo sigue diciendo el **estado**; el filo izquierdo lleva el
  color del **establecimiento**, con su leyenda al costado. Dos datos, dos
  lugares del mismo globo.
- Con una sola sede elegida la grilla se comporta exactamente como antes,
  huecos clickeables incluidos.
- Las franjas de un día se calculan con la agenda de la sede DUEÑA de ese día,
  no con la unión: su paso y su duración. Por eso el paso puede diferir entre
  sedes sin romper nada.

### El globo de detalle

Clickear un turno abre su ficha en un `Popover` anclado al bloque —cerca de
donde se hizo el click, como en Google Calendar—. El calendario queda visible
detrás: se puede abrir un turno, leerlo, cerrarlo y abrir otro sin perder de
vista la semana.

**Todo se resuelve adentro del globo** (`DetalleTurno`): las transiciones de
estado son botones en vez de un desplegable, el borrado confirma en dos pasos
en el mismo lugar y el cobro se edita en línea. La razón es de comportamiento,
no estética: cada desplegable, diálogo o popover anidado es una superficie
flotante aparte, y al abrirla el navegador la cuenta como un click «afuera» del
globo, que se cierra.

La única acción que sale del globo es **reprogramar**: necesita la grilla de
franjas libres del día completo y no entra. El globo se cierra y el diálogo lo
abre la pantalla.

### La línea de «ahora»

Se lee con `useSyncExternalStore` y no con un estado que un efecto rellena al
montar: el reloj es un sistema externo a React. La instantánea del servidor es
`null` —y por eso la línea no aparece en el HTML inicial—, porque la hora del
servidor y la del navegador no tienen por qué coincidir y la línea quedaría
pintada en otro lugar del que le corresponde.

Se consulta cada 15 s y no cada 60: un intervalo de un minuto no está alineado
con el cambio de minuto del reloj y la línea llegaría a atrasarse casi un
minuto entero. React solo vuelve a renderizar cuando el texto cambia, así que
el costo real sigue siendo un render por minuto.

## La vista de lista

Sigue existiendo, con la tabla, los filtros por estado, por fecha y por
establecimiento —una columna nueva dice de qué sede es cada turno— y las mismas
acciones. El Excel se descarga con los mismos filtros que la pantalla tenga
puestos. Es la que sirve para buscar («¿qué turnos tiene este estado?»),
mientras que el calendario sirve para mirar la agenda. El calendario es la
vista por defecto.

## Al tocar esto

- La geometría va en `src/lib/calendarioSemanal.ts`, con su test. Un turno mal
  ubicado no tira error: tapa a otro.
- La escala sale SIEMPRE de `altoDeHora`, nunca de un número escrito en el
  componente: si el alto de las franjas y el de los bloques dejan de salir del
  mismo lugar, la grilla miente sobre la duración y nada falla.
- Los huecos ofrecidos salen de `franjasDelDia`, nunca de una rejilla propia:
  ver arriba por qué.
- La agenda que gobierna la grilla llega por props (`agenda: AgendaVigente`).
  La grilla NO sabe si es de una sede o la unión de varias: eso lo decide
  `CalendarioTurnos`, y así se la puede probar con una agenda cualquiera.
- De quién es cada día también llega por props (`sedeDelDia`). La grilla no
  conoce la regla de las tres condiciones: solo sabe que sin dueño no hay
  huecos.
- Los días de la semana se leen **en UTC** (`getUTCDay()`), como en todo el
  módulo de turnos: `Turno.fecha` es un `DATE` que llega como medianoche UTC.
- El globo no puede contener otra superficie flotante. Lo que necesite una,
  se abre desde la pantalla, como reprogramar.
- El nombre del paciente viaja EN el turno (`pacienteNombre`, lo resuelve
  `ServicioTurno` por id, archivados incluidos). Nunca armarlo en la pantalla
  con un listado de pacientes: así estuvo, con la primera página (100, solo
  vigentes), y en producción los turnos del paciente 101 —o de uno archivado—
  salían como "Paciente" aunque el enlace llevara a la ficha correcta. No falla
  nada: aparece solo cuando el consultorio pasa los cien pacientes.

## La vista Lista: un día por vez y selección múltiple

La vista **Lista** (`componentes/turnos/ListaTurnos.tsx`) era la agenda entera
en una tabla con un input de fecha suelto. Para cerrar el día —marcar quién
vino y quién pagó— había que buscar el día a mano y tocar los turnos de a uno.

### Por día, con el mismo mini mes

- Arranca en **hoy** y muestra un día por vez, con el `MiniMes` del calendario
  al costado (el punto dice qué días tienen turnos). «Todos los días» vuelve a
  la tabla completa, con la columna Fecha, que con un día elegido se oculta.
- Las flechas saltan al día de **atención** anterior o siguiente según la
  agenda de la sede elegida, o la unión de todas (`agendaUnificada`, la misma
  que gobierna la grilla). En el mini mes los días sin atención salen
  apagados (`esDiaDeAtencion`, prop opcional de `MiniMes`), pero siguen siendo
  clickeables: un turno viejo pudo quedar en un día que hoy está cerrado.
- **El día se recorta en el navegador**, sobre la MISMA consulta que usa el
  calendario (sede y estado sí los filtra el servidor). El mini mes necesita
  los turnos de todos los días para sus puntos, y compartiendo la consulta
  cambiar de vista no vuelve a pedir nada. El Excel sigue exportando lo que se
  ve: con un día elegido manda `fecha`.
- El encabezado suma cobrado y por cobrar de lo visible; los cancelados no
  suman.

### Acciones en lote

Tildando turnos aparece `AccionesLoteTurnos`: cambiar estado (confirmar,
completar, cancelar —con confirmación—), cobro (precio y/o pago) y «Marcar
pagados». Del lado del servidor son `turnos.actualizarEstadoLote` y
`turnos.registrarCobroLote`.

- **Componen el caso de uso individual**, turno por turno
  (`ActualizarEstadoTurnosEnLote` → `ActualizarEstadoTurno`,
  `RegistrarCobroTurnosEnLote` → `RegistrarCobroTurno`). La máquina de estados
  y la regla «no se marca pagado sin precio» son UNA sola; un camino en lote
  con reglas propias terminaría dejando pasar lo que el individual rechaza.
- **No es todo-o-nada** (`aplicarEnLote`, `casos-de-uso/turnos/resultadoLote.ts`):
  lo que el dominio rechaza (un PENDIENTE no pasa directo a COMPLETADO, un turno
  sin precio no se marca pagado) queda como estaba y vuelve en `omitidos` con
  el motivo; el aviso los nombra y quedan tildados para revisarlos. Solo se
  atrapa `ErrorDominio`: un error de base sigue llegando al monitor.
- **En el cobro, lo ausente no se toca.** «Marcar pagados» manda solo
  `pagado` y respeta el precio de cada turno; poner un precio no le borra el
  pago a nadie. Dejar el precio vacío (sin cargo) le saca también el pago si
  no se dijo nada del pago, porque «pagado sin precio» es justo lo que la
  entidad prohíbe.
- Cancelar en lote saca los turnos del calendario sincronizado
  (`sincronizador.alCancelar`), igual que el botón de cancelar de un turno.
- La selección se recorta a lo visible: cambiar de día o de filtro no deja
  tildado algo que la acción tocaría a ciegas.

## Volver a ocupar el horario de un turno cancelado

Un turno CANCELADO libera su horario —`AgendarTurno` y `ReprogramarTurno` no
lo cuentan para el solapamiento, y el EXCLUDE `turnos_sin_solapamiento` tiene
`WHERE estado <> 'CANCELADO'`—, pero se queda en la agenda: que alguien no vino
es información clínica y de cobranza, y borrarlo es otra cosa
(`EliminarTurno`). El servidor siempre aceptó un turno nuevo encima; lo que
faltaba era la pantalla: el globo del cancelado tapa la franja y no quedaba
hueco que clickear. La única salida era borrarlo, que es justo perder la
trazabilidad.

El detalle del turno cancelado ofrece **«Agendar otro turno a las HH:mm»**,
que abre el alta con ese día, esa hora y la sede del cancelado
(`onAgendarEnSuHorario` de `DetalleTurno`). Lo decide `horarioReocupable` en
`GrillaSemanal`, que es la que ve el día entero: solo si está cancelado, si
ningún turno vigente volvió a ocupar ese horario y si todavía no empezó. Una
vez agendado, el nuevo y el cancelado se dibujan lado a lado
(`repartirCarriles` ya contemplaba ese cruce).

Dos cosas que hicieron que el alta abriera en «la primera hora libre» en vez de
en la del cancelado:

- **La copia vieja de la caché.** `FormularioTurno` pide los turnos del día y
  reubica la hora si la pedida no está libre. Si esa consulta ya estaba en
  caché (se había agendado antes en ese día), React Query mostraba la copia
  vieja mientras la volvía a pedir, y ahí el cancelado seguía PENDIENTE y
  ocupando la franja. Por eso la reubicación espera también al refresco
  (`franjasSinConfirmar`, por `isFetching`), no solo a la primera carga. El
  selector de hora no se apaga por eso.
- **La duración.** El alta usaba la duración por defecto de la sede; si era
  más larga que la del cancelado y había un turno pegado, el hueco no
  alcanzaba. El calendario manda ahora la duración del cancelado
  (`duracionInicial` del formulario).

## Deshacer un completado y borrar un cancelado

Dos arreglos al mismo tipo de problema: el globo hacía fácil equivocarse y
difícil volver atrás.

### Un completado vuelve a confirmado

«Completado» es un botón al lado de «Cancelado», y se tocaba sin querer.
COMPLETADO era un estado final, así que una consulta que no pasó quedaba
contada como atendida (asistencia, estadísticas) sin forma de corregirla.

Ahora la máquina de estados admite **COMPLETADO → CONFIRMADO** y nada más: no
a PENDIENTE —para completarlo tuvo que estar confirmado— ni a CANCELADO —si en
realidad no vino, se vuelve a confirmado y desde ahí se cancela—. No hay nada
que deshacer al volver: completar no dispara nada, y la asistencia y las
estadísticas leen el estado. El botón dice **«Volver a confirmado»**
(`etiquetaTransicionTurno`, `lib/formato.ts`): un «Confirmado» suelto al lado
de la etiqueta «Completado» no se entendía. Vale también para el lote: llevar
a «Confirmado» una selección vuelve atrás los completados que tenga.

El enlace del recordatorio NO puede hacer esa vuelta: `ConfirmarAsistenciaTurno`
solo acepta un PENDIENTE, así que un enlace viejo no reabre una consulta ya
atendida.

**La máquina es una sola** (`TRANSICIONES_TURNO`, exportada desde
`dominio/entidades/Turno.ts`). El globo (`DetalleTurno`) y el desplegable de la
lista (`SelectorEstado`) tenían cada uno su copia «espejo»; con tres copias,
agregar esta transición en una sola dejaba una pantalla ofreciendo menos (o
más) de lo que el servidor acepta.

### Un cancelado se borra siempre

`EliminarTurno` exigía CANCELADO **y sin cobro**, y la pantalla escondía el
tacho cuando había cobro, sin decir por qué. Como el cobro se suele cargar el
día de la consulta, desde afuera parecía que un cancelado «ya no se podía
borrar pasada cierta fecha u hora». Nunca hubo una regla de fecha: era el
cobro.

Ahora la única condición es CANCELADO. Si tiene cobro, se va con el turno y
deja de contar en los ingresos (un pagado contaba como cobrado aunque el turno
estuviera cancelado). La confirmación lo advierte con el monto
(`avisoCobroAlBorrarTurno`), en el globo y en el modal de la lista.

Borrar y volver a ocupar el horario siguen siendo dos caminos aparte: el
cancelado ofrece **«Agendar otro turno a las HH:mm»** mientras su horario no
empezó (`horarioReocupable`, ver arriba) y el borrado en cualquier momento.

## Feriados y días no laborables

La regla y sus decisiones están en [AGENDA.md](AGENDA.md); acá, cómo se marcan
y cómo se ven.

- **Se marcan desde el calendario**: con el botón «Días no laborables» o
  clickeando el **encabezado de un día** de la grilla, que abre el mismo diálogo
  (`DiasNoLaborables`) con esa fecha puesta y, si ya está marcada, con su fila
  resaltada para quitarla. Es un solo diálogo para las dos cosas.
- **Se etiquetan** al marcarlos como no laborable, feriado o vacaciones, con un
  motivo opcional. El diálogo muestra la etiqueta en cada fila.
- **Se ven** en la grilla (encabezado con el rótulo, «Feriado (Navidad)», y
  columna teñida), en el mini mes de las dos vistas (número tachado, rótulo al
  pasar el mouse) y en el encabezado de la lista. Una fecha con varias marcas
  lee todas («Vacaciones · Feriado (Año Nuevo)»); el «No laborable» a secas no
  le agrega nada a otra (`conCierres`). Un día
  no laborable no ofrece huecos, ni «Agendar otro turno a las…» en un cancelado
  (`atiendeLaSede`, que mira la sede DEL TURNO y no la unión).
- **Los turnos que ya estaban se siguen dibujando**: marcar el día no los
  cancela. El diálogo cuenta los PENDIENTE y CONFIRMADO que caen adentro
  (`turnosDelPeriodo`), sobre los turnos SIN los filtros de la pantalla: uno de
  otra sede también queda adentro.
- **Con varias sedes** la unión (`agendaUnificada`) cierra el día solo si no
  atiende NINGUNA. El cierre de una sede no cierra el día si ese día atiende la
  otra, y sí lo cierra si era la única de ese día de la semana. Cuando el cierre
  es parcial el encabezado nombra la sede («Centro: Obra», `rotuloDeCierre`).
