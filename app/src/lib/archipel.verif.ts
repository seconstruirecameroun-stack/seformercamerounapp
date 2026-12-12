import { defiDesFreres, fetesAMontrer, ilotsDeLArchipel, ilotsDuMois, lanternesDesTerres, paroleDHabitant, paroleDuFrere, texteDuDefi, tresorsGagnes } from './archipel';

let fautes = 0;
const ok = (nom: string, v: boolean) => {
  if (!v) fautes++;
  console.log((v ? '  ok     ' : '  FAUX   ') + nom);
};

const L = (o: Record<string, unknown>) => ({
  id: String(o.id), title: String(o.title ?? o.id), matiere: (o.matiere as string) ?? 'Mathématiques', date: (o.date as string) ?? '2026-11-10',
  etape: 1, etapeTerminee: false, etapeFaites: 0, etapeTotal: 4, validee: false, validationPerdue: false, seriesTenues: 0, seriesTotal: 1, ...o,
});

const lecons = [
  L({ id: 'm1', date: '2026-11-03', validee: true }),
  L({ id: 'm2', date: '2026-11-20' }),
  L({ id: 'h1', matiere: 'Histoire-Géographie', date: '2026-11-30', validee: true }),
  L({ id: 'h2', matiere: 'Histoire-Géographie', date: '2026-11-12', validee: true }),
  L({ id: 'oct', date: '2026-10-15' }),
  L({ id: 'vide', date: '2026-11-15', etapeTotal: 0 }),
  L({ id: 'tp', matiere: 'Travaux pratiques', date: '2026-11-05' }),
];
const ilots = ilotsDuMois(lecons, '2026-11');

ok('un îlot par matière de novembre', ilots.map((i) => i.matiere).sort().join(',') === 'Histoire-Géographie,Mathématiques,Travaux pratiques');
ok('octobre et les leçons sans question restent dehors', !ilots.some((i) => i.lecons.some((l) => l.id === 'oct' || l.id === 'vide')));
ok('les moins avancés d’abord, les complets à la fin', ilots[ilots.length - 1].matiere === 'Histoire-Géographie' && ilots[0].matiere === 'Travaux pratiques');
const maths = ilots.find((i) => i.matiere === 'Mathématiques')!;
ok('les lanternes comptent les leçons validées', maths.allumees === 1 && maths.lecons.length === 2 && !maths.complet);
ok('la prochaine leçon est celle qui reste', maths.prochaine?.id === 'm2');
ok('l’habitant suit le pouvoir', maths.habitant.nom === 'Mama Ngo' && ilots.find((i) => i.matiere === 'Travaux pratiques')!.habitant.nom === 'Capitaine Tala');
ok('les leçons suivent l’ordre des cours', ilots.find((i) => i.matiere === 'Histoire-Géographie')!.lecons.map((l) => l.id).join(',') === 'h2,h1');
ok('l’habitant nomme la leçon à faire', paroleDHabitant(maths).includes('« m2 »'));
ok('l’habitant d’un îlot complet offre son trésor', paroleDHabitant(ilots.find((i) => i.complet)!).includes('statue'));

const d = defiDesFreres(7, 4);
ok('le défi additionne', d.ensemble === 11 && d.paliers === 2 && d.prochainPalier === 15 && d.manque === 4);
ok('les trésors : îlots complets + paliers', tresorsGagnes(ilots, d.paliers).map((t) => t.emoji).join('') === '🗿🎆🌳');
ok('le frère parle du défi', paroleDuFrere('KLEIN', 4, 9, d).includes('encore 4'));

// Le message ne tourne plus en rond : après un palier, il compte les fêtes gagnées.
const avant = texteDuDefi(defiDesFreres(2, 1));
ok('avant la première fête : la promesse', avant.startsWith('Encore 2 lanternes') && avant.includes('la fête sur vos deux îles'));
const pile = texteDuDefi(defiDesFreres(10, 20, 60));
ok('pile sur un palier : les fêtes gagnées et la suivante', pile.includes('Déjà 6 fêtes gagnées') && pile.includes('Prochaine fête à 35 lanternes : encore 5'));
ok('le frère dit « nos » îles', texteDuDefi(defiDesFreres(1, 1), 'on').includes('nos deux îles'));
const presque = defiDesFreres(10, 20, 33);
ok('plus assez de lanternes pour une fête : on ne la promet pas', presque.fini && texteDuDefi(presque).includes('Il reste 3 lanternes') && !texteDuDefi(presque).includes('Prochaine fête'));
const tout = defiDesFreres(13, 20, 33);
ok('tout est allumé : bravo', tout.fini && texteDuDefi(tout).includes('Toutes les lanternes sont allumées'));
ok('sans total connu, le défi reste ouvert', !defiDesFreres(10, 20).fini);

// La fête se montre une fois par palier.
ok('jamais vue : toutes les fêtes gagnées se montrent', fetesAMontrer(6, undefined, '2026-11').join() === '1,2,3,4,5,6');
ok('déjà vues : rien', fetesAMontrer(6, { mois: '2026-11', n: 6 }, '2026-11').length === 0);
ok('une nouvelle : elle seule', fetesAMontrer(7, { mois: '2026-11', n: 6 }, '2026-11').join() === '7');
ok('une lanterne éteinte puis rallumée ne refait pas la fête', fetesAMontrer(5, { mois: '2026-11', n: 6 }, '2026-11').length === 0);
ok('un autre mois repart de zéro', fetesAMontrer(1, { mois: '2026-11', n: 6 }, '2026-12').join() === '1');

// Décembre s'ajoute à novembre, sans rien reprendre.
const deux = [
  ...lecons,
  L({ id: 'd1', date: '2026-12-02', validee: true }),
  L({ id: 'd2', matiere: 'Histoire-Géographie', date: '2026-12-03' }),
  L({ id: 'jan', date: '2027-01-05' }),
];
const seul = ilotsDeLArchipel(lecons, '2026-11-30');
const avec = ilotsDeLArchipel(deux, '2026-12-12');
ok('décembre d’abord, puis novembre ; octobre et janvier dehors', avec.map((i) => i.mois.slice(5)).join() === '12,12,11,11,11');
ok('les îlots de novembre ne changent pas', JSON.stringify(avec.filter((i) => i.mois === '2026-11')) === JSON.stringify(seul));
const cles = (i: typeof avec) => tresorsGagnes(i, 1).map((t) => t.cle);
ok('les trésors de novembre gardent leur clé, décembre en ajoute', cles(seul).join() === 'statue,feu-1' && cles(avec).join() === 'etal-2026-12,statue,feu-1');
ok('le trésor de décembre porte son mois', tresorsGagnes(avec, 0)[0].nom === 'l’étal du marché de décembre');
ok('de nouveaux cours n’endorment pas une terre', lanternesDesTerres(avec) === lanternesDesTerres(seul));
ok('sans cours de novembre, les terres comptent décembre', lanternesDesTerres(ilotsDeLArchipel(deux.slice(-3), '2026-12-12')) === 2);

console.log(fautes ? `\n${fautes} faute(s).` : '\nArchipel : tout est juste.');
if (fautes) throw new Error(`${fautes} faute(s)`);
