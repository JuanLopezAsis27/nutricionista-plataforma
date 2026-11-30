-- Migración 101 — Feriados y días no laborables.
--
-- La agenda de un establecimiento dice qué días de la SEMANA se atiende
-- (`diasAtencion`). Faltaba poder decir «el martes 8 de diciembre no, aunque
-- los martes atienda»: un feriado, unas vacaciones, un congreso.
--
--   * Es un PERÍODO (`desde`–`hasta`, inclusive los dos) y no una fila por
--     día: unas vacaciones de quince días son una sola cosa que se carga y se
--     saca una vez. Un feriado suelto es un período de un día.
--   * `establecimientoId` NULL = todos los consultorios, que es lo que es un
--     feriado. Con valor, solo cierra esa sede (la otra sigue atendiendo).
--   * No toca los turnos ya dados en esas fechas: cancelarlos o moverlos es
--     una decisión del profesional, turno por turno.
--
-- FK a `establecimientos` con CASCADE: las sedes se archivan y no se borran,
-- pero si alguna vez una se borra, un cierre de un lugar que no existe no
-- significa nada.

CREATE TABLE "dias_no_laborables" (
    "id" TEXT NOT NULL,
    "nutricionistaId" TEXT NOT NULL,
    "establecimientoId" TEXT,
    "desde" DATE NOT NULL,
    "hasta" DATE NOT NULL,
    "motivo" TEXT,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "dias_no_laborables_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "dias_no_laborables_periodo_valido" CHECK ("hasta" >= "desde")
);

-- El mismo período no se carga dos veces para el mismo alcance. NULLS NOT
-- DISTINCT porque «todos los consultorios» es un NULL: sin eso, Postgres
-- dejaría cargar el mismo feriado las veces que se quiera. Dos períodos que
-- se PISAN sí conviven (un feriado adentro de las vacaciones).
CREATE UNIQUE INDEX "dias_no_laborables_periodo_uk"
  ON "dias_no_laborables" ("nutricionistaId", "establecimientoId", "desde", "hasta")
  NULLS NOT DISTINCT;

CREATE INDEX "dias_no_laborables_nutricionistaId_hasta_idx"
  ON "dias_no_laborables" ("nutricionistaId", "hasta");

ALTER TABLE "dias_no_laborables"
  ADD CONSTRAINT "dias_no_laborables_nutricionistaId_fkey"
  FOREIGN KEY ("nutricionistaId") REFERENCES "nutricionistas"("id")
  ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "dias_no_laborables"
  ADD CONSTRAINT "dias_no_laborables_establecimientoId_fkey"
  FOREIGN KEY ("establecimientoId") REFERENCES "establecimientos"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;
