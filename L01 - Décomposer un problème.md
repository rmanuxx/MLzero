# L01 · Décomposer un problème

[[L00 - Parcours logique et raisonnement|← Carte de logique]] · [[L02 - Suivre les valeurs|Suivant →]] · [[00 - Parcours Python et ML|Parcours principal]]

## Objectif

Avant d'écrire une ligne de code, transformer une demande en informations disponibles, résultat attendu et étapes simples. Ce chapitre peut se faire sur papier ; aucune bibliothèque n'est nécessaire.

## 1. D'une phrase à une question précise

Une personne achète trois cahiers au prix de 2 unités chacun et paie avec un billet de 10 unités. Elle demande : « Combien doit-on me rendre ? »

Séparons les éléments :

| Élément | Dans cet exemple |
|---|---|
| Entrées ou données connues | prix unitaire 2, quantité 3, somme payée 10 |
| Résultat demandé | somme à rendre |
| Calcul intermédiaire | total des achats |
| Règle de calcul | total = prix × quantité ; rendu = somme payée − total |

Avec ces données, le total est `2 × 3 = 6` et le rendu est `10 - 6 = 4`. Les unités comptent : le prix et le paiement utilisent ici la même unité monétaire. Un programme qui affiche seulement 6 répond à une partie de la question, mais pas à la question complète.

## 2. Dessiner le trajet

```text
prix et quantité → total → somme payée moins total → rendu
```

Chaque flèche représente une dépendance : pour calculer le rendu, il faut d'abord connaître le total. Si la personne paie moins que le total, le résultat de la soustraction serait négatif ; il faut décider ce que cela signifie avant de prétendre que le programme rend cette somme. Cet exemple suppose un paiement suffisant.

## 3. Écrire un plan avant une syntaxe

Un **algorithme** est une suite d'étapes précises pour accomplir une tâche. Ici, on peut écrire en français :

1. Recevoir le prix, la quantité et le paiement.
2. Multiplier le prix par la quantité.
3. Soustraire le total du paiement.
4. Présenter le résultat.

La manière d'obtenir les entrées — saisie au clavier ou valeurs déjà enregistrées — est une décision distincte du calcul. En séparant ces décisions, on peut vérifier les étapes même sans ordinateur.

## 4. Exercice guidé · Un trajet à vélo

Un cycliste parcourt 12 km le matin et 8 km l'après-midi. Son objectif est de parcourir 25 km dans la journée. Détermine la distance totale et la distance qui lui manque pour atteindre l'objectif.

Écris les entrées, les deux résultats demandés et les étapes de calcul. Précise l'hypothèse que tu fais si la distance totale dépasse l'objectif : ici on veut « distance encore nécessaire », jamais une distance négative.

> [!tip]- Indice
> Additionne d'abord les deux trajets. Compare ensuite le total à l'objectif : s'il est déjà atteint, il ne reste rien à parcourir.

> [!success]- Correction détaillée
> Entrées : 12 km, 8 km et objectif 25 km. Total : `12 + 8 = 20` km. Distance restante : `25 - 20 = 5` km. Si le total était 27 km, le calcul brut donnerait -2, mais la question « combien reste-t-il ? » appelle 0 km, puisque l'objectif est déjà atteint. Il faut donc ajouter cette règle au plan avant de coder.

## 5. Sans le modèle · Une note moyenne

Trois contrôles valent 12, 15 et 18 points. On souhaite leur moyenne sur 20. Décris les entrées, le résultat, les étapes et la valeur attendue. Que faut-il préciser si les contrôles n'ont pas tous le même poids ?

> [!success]- Proposition de réponse
> Les entrées sont 12, 15 et 18. Pour une moyenne simple, on additionne puis on divise par le nombre de notes : `(12 + 15 + 18) / 3 = 15`. Si les contrôles ont des poids différents, il faut connaître ces poids et utiliser la règle de moyenne pondérée demandée ; la moyenne simple ne suffit pas.

## Point de passage

Avant de poursuivre, peux-tu expliquer la différence entre une entrée, une étape intermédiaire et la sortie ? Dans [[L02 - Suivre les valeurs]], tu suivras ces étapes dans un programme.
