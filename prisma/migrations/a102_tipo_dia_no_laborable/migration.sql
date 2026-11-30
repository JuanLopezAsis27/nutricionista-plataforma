-- Migración 102 — Etiqueta de los días no laborables.
--
-- Cada período dice QUÉ es: un feriado, unas vacaciones o un día no laborable
-- a secas. Los tres cierran la agenda igual; el tipo es lo que se lee en el
-- calendario. El motivo sigue siendo el texto libre que lo precisa («Navidad»).
--
-- Los que ya estaban cargados quedan como NO_LABORABLE, que es lo que decían
-- hasta acá. El default se saca después: solo servía para esas filas, y
-- dejarlo haría que un alta que se olvide del tipo guarde uno que nadie eligió.

CREATE TYPE "TipoDiaNoLaborable" AS ENUM ('NO_LABORABLE', 'FERIADO', 'VACACIONES');

ALTER TABLE "dias_no_laborables"
  ADD COLUMN "tipo" "TipoDiaNoLaborable" NOT NULL DEFAULT 'NO_LABORABLE';

ALTER TABLE "dias_no_laborables"
  ALTER COLUMN "tipo" DROP DEFAULT;
