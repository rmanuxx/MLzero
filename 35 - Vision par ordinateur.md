# 35 · Vision par ordinateur : reconnaître des chiffres

> [!info] Vocabulaire du chapitre
> pixel : élément d’une image ; classification d’images : attribution d’une catégorie à une image. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[34 - Diagnostiquer entraînement|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[36 - Texte et langage|Suivant →]]

## Objectif

Tu vas comprendre comment une image devient une entrée numérique, construire une référence de classification puis comparer un modèle simple sur un jeu local de chiffres manuscrits. Aucun téléchargement de données n'est nécessaire : `load_digits` est fourni avec scikit-learn.

## 1. Une image est une grille de pixels

Une image en niveaux de gris contient une intensité par pixel. Une image de 8 lignes sur 8 colonnes contient `8 × 8 = 64` valeurs. Une image couleur peut comporter plusieurs **canaux**, par exemple rouge, vert et bleu, chacun donnant une grille de valeurs.

Le jeu `load_digits` comporte 1 797 images de chiffres écrits à la main, chacune de taille 8 × 8, et dix classes de 0 à 9. Les intensités sont comprises entre 0 et 16 pour ce jeu précis. Ces images miniatures ne représentent pas toutes les images de chiffres possibles dans la vie réelle.

## 2. De la grille au tableau de caractéristiques

`digits.images` contient les images sous la forme `(1797, 8, 8)` : nombre d'images, hauteur, largeur. `digits.data` contient les mêmes pixels aplatis sous la forme `(1797, 64)` : une ligne par image et une colonne par pixel. Ainsi, la première image a la forme `(8, 8)` ; sa ligne aplatie a la forme `(64,)`.

L'aplatissement conserve les valeurs dans un ordre fixe mais ne fournit pas explicitement au modèle les relations spatiales de voisinage. `digits.target` contient une étiquette par image ; la première ligne de pixels et la première cible doivent rester associées.

## 3. Une référence avant un modèle plus complexe

La baseline de classification peut prédire toujours la classe la plus fréquente de l'entraînement. Notre candidat sera un pipeline composé d'un `StandardScaler` et d'une `LogisticRegression`, utilisée ici comme classifieur. Le scaler et le modèle sont ajustés sur l'entraînement uniquement ; le pipeline applique la même préparation à la validation.

Nous réservons un test final, puis comparons la baseline et le candidat sur une validation. Le but ici est d'apprendre à lire les résultats, pas d'affirmer qu'un modèle est prêt à reconnaître des chiffres dans tous les contextes.

## Comprendre les maths derrière cette étape

### Calcul à la main : pixels et convolution

Une petite image peut être une grille `[[1, 2], [3, 4]]`. L'aplatir en une ligne `[1, 2, 3, 4]` conserve les quatre nombres dans un ordre choisi, mais ne fournit plus explicitement la grille au modèle. Une vraie image de hauteur 8 et largeur 8 contient `8 × 8 = 64` pixels.

Pour comprendre un filtre très simple, multiplie la grille ci-dessus par `[[1, 0], [0, −1]]` position par position, puis additionne : `1 × 1 + 2 × 0 + 3 × 0 + 4 × (−1) = −3`. Une opération de type convolution ou corrélation répète un calcul local selon la définition et les réglages ; la sortie dépend du filtre, du pas et du bord. Ce calcul illustre une seule position, il n'entraîne pas un réseau. Voir [[M03 - Vecteurs matrices probabilités]].

## 4. Exercice guidé · Comparer deux classifieurs

Charge les images locales et affiche la forme d'une image et de sa version aplatie. Réserve 20 % des données pour un test final stratifié. Sépare ensuite le développement en entraînement et validation, en réservant 25 % du développement à la validation. Sur le même entraînement, ajuste la baseline majoritaire et le pipeline décrit ci-dessus. Compare leur accuracy sur la même validation et affiche la matrice de confusion du candidat. Affiche jusqu'à cinq erreurs avec leur classe réelle et leur classe prédite.

Avant de coder, réponds : combien de pixels y a-t-il dans une image ? Quelle forme doit avoir une ligne aplatie ? Pourquoi le scaler ne doit-il pas apprendre sa moyenne sur tout le jeu avant la séparation ?

> [!tip]- Indice
> `load_digits()` renvoie notamment `images`, `data` et `target`. Utilise deux appels à `train_test_split` et garde `X_test`, `y_test` de côté. `DummyClassifier` fournit la référence ; `make_pipeline` réunit le scaler et le classifieur.

> [!success]- Correction détaillée
> ```python
> from sklearn.datasets import load_digits
> from sklearn.dummy import DummyClassifier
> from sklearn.linear_model import LogisticRegression
> from sklearn.metrics import confusion_matrix
> from sklearn.model_selection import train_test_split
> from sklearn.pipeline import make_pipeline
> from sklearn.preprocessing import StandardScaler
>
> chiffres = load_digits()
> print("Image :", chiffres.images[0].shape)
> print("Ligne aplatie :", chiffres.data[0].shape)
> X_dev, X_test, y_dev, y_test = train_test_split(
>     chiffres.data, chiffres.target, test_size=0.2,
>     random_state=42, stratify=chiffres.target,
> )
> X_train, X_val, y_train, y_val = train_test_split(
>     X_dev, y_dev, test_size=0.25, random_state=42, stratify=y_dev,
> )
> baseline = DummyClassifier(strategy="most_frequent")
> modele = make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000))
> baseline.fit(X_train, y_train)
> modele.fit(X_train, y_train)
> predictions = modele.predict(X_val)
> print("Accuracy baseline :", baseline.score(X_val, y_val))
> print("Accuracy modèle :", modele.score(X_val, y_val))
> print("Matrice de confusion :", confusion_matrix(y_val, predictions))
> erreurs = 0
> for vraie, predite in zip(y_val, predictions):
>     if vraie != predite:
>         print("Vraie classe :", vraie, "prédite :", predite)
>         erreurs = erreurs + 1
>         if erreurs == 5:
>             break
> print("Erreurs affichées :", erreurs)
> ```
> Les formes affichées sont `(8, 8)` et `(64,)`. Le premier partage réserve le test ; le second fournit une validation pour comparer les deux méthodes. Le scaler apprend ses valeurs seulement dans le `fit` du pipeline sur l'entraînement. Les lignes de la matrice représentent les classes réelles, les colonnes les classes prédites. S'il y a moins de cinq erreurs, seules celles observées sont affichées. Le test final reste inutilisé ici.

## 5. Comprendre l'idée d'une convolution

Une couche **convolutionnelle** applique un même petit filtre sur différentes régions de l'image pour calculer des réponses locales. Elle peut ainsi utiliser des voisinages spatiaux sans simplement traiter les 64 pixels comme une liste sans structure explicite.

Par exemple, sur une image de 8 × 8, un filtre de 3 × 3 qui avance d'un pixel à chaque fois, sans ajouter de bordure, peut se placer en 6 positions par dimension : `8 - 3 + 1 = 6`. Il produit donc une grille de 6 × 6 pour ce filtre. D'autres choix de pas ou de bordure changent la forme. Ici nous expliquons le principe : **aucun réseau convolutionnel n'a été entraîné dans l'exercice**.

Pour PyTorch, une convention courante est `(nombre d'images, canaux, hauteur, largeur)` : N images en niveaux de gris de 8 × 8 peuvent donc avoir la forme `(N, 1, 8, 8)` après préparation.

## 6. Sans le modèle · Examiner les erreurs

Suppose que la matrice montre plusieurs vrais chiffres 8 prédits comme 3. Quelle ligne et quelle colonne faut-il examiner ? Pourquoi une accuracy élevée ne suffit-elle pas à conclure que tous les chiffres ou toutes les conditions sont bien traités ?

> [!success]- Proposition de réponse
> Dans la matrice scikit-learn, on regarde la ligne de la classe réelle 8 et la colonne de la classe prédite 3. L'accuracy résume toutes les observations ; elle peut masquer une difficulté propre à certaines classes. Elle ne garantit pas non plus la performance sur d'autres écritures, appareils ou conditions de collecte.

## Point de passage

Explique les formes `(8, 8)`, `(64,)` et `(N, 1, 8, 8)`, le rôle de la baseline et pourquoi le scaler doit être appris sur l'entraînement. Continue avec [[36 - Texte et langage|le texte et le langage]]. [Documentation du jeu digits](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html).
