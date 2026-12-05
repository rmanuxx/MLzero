# 30 · Classes rares et seuils de décision

> [!info] Vocabulaire du chapitre
> seuil : valeur à partir de laquelle on décide une classe ; rappel : proportion des positifs réels retrouvés. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[29 - Interprétation et causalité|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[31 - Calculer un neurone à la main|Suivant →]]


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « Seuil et matrice de confusion »](Ateliers%20visuels/Seuil-classification.html)

## Objectif

Tu sais lire une matrice de confusion, la précision et le rappel. Tu vas comprendre pourquoi une classe rare demande une attention particulière et comment une règle de seuil transforme des scores en décisions. Les exemples sont fictifs : ils ne constituent pas un système de sécurité ou une décision médicale.

## 1. Une bonne accuracy peut manquer tous les cas rares

Sur 100 messages, imaginons 95 messages normaux et 5 indésirables. Une règle qui répond toujours « normal » donne 95 réponses correctes et une accuracy de `95 / 100 = 0,95`. Pourtant, elle ne retrouve aucun des 5 messages indésirables : son rappel pour cette classe vaut `0 / 5 = 0`.

Si aucun message n'est prédit indésirable, la précision pour cette classe a un dénominateur nul : elle n'est pas définie par la formule habituelle. Une bibliothèque peut choisir une convention configurable pour ce cas ; il faut l'indiquer au lieu de prétendre qu'un score est calculé normalement.

## 2. D'un score à une décision

Certains classifieurs produisent un score ou une probabilité estimée pour une classe. On peut définir la règle : « prédire positif si le score est **supérieur ou égal** au seuil ». Le choix du seuil dépend des conséquences des faux positifs et faux négatifs.

Une probabilité estimée n'est pas automatiquement bien calibrée ni une garantie pour chaque cas. Avec `predict_proba` de scikit-learn, l'ordre des colonnes correspond aux classes indiquées dans `classes_` : il faut vérifier quelle colonne concerne la classe positive.

## 3. Calculer deux seuils à la main

Nous disposons de quatre scores et de leurs classes réelles :

| Cas | Score | Classe réelle |
|---|---:|---:|
| A | 0,9 | 1 |
| B | 0,6 | 0 |
| C | 0,4 | 1 |
| D | 0,2 | 0 |

Au seuil `0,5`, les prédictions sont `[1, 1, 0, 0]`. Les cas A et C sont réellement positifs ; A est retrouvé et C manqué. B est une fausse alerte. En ordre scikit-learn, lignes réelles puis colonnes prédites 0 et 1, la matrice est `[[1, 1], [1, 1]]`. Rappel : `1 / 2 = 0,5` ; précision : `1 / 2 = 0,5`.

Au seuil `0,3`, les prédictions sont `[1, 1, 1, 0]`. La matrice est `[[1, 1], [0, 2]]` : les deux positifs sont retrouvés, mais B reste une fausse alerte. Rappel : `2 / 2 = 1` ; précision : `2 / 3`.

Sur un ensemble de scores fixé, baisser le seuil ne peut pas faire diminuer le nombre de vrais positifs retrouvés ni le nombre de faux positifs. S'il existe des positifs réels, le rappel ne peut donc pas diminuer. La précision peut quant à elle augmenter ou diminuer selon les nouveaux cas ajoutés.

## 4. Choisir puis évaluer

Choisis le seuil sur une partie de validation en tenant compte des coûts et contraintes du problème. Une fois le seuil fixé, évalue la procédure sur un test final indépendant. Si le test sert à essayer plusieurs seuils puis à choisir le meilleur, il n'est plus indépendant de cette sélection.

## Comprendre les maths derrière cette étape

### Calcul à la main : ce que changent les erreurs

Sur 100 dossiers, supposons 10 positifs réels. Un modèle détecte 8 positifs et déclenche 12 alertes au total. Il y a donc 8 vrais positifs, `12 − 8 = 4` faux positifs, `10 − 8 = 2` faux négatifs et `100 − 8 − 4 − 2 = 86` vrais négatifs.

La précision des alertes est `8 / 12 ≈ 0,667` ; le rappel est `8 / 10 = 0,8`. Le premier dénominateur compte les alertes, le second les positifs réels. Les cas sans dénominateur nécessitent une convention explicite. Une fonction de métrique reçoit les vraies classes et les classes prédites : pour choisir un seuil, fais les essais sur validation et garde le test final à part. Voir [[M03 - Vecteurs matrices probabilités]].

## 5. Exercice guidé · Comparer deux seuils

Écris une fonction qui reçoit les quatre scores et un seuil et renvoie une nouvelle liste de classes, avec la règle « 1 si le score est supérieur ou égal au seuil, sinon 0 ». Compare les seuils 0,5 et 0,3 : affiche les prédictions, la matrice, la précision et le rappel. Avant de coder, recopie tes calculs du tableau précédent.

> [!tip]- Indice
> Parcours les scores et ajoute 1 ou 0 dans une liste. `confusion_matrix(..., labels=[0, 1])` fixe l'ordre ; `precision_score` et `recall_score` évaluent la classe 1 par défaut dans cet exemple.

> [!success]- Correction détaillée
> ```python
> from sklearn.metrics import confusion_matrix, precision_score, recall_score
>
> def classes(scores, seuil):
>     resultat = []
>     for score in scores:
>         if score >= seuil:
>             resultat.append(1)
>         else:
>             resultat.append(0)
>     return resultat
>
> scores = [0.9, 0.6, 0.4, 0.2]
> vraies = [1, 0, 1, 0]
> for seuil in [0.5, 0.3]:
>     predictions = classes(scores, seuil)
>     print("Seuil :", seuil, "prédictions :", predictions)
>     print(confusion_matrix(vraies, predictions, labels=[0, 1]))
>     print("Précision :", precision_score(vraies, predictions))
>     print("Rappel :", recall_score(vraies, predictions))
> ```
> À 0,5, la matrice est `[[1, 1], [1, 1]]` et les deux mesures valent 0,5. À 0,3, la matrice est `[[1, 1], [0, 2]]`, la précision est environ 0,667 et le rappel vaut 1. La fonction `classes` renvoie les décisions ; les métriques comparent celles-ci aux vraies classes alignées.

## 6. Sans le modèle · Tester une autre frontière

Pour les mêmes quatre scores, utilise mentalement le seuil 0,7. Quels cas sont prédits positifs ? Combien de positifs réels sont retrouvés et combien de fausses alertes sont produites ?

> [!success]- Proposition de réponse
> Seul A, de score 0,9, est prédit positif : c'est un vrai positif. C, l'autre cas réellement positif, est manqué. Il y a donc un positif retrouvé sur deux, un rappel de 0,5 et aucune fausse alerte.

## Point de passage

Explique pourquoi une accuracy élevée peut masquer un rappel nul, comment le seuil modifie les décisions et pourquoi ce seuil doit être choisi avant le test final. Continue avec [[31 - Calculer un neurone à la main|le calcul d'un neurone]]. [Guide scikit-learn : seuils de décision](https://scikit-learn.org/stable/modules/classification_threshold.html).
