# L04 · Boucles et invariants

[[L03 - Conditions et ensembles|← Précédent]] · [[L00 - Parcours logique et raisonnement|Carte]] · [[L05 - Fonctions et contrats|Suivant →]] · [[06 - Boucles|Cours Python : boucles]]

## Objectif

Une boucle répète des actions. Pour comprendre son résultat, suis ce qui est déjà fait, ce qui reste à faire et la condition d'arrêt. Nous présenterons un **invariant** comme une phrase vraie au début et maintenue après chaque passage.

## 1. Suivre un total

On veut additionner les prix 4, 3 et 2 unités. Avant le premier passage, le total est 0. La boucle ajoute chaque prix une fois :

| Après traitement | Total avant | Prix ajouté | Total après |
|---|---:|---:|---:|
| premier prix | 0 | 4 | 4 |
| deuxième prix | 4 | 3 | 7 |
| troisième prix | 7 | 2 | 9 |

Une phrase utile est : « le total est la somme des prix déjà traités ». Elle est vraie avant le premier passage : aucun prix traité, somme 0. Après chaque ajout, elle reste vraie pour les prix traités jusque-là. Cette propriété est un invariant de cette boucle.

L'invariant aide à raisonner sur la justesse du calcul, mais il faut aussi montrer que la boucle s'arrête. Une propriété vraie seule ne garantit pas la fin du programme.

## 2. Initialiser, tester, progresser

Pour un compte à rebours, on peut commencer à 3, continuer tant que le compteur est supérieur à zéro et diminuer de 1 à chaque passage. Les valeurs affichées seront 3, 2 et 1 ; le compteur devient ensuite 0 et la condition est fausse.

Si la mise à jour est oubliée, la valeur 3 reste positive et la boucle ne s'arrête pas d'elle-même. Une boucle `for` sur une liste finie, sans modification risquée de cette liste pendant le parcours, atteint sa fin après avoir traité ses éléments. Pour une liste vide, elle ne traite aucun élément ; le total initial reste donc 0.

## 3. Exercice guidé · Additionner un panier

Écris un programme qui reçoit la liste `[4, 3, 2]`, additionne ses prix dans une variable `total` et affiche le total une seule fois après la boucle. Avant de coder, remplis le tableau des totaux. Quelle phrase reste vraie après chaque passage ? Quel est le résultat si la liste est vide ?

> [!tip]- Indice
> Initialise `total` à 0. Pour chaque `prix`, ajoute-le au total. Place `print` après le bloc de la boucle.

> [!success]- Correction détaillée
> ```python
> prix = [4, 3, 2]
> total = 0
> for valeur in prix:
>     total = total + valeur
> print(total)
> ```
> Les totaux sont 4, 7 puis 9. L'invariant est que `total` vaut la somme des prix déjà traités. Avec une liste vide, aucun passage n'a lieu et 0 est affiché, ce qui est cohérent avec la somme d'aucun prix.

## 4. Sans le modèle · Où se trouve l'erreur ?

Un programme commence un compteur à 3 et affiche ce compteur tant qu'il est supérieur à zéro, mais n'a aucune instruction pour le modifier. Prédis son comportement. Propose une mise à jour qui lui permette de s'arrêter après avoir affiché 3, 2 et 1.

> [!success]- Proposition de réponse
> Le compteur reste 3 : la condition est toujours vraie et le programme répète indéfiniment l'affichage. Ajouter une soustraction de 1 dans le bloc donne successivement 3, 2, 1, puis 0 ; le test devient alors faux. `Ctrl+C` permet généralement d'interrompre un programme bloqué dans le terminal.

## Point de passage

Peux-tu distinguer initialisation, condition et progression, puis expliquer ce qui reste vrai après chaque ajout ? Poursuis avec [[L05 - Fonctions et contrats|les fonctions]].
