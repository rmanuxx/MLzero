# 36 · Texte et langage : classer des avis

> [!info] Vocabulaire du chapitre
> jeton : unité de texte choisie pour la représentation ; vocabulaire : ensemble des unités reconnues. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[35 - Vision par ordinateur|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[37 - Séries temporelles|Suivant →]]

## Objectif

Un modèle numérique ne reçoit pas directement le sens d'une phrase comme une personne le ferait. Tu vas découvrir une représentation simple du texte, comprendre comment son vocabulaire est appris sur l'entraînement et construire un petit classifieur local d'avis fictifs. Aucun téléchargement de jeu de données n'est nécessaire.

## 1. De mots à nombres

Un ordinateur peut représenter un document par une liste de nombres. Une idée simple, le **sac de mots**, compte les occurrences des mots d'un vocabulaire.

Par exemple, pour les deux documents `"chat noir"` et `"chat blanc"`, supposons le vocabulaire ordonné `blanc`, `chat`, `noir` :

| Document | blanc | chat | noir |
|---|---:|---:|---:|
| chat noir | 0 | 1 | 1 |
| chat blanc | 1 | 1 | 0 |

Chaque ligne représente un texte et chaque colonne un mot du vocabulaire. Cette représentation ne conserve pas directement l'ordre des mots : `"chien mord homme"` et `"homme mord chien"` ont les mêmes comptes, même si l'ordre peut changer le sens. Les deux phrases `"bon"` et `"pas bon"`, en revanche, n'ont pas les mêmes comptes si `pas` figure dans le vocabulaire ; le problème est de savoir si le modèle apprend correctement le rôle de cette négation.

## 2. L'idée de TF-IDF

Le **TF-IDF** construit aussi des caractéristiques à partir de termes, mais les pondère selon leur présence dans un document et leur fréquence dans l'ensemble utilisé pour apprendre le vocabulaire. Un terme présent dans presque tous les documents peut être moins distinctif qu'un terme plus spécifique. La formule exacte et la normalisation dépendent des réglages de l'outil ; notre objectif ici est de suivre les données, pas de mémoriser une formule.

`TfidfVectorizer` apprend un vocabulaire et des poids à partir des textes reçus par `fit`. Si on apprend le vocabulaire sur tous les textes avant de séparer les données, des informations du test peuvent influencer la préparation. En mettant le vectoriseur dans un pipeline, `fit` apprend vocabulaire et modèle sur l'entraînement ; `predict` transforme les nouveaux textes avec ce vocabulaire déjà appris.

Les mots totalement inconnus du vocabulaire appris ne créent pas de nouvelles colonnes pendant `predict`. Un texte dont aucun mot n'est reconnu peut produire une ligne entièrement nulle : le classifieur donnera malgré tout une sortie, mais celle-ci ne prouve pas qu'il a compris le texte.

## 3. Petits avis fictifs

La boutique possède six avis d'entraînement :

| Texte | Étiquette |
|---|---|
| service rapide agréable | positif |
| produit fiable agréable | positif |
| accueil rapide fiable | positif |
| service lent décevant | negatif |
| produit cassé décevant | negatif |
| accueil lent cassé | negatif |

Chaque ligne est un document ; la cible est l'étiquette de cette même ligne. Des termes comme `rapide` et `fiable` apparaissent dans les exemples positifs ; `lent` et `décevant` dans les négatifs. Ces régularités sont fabriquées pour l'apprentissage et ne décrivent pas tous les avis possibles.

## Comprendre les maths derrière cette étape

### Calcul à la main : transformer un texte en nombres

Choisissons le vocabulaire ordonné `[« bon », « rapide »]`. Le texte « bon bon rapide » devient le vecteur de comptages `[2, 1]` : deux occurrences de « bon » et une de « rapide ». Le texte « rapide bon » devient `[1, 1]`. Avec cette représentation par comptage, « bon rapide » et « rapide bon » ont tous deux `[1, 1]` : l'ordre est perdu.

La pondération TF-IDF modifie ces comptages selon la fréquence des termes dans les documents. Ses valeurs numériques exactes dépendent de la formule et des options de la bibliothèque ; ne confonds pas comptage brut et TF-IDF. Le vocabulaire et ses poids doivent être appris sur les textes d'entraînement, puis appliqués aux autres textes. Voir [[M03 - Vecteurs matrices probabilités]].

## 4. Exercice guidé · Classer deux nouveaux avis

Construis un pipeline avec un `TfidfVectorizer` et une `LogisticRegression` de classification. Ajuste-le sur les six avis et leurs étiquettes, puis prédis les catégories de `service rapide fiable` et `produit lent décevant`. Affiche aussi les mots du vocabulaire appris et la forme du tableau transformé pour ces deux phrases.

Avant d'écrire le programme, identifie les mots qui semblent associés à chaque catégorie. Explique ensuite quelles données sont reçues par `fit` et par `predict`. Ces deux phrases démontrent l'utilisation du modèle ; sans étiquettes de référence et protocole d'évaluation, elles ne mesurent pas sa capacité de généralisation.

> [!tip]- Indice
> `make_pipeline` reçoit d'abord le vectoriseur puis le classifieur. Dans le pipeline créé ainsi, le vectoriseur est accessible avec `modele.named_steps["tfidfvectorizer"]`. Sa méthode `transform` renvoie les caractéristiques numériques des nouveaux textes.

> [!success]- Correction détaillée
> ```python
> from sklearn.feature_extraction.text import TfidfVectorizer
> from sklearn.linear_model import LogisticRegression
> from sklearn.pipeline import make_pipeline
>
> textes = [
>     "service rapide agréable", "produit fiable agréable",
>     "accueil rapide fiable", "service lent décevant",
>     "produit cassé décevant", "accueil lent cassé",
> ]
> classes = ["positif", "positif", "positif", "negatif", "negatif", "negatif"]
> modele = make_pipeline(TfidfVectorizer(), LogisticRegression())
> modele.fit(textes, classes)
> nouveaux = ["service rapide fiable", "produit lent décevant"]
> print("Prédictions :", modele.predict(nouveaux))
> vectoriseur = modele.named_steps["tfidfvectorizer"]
> print("Vocabulaire :", vectoriseur.get_feature_names_out())
> print("Forme des caractéristiques :", vectoriseur.transform(nouveaux).shape)
> ```
> `fit` reçoit six textes et six étiquettes alignées. Le vectoriseur apprend son vocabulaire sur ces textes, les transforme en caractéristiques numériques puis le classifieur s'ajuste. `predict` reçoit deux nouveaux textes, les transforme avec le vocabulaire appris et renvoie une catégorie pour chacun. La forme du tableau transformé a deux lignes et une colonne par terme retenu. Les catégories sont des prédictions, pas des preuves de qualité générale.

## 5. Faire attention aux mots inconnus et aux données proches

Essaie de transformer un texte constitué uniquement de mots absents du vocabulaire appris : tu obtiendras une ligne sans valeur non nulle avec ce vectoriseur. La prédiction éventuelle du modèle ne suffit pas à interpréter le sens de la phrase.

Pour une évaluation réelle, il faut des textes étiquetés réservés, et la séparation doit se faire **avant** l'apprentissage du vocabulaire. Des copies ou variantes presque identiques d'un même message réparties entre entraînement et test peuvent produire une évaluation trompeuse. Les accents, la négation, le contexte et les catégories sous-représentées sont aussi des pistes à examiner.

## 6. Sans le modèle · La limite de l'ordre

Considère `"chien mord homme"` et `"homme mord chien"`. Construis le tableau de comptes pour `chien`, `homme`, `mord`. Pourquoi ce tableau seul ne permet-il pas de distinguer le rôle de chacun dans la phrase ? Propose ensuite deux avis dont la négation mérite un test.

> [!success]- Proposition de réponse
> Chacune des phrases contient une fois chacun des trois mots : les deux lignes de comptes sont identiques. Le sac de mots simple perd leur ordre. On peut aussi tester des avis comme `"produit bon"` et `"produit pas bon"` avec leurs étiquettes réelles : le mot `pas` change les comptes, mais il faut vérifier si le modèle en exploite correctement le sens.

## 7. Une piste pour continuer

Un modèle **préentraîné** possède des paramètres ajustés auparavant sur d'autres données. Il peut fournir des représentations plus riches ou être adapté à une tâche, mais il faut examiner ses données d'origine, ses limites, son coût et sa pertinence. Aucun modèle préentraîné n'est téléchargé dans ce chapitre.

## Point de passage

Peux-tu tracer texte → vocabulaire appris → nombres → catégorie, expliquer pourquoi le vocabulaire doit être appris sur l'entraînement et donner une limite d'un sac de mots ? Continue avec [[37 - Séries temporelles|les données dans le temps]]. [Guide scikit-learn : caractéristiques textuelles](https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction).
