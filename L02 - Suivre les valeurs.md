# L02 · Prédire et tracer les valeurs

[[L01 - Décomposer un problème|← Précédent]] · [[L00 - Parcours logique et raisonnement|Carte]] · [[L03 - Conditions et ensembles|Suivant →]]

## Objectif et prérequis

Tu as vu les variables et l'affectation dans [[02 - Valeurs variables et types]]. Nous allons suivre les valeurs dans l'ordre d'exécution pour prévoir un affichage et retrouver l'origine d'une erreur logique.

## 1. Une ligne après l'autre

```python
quantite = 2
prix = 5
total = quantite * prix
quantite = quantite + 1
print(total)
```

Avant de regarder la trace, prédis ce qui s'affiche. Une affectation calcule d'abord sa partie droite, puis associe le résultat au nom placé à gauche.

| Après la ligne | `quantite` | `prix` | `total` |
|---|---:|---:|---:|
| `quantite = 2` | 2 | pas encore défini | pas encore défini |
| `prix = 5` | 2 | 5 | pas encore défini |
| `total = quantite * prix` | 2 | 5 | 10 |
| `quantite = quantite + 1` | 3 | 5 | 10 |

Le résultat affiché est 10. `total` a été calculé quand `quantite` valait 2 ; changer `quantite` ensuite ne recalcule pas automatiquement `total`. Pour obtenir le nouveau total de 15, il faut exécuter à nouveau le calcul après le changement.

## 2. Tracer les entrées et les types

Supposons qu'une personne tape `3` lors d'un appel à `input`. Au retour de `input`, la valeur est le texte `"3"`, pas encore l'entier 3. Après `int`, elle peut devenir un entier ; le calcul `3 * 5` donne 15. Noter à la fois la valeur et son type aide à comprendre pourquoi `"3" + 1` ne fonctionne pas.

Le programme ne peut pas continuer normalement si `int` reçoit `"trois"` : il produit une `ValueError`. La trace s'arrête à cette étape, sauf si le programme traite l'exception. Voir [[09 - Erreurs et exceptions]].

## 3. Exercice guidé · Le compteur de livres

Une étagère contient 5 livres. On en emprunte 2, puis on en rapporte 1. Fais une trace avec trois colonnes : étape, ancien nombre et nouveau nombre. Ensuite, écris un court programme qui affiche le nombre final. Avant d'exécuter, donne ton résultat attendu.

> [!tip]- Indice
> Pars de 5. La première modification soustrait 2, la seconde ajoute 1 à la valeur obtenue après la première modification.

> [!success]- Correction détaillée
> ```python
> livres = 5
> livres = livres - 2
> livres = livres + 1
> print(livres)
> ```
> Les états successifs sont 5, puis 3, puis 4. Le programme affiche 4. Chaque affectation lit la valeur actuelle avant d'associer le nouveau résultat au nom `livres`.

## 4. Sans le modèle · Un total trop ancien

Un panier contient deux articles à 4 unités chacun. Un programme calcule le total, ajoute ensuite un article à la quantité, puis affiche l'ancien total. Quelle valeur affiche-t-il ? Que faut-il changer si l'on veut le prix des trois articles ?

> [!success]- Proposition de réponse
> Le premier total est `2 × 4 = 8`. Si on augmente la quantité ensuite sans recalculer, il reste 8. Il faut calculer de nouveau `quantite * prix` après la modification ; on obtiendra `3 × 4 = 12`.

## Point de passage

Peux-tu remplir une trace sans lancer le code et expliquer à quel moment une variable reçoit sa valeur ? Poursuis avec [[L03 - Conditions et ensembles|les conditions]].
