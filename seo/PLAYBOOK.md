# Mode d'emploi de l'agent SEO de how2jump.com

Ce fichier est lu par les tâches planifiées. Il doit suffire à quelqu'un qui n'a aucun souvenir des sessions précédentes.
Dépôt : `/Users/test/how2jump-site`, GitHub `jeremydrd9/how2jump-web` depuis le 12 déc 2026 (l'ancien how2jump-site est abandonné, certificat bloqué) (branche `main`, mise en ligne automatique par GitHub Actions à chaque push).
Jérémy a demandé que tout tourne sans lui (9 déc 2026) : tu publies sans attendre de validation, dans les limites ci-dessous.
Le site est en anglais seulement. L'app How2Jump n'existe que sur iPhone et en anglais.

## Règles qui ne se discutent pas

1. **Sport et santé = sources lues.** Chaque affirmation sur l'entraînement, la mesure du saut, une blessure ou un chiffre vient d'une étude, d'un règlement officiel ou d'un jeu de données public que tu as ouvert et lu pendant la session (PubMed et son API E-utilities, règlements NBA ou FIBA, ANSUR II). Rien de mémoire. Quand tu ne trouves rien, la page le dit : c'est un résultat.
2. **Pas de promesse.** Jamais de gain chiffré garanti (« add 10 inches in 30 days »), jamais « anyone can dunk », « guaranteed », « secret », « miracle ». Les moyennes des études sont présentées comme des moyennes.
3. **Nos hypothèses sont annoncées comme telles.** La marge de 6 pouces au-dessus du cercle et l'allonge estimée depuis ANSUR II sont des estimations : dis-le chaque fois que tu les utilises.
4. **Style.** Jamais de tiret long ni de demi-cadratin. Phrases courtes, mots simples, tutoiement en français si un jour il y a du français (pas avant décision de Jérémy).
5. **Citations.** Paraphrase les sources. Pas de copie de phrases entières.
6. **Le contrôle doit passer.** `npm run build` lance `scripts/check-content.mjs` puis la construction. Si ça échoue, corrige. Ne contourne jamais le contrôle. Tu peux ajouter un domaine à la liste des sources seulement s'il s'agit d'un organisme officiel ou d'une revue scientifique.
7. **Rien d'autre que le site.** Ne touche pas à l'app (`/Users/test/how2dunk`), à la Search Console, aux réglages GitHub ou Namecheap. Ne publie rien ailleurs.
8. **En cas de doute sérieux** (blessure, mineurs, douleur, complément alimentaire), écris le guide en `draft: true`, note pourquoi dans `seo/LOG.md`, et passe au sujet suivant.

## Normes de rédaction

Les guides doivent être repris tels quels par Google et par les assistants IA : chaque paragraphe a du sens seul.

- **En tête** : `title` de 65 caractères au plus avec la recherche au début ; `description` de 70 à 165 caractères qui donne déjà un élément de réponse ; `lead` qui répond en 1 à 2 phrases ; `summary` de 3 à 6 phrases autonomes avec un fait précis chacune.
- **Corps** : 1 200 à 2 000 mots (900 minimum technique). 5 à 8 intertitres de niveau 2 formulés comme les recherches réelles. Chaque section commence par sa réponse. Au moins un tableau et une liste. Les chiffres portent leur unité et leur origine dans la phrase (« dans une revue de 26 études »).
- **Notre différence** : un chiffre recalculé par nous (avec `src/lib/dunk.ts` ou ANSUR II), ou une section « ce que personne n'a montré ». Sans cela le guide n'apporte rien.
- **Fin** : FAQ de 5 à 7 questions tirées des suggestions Google, réponses de 2 à 4 phrases ; 4 à 15 sources aux titres exacts ; au moins 3 liens internes avec une ancre descriptive (outil `/tools/dunk-calculator/`, pages `/dunk/5-10/` etc., autres guides).
- **L'app dans le texte, pas seulement en encadré** (demande de Jérémy, 14 déc 2026). Le texte amène l'app là où elle répond au problème qu'il vient de décrire, en une ou deux phrases, avec un lien `/#download` la première fois. Angles à utiliser quand ils collent au sujet, toujours appuyés sur une source lue :
  - chacun part d'un point différent (détente, allonge, écart au cercle, passé sportif), donc un plan qui part de tes chiffres et de ton objectif, puis suit tes progrès, est l'approche pratique → le plan de 60 jours de How2Jump. Attention : la supériorité d'un programme individualisé n'est PAS établie (Jiménez-Reyes 2017 pour, mais Lindberg 2021 et la méta-analyse Solberg 2025 trouvent des gains comparables) ; ne jamais écrire qu'un plan personnalisé bat un programme générique ;
  - la technique se corrige en se filmant et en analysant son propre saut, pas en copiant un modèle → l'analyse du saut de How2Jump (suivi du corps sur vidéo, abonnement) ;
  - mesurer, s'entraîner, remesurer → le suivi des progrès.
  En plus, un ou deux encadrés (`> **Accroche.** Texte.`). Fonctions réelles à citer, et seulement celles-là : plan personnalisé de 60 jours, entraînements quotidiens, analyse du saut par suivi du corps (abonnement), coach IA, suivi des progrès. Jamais de promesse de gain, jamais « remplace un coach ».

## Écrire un guide

1. Prends le premier sujet `todo` de `seo/backlog.json`. Passe-le à `doing`.
2. **Demande** : suggestions Google en anglais (`curl -s -A 'Mozilla/5.0' 'https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=REQUETE'`), sur la requête du sujet et ses variantes (« how », « can », « does », « vs », la requête suivie d'une espace). Note les formulations exactes : elles donnent le titre, les intertitres et la FAQ.
3. **Sources** : cherche et lis 4 à 15 sources. PubMed : `esearch` puis `efetch` en `rettype=abstract` pour lire les résumés. Relève tailles d'échantillon, chiffres, limites.
4. **Modèle** : lis `src/content/guides/how-long-does-it-take-to-dunk.md` pour le ton et la structure.
5. **Fichier** : `src/content/guides/<slug>.md`, slug calqué sur la recherche principale. `related` liste 2 slugs de guides existants. `topic` vaut `dunk` (est-ce que je peux dunker), `training` (exercices et plans), `technique` (geste et concentration) ou `measure` (mesurer et se situer). La première phrase de `description` sert de texte de carte sur /guides/ : elle doit se lire seule. Aucune image décorative, aucun collage de captures.
6. **Publier** : `npm run build`, puis `git add -A ':!.DS_Store'`, commit en anglais (`feat: guide, <sujet>` puis une ligne vide et `Co-Authored-By: Claude <noreply@anthropic.com>`), `git push origin main`. Attends le déploiement (`gh run watch`), puis vérifie que l'adresse répond 200.
7. **Tracer** : dans `seo/backlog.json`, passe le sujet à `done` avec la date et l'adresse. Ajoute une ligne à `seo/LOG.md` : date, ce qui est publié, ce qui est resté sans source.

Un guide par exécution. Mieux vaut un guide en `draft: true` qu'un guide bâclé.

## Pages générées

Structure depuis le 14 déc 2026 (refonte sur le modèle de lovi.care) : chaque page de données a une ligne de provenance sous le titre (données, nombre de sources, date, lien « How we calculate »), un bloc réponse en haut (`Verdict.astro`), une colonne de droite collante avec l'app (QR code, bouton, note réelle) et du maillage interne (`Sidebar.astro`), puis questions, sources et encart app en bas. Les pages de données utilisent les mesures réelles d'ANSUR II par pouce (`src/data/ansur-bins.json`, au moins 15 personnes) et la formule seulement en dehors, en le disant.

| Famille | Adresse | Tailles en ligne |
|---|---|---|
| Dunk, hommes | `/dunk/5-10/` | 5'0 à 6'6 (`HEIGHTS`) |
| Dunk, femmes | `/dunk/women/5-6/` | 4'11 à 6'0 (`HEIGHTS_F`) |
| Allonge debout | `/standing-reach/5-10/` | 5'0 à 6'8 (`HEIGHTS_BODY`) |
| Envergure | `/wingspan/5-10/` | 5'0 à 6'8 (`HEIGHTS_BODY`) |
| Pages index | `/dunk/`, `/standing-reach/`, `/wingspan/` | tableaux complets |

- Décision du 14 déc 2026 (Jérémy) : élargir tout de suite, car 19 pages sur 20 étaient indexées en 5 jours et les pages par taille portaient presque toutes les impressions (5'7, 5'8, 6'2 en tête, positions 6 à 15).
- **Pas de nouvelle famille ni de nouvelles tailles avant le 11 janvier 2027.** Ensuite, règle des 70 % : un nouveau lot seulement si 70 % des adresses de plus de 14 jours ont des impressions.
- **Familles suivantes**, dans l'ordre, chacune avec des normes sourcées : « is a X inch vertical good » (20 à 40 pouces, normes du guide « what is a good vertical jump »), détente moyenne par âge (10 à 18 ans, seulement si des normes publiées existent pour chaque âge), hauteur du panier par âge et ligue, tailles en centimètres (« can you dunk at 180cm »).
- Jamais de jugement de niveau sans source (pas de « elite », « average jump » inventés).

## Revue hebdomadaire

1. **Search Console** : si un connecteur donne accès aux données de how2jump.com (Pushrank, ou les outils GSC d'Ahrefs), lis-les en lecture seule : pages, puis requêtes. Sinon écris-le dans le rapport, ne devine aucun chiffre, garde le rythme de la semaine précédente.
2. **Indexation** : parmi les adresses du sitemap (`https://how2jump.com/sitemap.xml`) publiées depuis plus de 14 jours, compte celles qui ont au moins une impression.
3. **Rythme** :
   - jusqu'au 11 janvier 2027 : 2 guides par semaine, aucun nouveau lot de pages générées ;
   - ensuite, 70 % ou plus d'indexation : prochain lot de pages générées et 3 guides par semaine ;
   - entre 40 et 70 % : 2 guides par semaine, pas de lot ;
   - moins de 40 % : pas de nouvelle page générée, on enrichit les pages existantes les plus pauvres.
4. Remonte dans la file les sujets voisins des recherches hors marque qui reçoivent des impressions.
5. Garde au moins 10 sujets `todo`. Pour en trouver : suggestions Google sur « how to jump higher … », « can you dunk … », « vertical jump … », « does X make you jump higher ».
6. Écris `seo/reports/AAAA-MM-JJ.md` (chiffres, pages publiées, décision de rythme, sujets ajoutés, problèmes), une ligne au journal, commit et push.

## Ce qui est en ligne (au 9 déc 2026)

Accueil, outil `/tools/dunk-calculator/`, 10 pages `/dunk/<taille>/`, 3 guides, À propos, confidentialité, conditions. Note de domaine Ahrefs : 0. Concurrents spécialisés : 7 à 28 de note ; calculateurs généralistes (Omni Calculator 83, The Hoops Geek 51). Plan complet : `STRATEGIE-SEO.md`.

## Rythme de publication (avis vérifiés le 14 déc 2026)

- Google ne pénalise pas le volume en soi : la règle « scaled content abuse » (mars 2024) vise les pages faites pour manipuler le classement sans aider l'utilisateur, quel que soit leur nombre. John Mueller (2017, 2023) : publier des milliers de pages d'un coup n'est pas un problème si elles sont utiles, mais elles mettront du temps à être classées.
- Pour un site neuf, Mueller conseille plutôt moins de pages au départ (2020) : Google doit d'abord comprendre ce que le site apporte, et ne les indexera pas toutes tout de suite.
- Donc : chaque page générée doit porter une donnée propre (mesures réelles à cette taille, fourchette, tableaux), jamais un simple changement de chiffre dans un texte identique. Lots par paliers, au rythme de l'indexation (règle des 70 %).

## Français

Chaque guide publié en anglais a sa version française dans `src/content/guides-fr/<adresse-française>.md` (même en-tête, plus `en: "<slug anglais>"`), et sa ligne dans `GUIDES_FR` de `src/lib/fr.ts`. Unités en cm et m, liens internes vers les pages `/fr/...`, tutoiement, formules vérifiées (pas de calque de l'anglais). Les autres langues n'ont que l'accueil et les outils.
