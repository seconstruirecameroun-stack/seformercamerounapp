-- Les questions des leçons déjà publiées, rendues visibles à l'enfant.
--
-- L'enfant ne voit que les questions et les explications « approved ».
-- write-questions les écrit « pending », et la publication (Validation.tsx)
-- ne les approuvait pas : une leçon tirée d'une photo arrivait chez l'enfant
-- sans une seule question à jouer. La publication les approuve désormais avec
-- leur notion ; ce fichier rattrape les leçons publiées avant la correction.
--
-- Il ne touche que ce qui attend encore, dans une notion gardée d'une leçon
-- publiée. Ce que l'écriture des questions ou le parent a écarté (« rejected »)
-- le reste. Le relancer ne change rien : la seconde fois, plus rien n'attend.
--
-- Il répond par deux nombres : ce qu'il vient de rendre visible.

with questions as (
  update items i
     set status = 'approved'
    from notions n
    join lessons l on l.id = n.lesson_id
   where i.notion_id = n.id
     and i.status = 'pending'
     and n.status = 'approved'
     and l.status = 'approved'
  returning i.id
), explications as (
  update explanations x
     set status = 'approved'
    from notions n
    join lessons l on l.id = n.lesson_id
   where x.notion_id = n.id
     and x.status = 'pending'
     and n.status = 'approved'
     and l.status = 'approved'
  returning x.id
)
select (select count(*) from questions)    as questions_rendues_visibles,
       (select count(*) from explications) as explications_rendues_visibles;
