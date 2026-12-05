# A01 · Comprendre et choisir des algorithmes de machine learning

[[00 - Parcours Python et ML|Sommaire]] · [[A02 - Glossaire Python et machine learning|Glossaire]] · [[M01 - Mathématiques pour les données|Mathématiques]]

Cette note est une carte de méthodes à étudier progressivement. Elle ne remplace pas les cours indiqués. Un **algorithme d'apprentissage** décrit comment construire un modèle à partir de données ; le **modèle entraîné** est le résultat obtenu, utilisable pour faire des prédictions ou explorer des données.


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « Gradient boosting »](Ateliers%20visuels/Gradient-boosting.html)

## 1. Avant de choisir : quelle question ?

Une boutique se pose trois questions différentes :

- Combien de commandes recevra-t-elle demain ? La réponse est un nombre : **régression**.
- Une commande sera-t-elle livrée en retard ? La réponse est une catégorie : **classification**.
- Existe-t-il des groupes de commandes aux caractéristiques similaires, sans groupes connus à l'avance ? C'est un exemple de **regroupement**, ou clustering.

Dans les deux premières tâches supervisées, on dispose d'exemples avec une **cible**, le résultat à prédire. Pour le regroupement non supervisé, on cherche une structure sans utiliser de cible connue comme réponse. Un groupe trouvé n'est pas automatiquement une catégorie réelle ou utile : il faut l'examiner.

## 2. Carte de progression

| Méthode | Première approche | Question ou idée | Prérequis |
|---|---|---|---|
| Moyenne et classe majoritaire | Intermédiaire | Une règle simple de référence | [[23 - Comparer à une règle naïve]] |
| Régression linéaire | Intermédiaire | Prédire un nombre avec une combinaison de caractéristiques | [[18 - Première régression linéaire]], [[M02 - Droites erreurs et gradients]] |
| k plus proches voisins | Intermédiaire | Regarder les exemples les plus proches | [[19 - Classification]], [[M03 - Vecteurs matrices probabilités]] |
| Arbre de décision | Intermédiaire | Enchaîner des questions sur les caractéristiques | [[22 - Surapprentissage et sous-apprentissage]] |
| Régression logistique | Intermédiaire pour l'utiliser ; avancé pour les détails | Estimer une probabilité de classe | [[27 - Validation croisée]], [[30 - Classes rares et seuils]] |
| Forêt aléatoire | Avancé | Combiner plusieurs arbres | [[28 - Réglage des hyperparamètres]] |
| k-means | Avancé | Chercher des groupes autour de centres | [[40 - Regroupement et apprentissage par renforcement]] |
| Naive Bayes | Avancé | Estimer une classe à partir de probabilités simplifiées | [[M03 - Vecteurs matrices probabilités]], [[36 - Texte et langage]] |
| Machines à vecteurs de support | Avancé | Chercher une séparation avec marge | [[M03 - Vecteurs matrices probabilités]], [[27 - Validation croisée]] |
| Réseaux de neurones | Avancé | Combiner des couches de calculs ajustables | [[31 - Calculer un neurone à la main]], [[33 - Gradients et boucle apprentissage]] |

Les niveaux sont des points de départ, pas des conditions rigides. Les algorithmes diffèrent par leurs hypothèses, leurs réglages, leur coût et les données qu'ils acceptent.

## 3. Un point de départ : les règles de référence

Supposons trois durées d'entraînement : 2, 4 et 6 minutes. Une règle prédit toujours la moyenne d'entraînement : `(2 + 4 + 6) / 3 = 4` minutes. Sur une durée réelle de 7, l'erreur absolue est `|7 − 4| = 3`. Le calcul de la moyenne utilise les seules données d'entraînement ; les observations de validation ou de test ne servent pas à construire la règle.

Pour une classification binaire, une autre règle prédit toujours la classe la plus fréquente dans l'entraînement. Elle est simple à battre ? Pas forcément. Et si la classe rare compte, l'accuracy seule peut masquer le fait que la règle ne détecte aucune classe rare.

**À retenir :** une baseline n'est pas une garantie de qualité ; c'est un point de comparaison qui doit être évalué sur les mêmes données et avec la même mesure que les autres modèles.

## 4. Régression linéaire : combiner des valeurs

Une droite `prédiction = 2 × distance + 1` prévoit 7 lorsque la distance vaut 3. Le nombre 2 est un coefficient : pour une augmentation de distance d'une unité, la prédiction augmente de deux unités dans cet exemple. Le 1 est le biais : la valeur de la droite lorsque la distance vaut zéro.

Avec plusieurs caractéristiques, on additionne leurs contributions. L'entraînement choisit des coefficients selon une fonction de perte et des données. Une relation linéaire dans le modèle ne prouve pas une cause ; une prédiction loin des valeurs observées est une extrapolation incertaine. [[18 - Première régression linéaire|Voir le cours détaillé]].

## 5. k plus proches voisins : comparer des exemples

Pour prédire une catégorie, l'algorithme mesure la distance entre une nouvelle observation et les observations d'entraînement, puis regarde les `k` plus proches. Avec `k = 3`, si les trois voisins ont les classes `A`, `A`, `B`, le vote majoritaire donne `A`.

Le résultat dépend de la distance, de `k` et de l'échelle : une distance en mètres et une autre caractéristique comptée en petites unités ne doivent pas être comparées sans réfléchir. La mise à l'échelle, si nécessaire, doit être apprise sur l'entraînement à l'intérieur du pipeline. Des égalités peuvent nécessiter une règle de départage propre à l'implémentation.

## 6. Arbre et forêt : poser des questions

Un arbre de classification peut d'abord demander « quantité supérieure à 5 ? », puis poser une autre question selon la réponse. Une **feuille** correspond à une décision en fin de chemin. L'arbre apprend ses découpages depuis les données ; un arbre trop complexe peut mémoriser des particularités de l'entraînement.

Une forêt aléatoire combine plusieurs arbres entraînés avec des variations aléatoires. En classification, elle agrège leurs prédictions. Une forêt peut améliorer la stabilité, mais elle n'est pas automatiquement la meilleure méthode ; on la compare à une baseline et à d'autres candidats sur une validation adaptée.

## 7. Régression logistique : score, probabilité, décision

Malgré son nom, elle sert souvent à la classification. Dans sa forme binaire courante, elle calcule un score puis le transforme en une valeur entre 0 et 1 grâce à la fonction sigmoïde. Cette valeur est interprétée comme probabilité estimée selon le modèle ; sa calibration doit être vérifiée pour l'usage envisagé.

Pour transformer cette estimation en décision, on choisit un seuil. Avec un seuil de 0,5, une estimation de 0,7 conduit à la classe positive. Modifier le seuil change souvent le nombre de faux positifs et de faux négatifs : choisis-le sur une validation, en fonction du contexte, et conserve le test final à part.

## 8. k-means : regrouper sans cible

Imagine les valeurs 1, 2, 9 et 10. Pour deux groupes proposés `[1, 2]` et `[9, 10]`, les centres sont respectivement 1,5 et 9,5. L'écart au premier centre vaut −0,5 pour 1 et 0,5 pour 2 ; les deux carrés valent 0,25. Les deux valeurs du second groupe contribuent également chacune 0,25. La somme totale des carrés, appelée **inertie**, vaut 1.

K-means alterne généralement affectation au centre le plus proche et mise à jour des centres pour réduire cette somme. Il faut choisir le nombre de groupes et réfléchir à l'échelle. Les numéros de groupes sont arbitraires : le groupe 0 ne signifie pas une classe connue. Différentes initialisations peuvent conduire à des résultats différents.

## 9. Naive Bayes, SVM et réseaux : premiers repères

**Naive Bayes** estime des probabilités de classe en combinant des informations avec une hypothèse simplificatrice d'indépendance conditionnelle des caractéristiques sachant la classe. Cette hypothèse est souvent imparfaite ; la méthode reste une baseline possible en classification de texte. Son choix concret dépend aussi de la représentation des données.

Une **machine à vecteurs de support** ou SVM cherche notamment, dans sa version linéaire, une frontière séparant les classes avec une marge aussi grande que possible, en tenant compte des erreurs selon les réglages. Certaines variantes utilisent un noyau pour des frontières plus complexes. L'échelle des caractéristiques et les hyperparamètres comptent.

Un **réseau de neurones** compose des calculs en couches. Chaque neurone combine des valeurs avec des poids et un biais, puis applique éventuellement une activation. Une perte mesure un écart et les gradients guident la mise à jour des poids. Commence par le calcul à la main au [[31 - Calculer un neurone à la main|chapitre 31]] : « plus complexe » ne veut pas dire « meilleur » sur un problème donné.

## 10. Une comparaison correcte, étape par étape

1. Définis qui utilisera la prédiction, quand, et quelles informations sont disponibles à cet instant.
2. Identifie cible, unité des caractéristiques et coût des erreurs. Vérifie données manquantes et doublons.
3. Réserve un test adapté : chronologique pour certains problèmes dans le temps, par groupes si des observations dépendent d'une même personne.
4. Établis une baseline et choisis une métrique liée au problème. Compare les candidats sur les mêmes séparations.
5. Apprends toute transformation sur l'entraînement, idéalement dans un pipeline. Utilise la validation pour sélectionner les réglages.
6. Une fois les choix fixés, évalue le modèle sélectionné sur le test réservé. Examine des erreurs individuelles et documente les limites.

Le test final n'est plus indépendant si on s'en sert à répétition pour choisir les modèles. Une validation croisée ordinaire n'est pas automatiquement adaptée aux séries temporelles ou aux groupes dépendants.

## 11. Exercice guidé · Des pannes rares

Sur 1 000 jours de contrôle, il y a 20 pannes. Une règle prédit toujours « pas de panne ». Une panne non détectée coûte plus cher qu'une inspection inutile. Quelle est la tâche ? Calcule l'accuracy de cette règle et le rappel pour la classe panne. Propose une manière de séparer les données et une information à exclure.

> [!tip]- Indice
> La règle a raison sur les 980 jours sans panne. Le rappel des pannes vaut pannes détectées / pannes réelles.

> [!success]- Correction détaillée
> Il s'agit d'une classification binaire. La règle réussit 980 fois sur 1 000, soit 98 % d'accuracy. Elle détecte 0 panne sur 20 : son rappel pour les pannes est donc 0 %. Le bon score global masque une incapacité à détecter l'événement recherché. On peut entraîner sur les périodes anciennes puis évaluer sur des périodes ultérieures, en tenant compte des machines et des délais. Un compte rendu produit après la panne est une fuite s'il sert à prédire avant la panne.

## 12. Défi sans modèle

Un service veut classer les retards de livraison. Chaque fausse alerte coûte désormais cher, alors que manquer un retard a un coût plus faible. Propose une baseline, deux mesures et une façon de choisir le seuil. Explique pourquoi les données de test ne servent pas à choisir ce seuil.

> [!success]- Pistes de correction
> Une baseline peut toujours prédire la classe majoritaire de l'entraînement. On examine notamment précision et rappel, avec les nombres de faux positifs et de faux négatifs. On compare les seuils sur une validation représentative et on tient compte des coûts ; puis on évalue une seule fois le choix fixé sur le test réservé. Aucune métrique ou valeur de seuil n'est optimale sans contexte.

## Références

Les documentations officielles décrivent les détails et limites des implémentations : [scikit-learn : apprentissage supervisé et non supervisé](https://scikit-learn.org/stable/user_guide.html) et [PyTorch : bases](https://pytorch.org/tutorials/beginner/basics/intro.html).
