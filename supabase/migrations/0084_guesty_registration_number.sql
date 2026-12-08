-- Onglet DATA : numéro d'enregistrement (meublé de tourisme) — champ
-- standard Guesty, lu en lecture seule comme le coût du ménage.

alter table property_data add column guesty_registration_number text;
