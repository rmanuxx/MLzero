# CLAIR · Laboratoire visuel de machine learning

[[00 - Parcours Python et ML|Sommaire]] · [[L00 - Parcours logique et raisonnement|Logique]]

[Ouvrir le laboratoire interactif](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html)

Le laboratoire rassemble onze expériences dans un index unique, avec CSS et JavaScript locaux. Aucun compte, serveur ou téléchargement n’est nécessaire. Prédisez, manipulez, observez les métriques, puis expliquez le résultat avec vos propres mots.

## Expériences

- [Régression et erreur](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#regression)
- [Descente de gradient](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#gradient)
- [Seuil et matrice de confusion](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#threshold)
- [Plus proches voisins](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#knn)
- [Regroupement k-means](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#kmeans)
- [Surapprentissage](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#overfit)
- [Préparation des données et fuite](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#split)
- [Neurone et activation](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#neuron)
- [Moyenne, médiane et valeur extrême](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#stats)
- [Projection et intuition de la PCA](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#pca)

## Ouverture et déplacement du coffre

Ces liens correspondent au chemin Windows actuel. Si un lien ne s’ouvre pas, ouvrez `Ateliers visuels/index.html` dans votre navigateur. Après déplacement sur une autre machine, ouvrez le même fichier dans le coffre déplacé : les ressources CSS/JS restent relatives. Conservez ensemble les sept fichiers `index.html`, `style.css`, `app.js`, `enhance.js`, `animation.js`, `animation.css` et `all-animations.js`.

## Limites pédagogiques

Les exemples sont fictifs ; certaines courbes sont construites pour expliquer un phénomène. K-means alterne réellement affectation et déplacement vers les moyennes, sur 84 points fictifs ; la PCA illustre une projection et le neurone n’est pas entraîné. Les textes de chaque expérience précisent ces limites. Ce laboratoire ne représente pas encore toutes les notions du parcours.

Les interactions et les calculs ont été testés sur un DOM simulé. Le rendu graphique réel et l’ouverture depuis Obsidian restent à vérifier sur votre machine.

## Animations pas à pas

Pour toutes les expériences, utilisez **Animer**, **Pause**, **Un pas** et **Repartir**. La vitesse varie de 0,25× à 2×. K-means montre trois groupes avec des liens entre les points et leurs centres ; chaque phase est expliquée sous les commandes. Les animations démarrent à votre demande et respectent la préférence de mouvements réduits du système. Rechargez la page si elle était déjà ouverte.

## Gradient boosting et animations étendues

[Ouvrir le gradient boosting](file:///C:/Users/hp/Music/python%20doc/doc_python/Machine%20Learning%20de%20z%C3%A9ro/Ateliers%20visuels/index.html#boosting)

Le boosting alterne calcul des résidus, ajustement d’un arbre à une coupure et ajout de sa correction pondérée. L’erreur affichée est celle de l’entraînement, pas une preuve de généralisation. Les autres expériences proposent des balayages de paramètres ou des étapes de raisonnement : elles ne prétendent pas toutes entraîner un modèle. Le kNN révèle les voisins dans l’ordre des distances ; le seuil fait évoluer les décisions et la matrice de confusion.

[Référence officielle du gradient boosting](https://scikit-learn.org/stable/modules/ensemble.html).

## Pages directes par expérience

Chaque cours lié ouvre sa propre page HTML, qui mène directement à l’expérience correspondante dans le laboratoire.

- [Régression linéaire](Ateliers%20visuels/Regression-lineaire.html)
- [Descente du gradient](Ateliers%20visuels/Descente-gradient.html)
- [Seuil et matrice de confusion](Ateliers%20visuels/Seuil-classification.html)
- [Plus proches voisins](Ateliers%20visuels/Plus-proches-voisins.html)
- [K-means](Ateliers%20visuels/K-means.html)
- [Surapprentissage](Ateliers%20visuels/Surapprentissage.html)
- [Fuite de données](Ateliers%20visuels/Fuite-de-donnees.html)
- [Neurone et activation](Ateliers%20visuels/Neurone.html)
- [Moyenne et médiane](Ateliers%20visuels/Moyenne-mediane.html)
- [Projection PCA](Ateliers%20visuels/Projection-PCA.html)
- [Gradient boosting](Ateliers%20visuels/Gradient-boosting.html)
