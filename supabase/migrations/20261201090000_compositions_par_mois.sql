-- Se Former Cameroun — les compositions rangées par mois et par matière.
--
-- À l-école, on compose chaque mois, une matière à la fois, puis vient le
-- bulletin. Le parent donne donc les compositions du mois d-un coup, une
-- épreuve par matière, et l-enfant les retrouve rangées ainsi.
--
-- Le mois et la matière sont ÉCRITS, pas déduits : on prépare parfois la
-- composition de décembre le 30 novembre, et une épreuve peut porter sur des
-- leçons de plusieurs mois. Les deux colonnes restent vides pour les
-- compositions données avant ce changement : l-application les range au mois
-- de leur création, sous leur titre. Aucune note déjà rendue ne bouge.

alter table compositions add column if not exists mois date;
alter table compositions add column if not exists matiere text;

-- Le mois est toujours un premier du mois.
alter table compositions drop constraint if exists composition_mois_premier;
alter table compositions add constraint composition_mois_premier
  check (mois is null or extract(day from mois) = 1);

create index if not exists compositions_enfant_mois on compositions (child_id, mois);
