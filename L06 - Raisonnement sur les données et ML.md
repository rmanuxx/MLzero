# L06 · Raisonner sur les données et le machine learning

[[L05 - Fonctions et contrats|← Précédent]] · [[L00 - Parcours logique et raisonnement|Carte]] · [[12 - Exemples caractéristiques et cible|Cours ML : caractéristiques et cible]]

## Objectif

Les mêmes questions logiques servent en machine learning : que connaît-on, à quel moment, que veut-on prédire et comment saura-t-on si la méthode aide ? Tu vas suivre une étude fictive sans écrire de modèle.

## 1. Définir le moment de la décision

Une entreprise veut estimer le temps de livraison d'une commande **avant son départ**. Elle connaît la distance et la zone de livraison à ce moment. La durée réellement observée après la livraison est la cible que l'on souhaite prédire.

Un compte rendu rédigé après l'arrivée, même très précis, n'est pas une caractéristique disponible avant le départ. L'utiliser pour apprendre ou évaluer une prévision à ce moment introduirait une information du futur. Les colonnes doivent être examinées une par une : leur nom ne suffit pas toujours à savoir quand elles sont connues.

## 2. Garder les observations liées

Chaque ligne pourrait contenir une distance, une zone et la durée de la même livraison. Si l'on mélange les distances sans mélanger les durées correspondantes, les réponses ne correspondent plus aux entrées. Les exemples doivent rester alignés à chaque séparation et à chaque comparaison.

Pour des livraisons successives dans le temps, un test construit au hasard peut placer des livraisons récentes dans l'entraînement et des livraisons anciennes dans le test. Si le but est de prévoir l'avenir, une séparation chronologique peut être plus adaptée ; selon les données, il faut aussi tenir compte des groupes, des délais et des informations effectivement disponibles.

## 3. Prévoir un protocole avant de comparer

Un plan simple peut être :

1. Réserver une période récente comme test final.
2. Sur les périodes antérieures, utiliser un entraînement et une validation respectant la chronologie.
3. Ajuster les préparations apprises et les modèles sur l'entraînement seulement.
4. Comparer une règle simple et un modèle sur les mêmes exemples de validation avec une mesure choisie pour le problème.
5. Une fois la méthode choisie, évaluer sur le test final resté à part et rapporter ses limites.

Une **baseline** peut par exemple prédire une durée constante calculée sur les durées d'entraînement. Si la moyenne d'entraînement est 20 minutes et que deux durées de validation sont 15 et 25, les écarts absolus sont 5 et 5 ; leur moyenne est 5 minutes. Calculer cette constante avec les durées de test ferait entrer une information réservée dans la préparation.

## 4. Exercice guidé · Auditer une étude

Un collègue dispose de données de livraison de janvier à juin. Il veut prévoir des durées en juillet. Il calcule une moyenne sur janvier à juin, entraîne sur janvier à avril et utilise mai à juin pour choisir entre deux modèles. Ensuite, il propose de tester sur juillet.

1. Quelle étape risque d'utiliser de l'information de validation trop tôt ?
2. Quelle période sert au choix des modèles ? Quelle période est le test envisagé ?
3. Propose un ordre de travail pour calculer une baseline sans cette fuite.

> [!tip]- Indice
> Compare la période utilisée pour calculer la moyenne à celle utilisée pour l'entraînement. La validation doit rester distincte des données qui servent à apprendre cette constante.

> [!success]- Correction détaillée
> 1. La moyenne calculée sur janvier à juin comprend mai et juin, qui servent ensuite de validation. Si elle est utilisée comme règle ou transformation apprise pour comparer les modèles, la validation influence déjà la préparation.
> 2. Mai à juin servent au choix ; juillet est le test final envisagé après ce choix.
> 3. Séparer d'abord les périodes. Calculer la moyenne de référence sur janvier à avril seulement, la comparer aux modèles sur mai à juin, choisir une méthode, puis suivre un protocole de réajustement fixé avant l'évaluation sur juillet. Les données et variables disponibles au moment de la prévision doivent aussi être vérifiées.

## 5. Sans le modèle · Interpréter une erreur

Pour deux livraisons, une méthode prévoit 20 et 20 minutes ; les durées réelles sont 15 et 25. Calcule les écarts absolus et leur moyenne. Cette moyenne te dit-elle si une livraison particulière est toujours prévue trop courte ou trop longue ?

> [!success]- Proposition de réponse
> Les écarts absolus sont `|15 - 20| = 5` et `|25 - 20| = 5`. Leur moyenne est 5 minutes. La valeur absolue perd le signe : elle ne dit pas à elle seule quelle prédiction est trop haute ou trop basse. Ici, la première est trop haute de 5 et la seconde trop basse de 5 ; il faut regarder les écarts signés ou les cas individuels pour le voir.

## Point de passage

Peux-tu expliquer le moment de disponibilité d'une variable, l'alignement des lignes, le rôle de chaque partie et la limite d'une moyenne d'erreur ? Reviens à la [[L00 - Parcours logique et raisonnement|carte de logique]] ou approfondis [[20 - Apprentissage validation et test]] et [[21 - Mesurer les erreurs]].
