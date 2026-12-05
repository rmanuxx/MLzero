# 38 · Mettre un modèle à disposition localement

> [!info] Vocabulaire du chapitre
> inférence : utilisation d’un modèle entraîné pour prédire ; persistance : enregistrement pour réutilisation. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[37 - Séries temporelles|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[39 - Projet final de bout en bout|Suivant →]]

## Objectif

Un modèle entraîné doit recevoir des données au bon format et appliquer les mêmes transformations que pendant l'apprentissage. Tu vas enregistrer un pipeline local, le recharger depuis une source de confiance et écrire une fonction qui vérifie ses entrées avant une prédiction.

Cet exercice est une démonstration locale, pas un service de production. Il utilise le jeu Iris intégré à scikit-learn, sans téléchargement de données.

## 1. Le trajet d'une demande

```text
apprentissage → pipeline ajusté → fichier local → chargement de confiance
    → vérifier quatre mesures → pipeline.predict → nom de classe
```

Le pipeline regroupe la mise à l'échelle et le classifieur. Lors de la prédiction, les mêmes paramètres de mise à l'échelle appris sont appliqués avant le modèle. Enregistrer seulement le classifieur ferait perdre cette préparation, nécessaire à la reproduction du calcul.

Le jeu Iris utilise quatre mesures en centimètres, dans cet ordre : longueur du sépale, largeur du sépale, longueur du pétale, largeur du pétale. Notre fonction acceptera une liste ou un tuple contenant exactement quatre nombres Python finis et non négatifs, dans cet ordre. Cette vérification ne prouve pas que la fleur appartient effectivement au domaine du jeu Iris.

## 2. Fichier de modèle et confiance

`joblib.dump` enregistre un objet Python ; `joblib.load` le reconstruit. **Ne charge que des fichiers provenant d'une source de confiance** : les formats fondés sur pickle, dont joblib, peuvent exécuter du code arbitraire au chargement. Un fichier téléchargé ou reçu d'une personne inconnue ne doit pas être chargé simplement pour voir son contenu.

Conserve aussi les versions de Python et des bibliothèques, la liste des caractéristiques, leurs unités et le contexte d'entraînement. La compatibilité entre versions n'est pas garantie. L'exemple choisit une création exclusive : il refuse de remplacer un fichier existant. Si le nom est déjà pris, choisis un autre nom libre dans les deux programmes, au lieu d'écraser un artefact.

## Comprendre les maths derrière cette étape

### Calcul à la main : de la demande à la prédiction

Un service reçoit une liste ordonnée de caractéristiques. Dans un exemple simplifié où un modèle calcule `2 × x + 1`, l'entrée `x = 3` donne `2 × 3 + 1 = 7`. La fonction de prédiction reçoit la valeur dans la structure attendue, applique les éventuelles transformations apprises puis renvoie le résultat.

La validation de l'entrée vérifie par exemple le nombre de valeurs et leur type avant ce calcul ; elle ne prouve pas que 7 sera correct dans la réalité. Un modèle réel peut utiliser plusieurs caractéristiques et transformations. Leur ordre et leurs unités doivent correspondre à ceux employés pendant l'entraînement. Voir [[M03 - Vecteurs matrices probabilités]] pour suivre plusieurs entrées.

## 3. Exercice guidé · Préparer et utiliser un pipeline

Crée deux scripts dans un dossier d'atelier. Le premier entraîne un pipeline avec `StandardScaler` et `LogisticRegression` sur Iris, enregistre le pipeline et ses métadonnées dans un **nouveau** fichier `iris_modele.joblib`, puis affiche la prédiction d'une fleur de mesures 5,1 ; 3,5 ; 1,4 ; 0,2 cm.

Le second charge exclusivement ce fichier que tu viens de créer, vérifie qu'une entrée est une liste ou un tuple de quatre nombres finis non négatifs, puis prédit le nom de la classe. Essaie la même fleur et compare sa prédiction à celle du premier script. Teste aussi une entrée de trois valeurs, une valeur négative et une valeur `True`.

Ici, toutes les données Iris servent à fabriquer l'artefact de démonstration : **aucun score indépendant de qualité n'est obtenu**. Un vrai projet évaluera sa méthode sur un test séparé avant de mettre le modèle à disposition.

> [!tip]- Indice 1 · Enregistrer
> Le pipeline se construit avec `make_pipeline`. En Python, ouvrir un nouveau fichier avec le mode `"xb"` échoue si ce nom existe déjà ; `joblib.dump` accepte ce fichier ouvert pour écrire l'objet.

> [!tip]- Indice 2 · Vérifier
> `bool` est une sous-classe de `int` en Python : vérifie explicitement que la valeur n'est pas un booléen. `math.isfinite` teste si un nombre est fini. Pour prédire une ligne de quatre caractéristiques, passe `[mesures]` à `predict`.

> [!success]- Correction · Entraîner et enregistrer
> ```python
> import platform
> import joblib
> import sklearn
> from sklearn.datasets import load_iris
> from sklearn.linear_model import LogisticRegression
> from sklearn.pipeline import make_pipeline
> from sklearn.preprocessing import StandardScaler
>
> iris = load_iris()
> pipeline = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
> pipeline.fit(iris.data, iris.target)
> artefact = {
>     "pipeline": pipeline,
>     "noms": iris.target_names,
>     "caracteristiques": iris.feature_names,
>     "python": platform.python_version(),
>     "sklearn": sklearn.__version__,
> }
> exemple = [[5.1, 3.5, 1.4, 0.2]]
> classe = pipeline.predict(exemple)[0]
> print("Prédiction avant sauvegarde :", iris.target_names[classe])
> try:
>     with open("iris_modele.joblib", "xb") as fichier:
>         joblib.dump(artefact, fichier)
> except FileExistsError:
>     print("Fichier déjà présent : choisis un autre nom libre.")
> else:
>     print("Modèle enregistré dans iris_modele.joblib")
> ```
> `fit` ajuste le scaler et le classifieur sur Iris. Le dictionnaire enregistre les deux avec les noms et versions. Le mode `xb` évite de remplacer un fichier existant. Si la création échoue, n'utilise pas le fichier déjà présent en supposant qu'il vient de cet essai.

> [!success]- Correction · Charger et prédire
> ```python
> import math
> import joblib
>
> # Charge uniquement le fichier local créé par le script précédent et reconnu fiable.
> artefact = joblib.load("iris_modele.joblib")
>
> def predire(mesures):
>     if not isinstance(mesures, (list, tuple)) or len(mesures) != 4:
>         raise ValueError("Fournis une liste ou un tuple de quatre mesures.")
>     for valeur in mesures:
>         if isinstance(valeur, bool) or not isinstance(valeur, (int, float)):
>             raise ValueError("Chaque mesure doit être un nombre Python.")
>         try:
>             finie = math.isfinite(valeur)
>         except OverflowError as erreur:
>             raise ValueError("Mesure trop grande pour être représentée.") from erreur
>         if not finie or valeur < 0:
>             raise ValueError("Chaque mesure doit être finie et non négative.")
>     classe = artefact["pipeline"].predict([mesures])[0]
>     return artefact["noms"][classe]
>
> print("Prédiction après chargement :", predire([5.1, 3.5, 1.4, 0.2]))
> print("Python d'entraînement :", artefact["python"])
> print("scikit-learn d'entraînement :", artefact["sklearn"])
> ```
> La fonction reçoit une séquence, vérifie sa forme et chaque valeur, puis fournit une ligne au pipeline. `predict` renvoie une classe ; l'indice 0 prend la première et `noms` fournit son libellé. La prédiction de la même entrée doit être identique avant sauvegarde et après chargement dans cet environnement.

## 4. Sans le modèle · Tester les entrées

Écris des appels à `predire` pour une liste de trois valeurs, une chaîne, un booléen, un nombre négatif et l'infini. Pour chaque appel, intercepte seulement `ValueError` et affiche son message. Vérifie ensuite qu'une liste de quatre nombres valides donne une prédiction. Pourquoi refuser ces cas ne garantit-il pas que les mesures sont adaptées au modèle ?

> [!success]- Proposition de correction
> ```python
> essais = [[1, 2, 3], "texte", [1, 2, True, 4],
>           [1, 2, -1, 4], [1, 2, float("inf"), 4], [10**1000, 2, 3, 4]]
> for essai in essais:
>     try:
>         print(predire(essai))
>     except ValueError as erreur:
>         print("Entrée refusée :", erreur)
> print(predire([5.1, 3.5, 1.4, 0.2]))
> ```
> Les six entrées invalides sont refusées ; la dernière donne un libellé. L'entier extrêmement grand produit une erreur de représentation que la fonction transforme explicitement en `ValueError`. Une valeur finie et non négative peut néanmoins être dans la mauvaise unité, hors du domaine connu ou simplement erronée : ces contrôles ne vérifient pas tout.

## Point de passage

Explique pourquoi on enregistre le pipeline entier, pourquoi le chargement exige une source fiable et ce que la fonction vérifie. Poursuis avec le [[39 - Projet final de bout en bout|projet final]]. [Persistance des modèles scikit-learn](https://scikit-learn.org/stable/model_persistence.html).
