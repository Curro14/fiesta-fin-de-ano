-- Invitados que no pagan (por ejemplo, el DJ): tienen entrada pero no cuentan en lo recaudado
ALTER TABLE inscripciones ADD COLUMN gratis INTEGER NOT NULL DEFAULT 0;
