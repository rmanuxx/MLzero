# 39 · Projet final : mener une étude complète

> [!info] Vocabulaire du chapitre
> jeu de test : données réservées à l’évaluation finale ; rapport : présentation des résultats et de leurs limites. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[38 - Mettre un modèle à disposition|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[40 - Regroupement et apprentissage par renforcement|Spécialisations →]]

## Mission

Tu vas mener une étude de classification de la question initiale jusqu'au rapport. Le but est de montrer ton raisonnement : lire les données, définir une référence, comparer des modèles sans fuite, évaluer le choix sur un test indépendant et expliquer les limites. Suis les étapes une par une ; n'ouvre le corrigé qu'après avoir essayé.

## 1. La question et les données

Nous utilisons le jeu `load_wine` intégré à scikit-learn, sans téléchargement. Il contient **178 observations**, **13 caractéristiques numériques** issues de mesures chimiques et **3 classes**. L'objectif pédagogique est de prédire une classe à partir de ces mesures. Consulte `jeu.DESCR` et `jeu.feature_names` pour comprendre la provenance, les colonnes et leur contexte avant d'interpréter les résultats.

Si tu as déjà travaillé sur ce jeu, il ne constitue plus une épreuve entièrement nouvelle pour toi ; tu peux suivre l'exercice pour apprendre le protocole, puis tenter une étude autonome sur un autre jeu pertinent. Le jeu est limité : il ne représente pas nécessairement tous les produits, régions ou méthodes de mesure.

## 2. Le contrat de l'expérience

Une ligne de `X` représente une observation et contient 13 nombres ; la valeur correspondante de `y` est une classe parmi trois. Ne place pas la classe cible dans les caractéristiques. Assure-toi que les informations utilisées seraient disponibles au moment où la prédiction est demandée.

Avant de consulter le test, fixe ce protocole :

1. Réserver 20 % des lignes pour le **test final**, avec un partage stratifié et `random_state=42`.
2. Sur le reste, appelé **développement**, comparer trois candidats sur les mêmes cinq plis stratifiés : une baseline qui prédit la classe majoritaire, une régression logistique avec mise à l'échelle dans un pipeline, et une forêt aléatoire.
3. Choisir l'accuracy moyenne de validation la plus élevée. En cas d'égalité exacte, garder le premier candidat dans l'ordre présenté : baseline, logistique, forêt.
4. Réajuster uniquement le candidat choisi sur tout le développement, puis prédire et évaluer une fois sur le test final.

Avec 178 lignes, 20 % arrondis donnent 36 lignes de test et 142 de développement. La graine aide à reproduire le partage dans les mêmes conditions ; elle ne prouve pas que celui-ci représente toutes les situations futures.

## 3. Pourquoi ces choix ?

La **baseline majoritaire** indique ce qu'une règle simple peut obtenir. Les cinq plis donnent plusieurs scores de validation pour chaque candidat. La mise à l'échelle de la régression logistique se trouve dans un pipeline pour être apprise séparément dans chaque pli d'entraînement, et non sur toutes les données avant séparation.

L'accuracy est la proportion de classes correctement prédites : elle est simple à lire, mais peut masquer des erreurs importantes pour certaines classes. La matrice de confusion complétera l'analyse. Si les coûts d'erreurs diffèrent, une autre métrique ou un autre protocole pourrait être nécessaire.

## Comprendre les maths derrière cette étape

### Calcul à la main : lire une matrice de confusion

Pour deux classes, imaginons une matrice dont les lignes sont les classes réelles et les colonnes les classes prédites : `[[7, 3], [2, 8]]`. Parmi les 10 exemples réellement de classe 0, 7 sont prédits 0 et 3 sont prédits 1 ; parmi les 10 exemples réellement de classe 1, 2 sont prédits 0 et 8 sont prédits 1.

Il y a `7 + 8 = 15` prédictions correctes sur 20 : l'accuracy est `15 / 20 = 0,75`. Pour la classe 1, la précision est `8 / (3 + 8)` et le rappel `8 / (2 + 8)`. La matrice du projet comporte trois classes : applique le même raisonnement à ses lignes et colonnes, en vérifiant l'ordre des étiquettes. Voir [[M03 - Vecteurs matrices probabilités]] et [[21 - Mesurer les erreurs]].

## 4. Énoncé : de la donnée au résultat

Crée `projet_final.py` dans l'atelier. Avant de coder, dessine le trajet : données → séparation → validation croisée → choix → réajustement → test → rapport.

1. Charge `load_wine`, affiche la forme de `X`, le nombre de cibles, les noms de caractéristiques et les classes. Lis la description du jeu.
2. Réserve les 36 lignes de test et vérifie que `X` et `y` restent alignés.
3. Construis les trois candidats et les cinq plis définis dans le contrat. Pour chaque candidat, affiche ses cinq accuracies et leur moyenne de validation.
4. Choisis selon la règle fixée, puis recrée un modèle non entraîné et ajuste-le sur tout le développement.
5. Prédis le test une seule fois. Affiche la taille de la sortie, l'accuracy, la matrice de confusion et jusqu'à cinq erreurs avec la classe réelle et la classe prédite. En l'absence d'erreur, affiche-le clairement.
6. Rédige le rapport demandé plus bas à partir des valeurs réellement observées, sans changer les candidats après avoir regardé le test.

Avant l'exécution, explique à quoi sert la baseline et pourquoi le scaler est dans le pipeline. Vérifie également que les plis de validation sont identiques pour tous les candidats : sinon la comparaison est moins directe.

> [!tip]- Indice 1 · Préparer les plis
> `StratifiedKFold(n_splits=5, shuffle=True, random_state=42)` décrit le découpage. Utilise le même objet de découpage et les mêmes données de développement pour chaque `cross_val_score`.

> [!tip]- Indice 2 · Sélectionner
> Garde un meilleur score initial inférieur aux scores possibles, puis parcours les candidats dans l'ordre. Mets à jour le choix uniquement si la nouvelle moyenne est strictement supérieure : cela conserve le premier en cas d'égalité.

> [!tip]- Indice 3 · Réajuster
> `clone(candidat)` crée un nouvel estimateur avec les mêmes réglages, sans les paramètres appris d'un autre ajustement. `predict(X_test)` renvoie une prédiction par ligne du test.

> [!success]- Correction complète
> ```python
> from sklearn.base import clone
> from sklearn.datasets import load_wine
> from sklearn.dummy import DummyClassifier
> from sklearn.ensemble import RandomForestClassifier
> from sklearn.linear_model import LogisticRegression
> from sklearn.metrics import accuracy_score, confusion_matrix
> from sklearn.model_selection import StratifiedKFold, cross_val_score, train_test_split
> from sklearn.pipeline import make_pipeline
> from sklearn.preprocessing import StandardScaler
>
> jeu = load_wine()
> X, y = jeu.data, jeu.target
> print("Formes X et y :", X.shape, y.shape)
> print("Caractéristiques :", jeu.feature_names)
> print("Classes :", jeu.target_names)
> X_dev, X_test, y_dev, y_test = train_test_split(
>     X, y, test_size=0.2, random_state=42, stratify=y
> )
> print("Lignes développement et test :", len(X_dev), len(X_test))
>
> plis = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
> candidats = [
>     ("baseline", DummyClassifier(strategy="most_frequent")),
>     ("logistique", make_pipeline(StandardScaler(), LogisticRegression(max_iter=2000))),
>     ("forêt", RandomForestClassifier(n_estimators=100, random_state=42)),
> ]
> meilleur_score = -1.0
> meilleur_nom = None
> meilleur_candidat = None
> for nom, candidat in candidats:
>     scores = cross_val_score(candidat, X_dev, y_dev, cv=plis, scoring="accuracy")
>     moyenne = scores.mean()
>     print(nom, "scores :", scores, "moyenne :", moyenne)
>     if moyenne > meilleur_score:
>         meilleur_score = moyenne
>         meilleur_nom = nom
>         meilleur_candidat = candidat
>
> choisi = clone(meilleur_candidat)
> choisi.fit(X_dev, y_dev)
> predictions = choisi.predict(X_test)
> print("Choix sur validation :", meilleur_nom)
> print("Prédictions et lignes de test :", len(predictions), len(y_test))
> print("Accuracy test final :", accuracy_score(y_test, predictions))
> print("Matrice :", confusion_matrix(y_test, predictions, labels=[0, 1, 2]))
> erreurs_affichees = 0
> for vraie, predite in zip(y_test, predictions):
>     if vraie != predite:
>         print("Classe réelle :", vraie, "classe prédite :", predite)
>         erreurs_affichees = erreurs_affichees + 1
>         if erreurs_affichees == 5:
>             break
> print("Erreurs affichées :", erreurs_affichees)
> ```
> `cross_val_score` entraîne des copies d'un candidat sur quatre plis et évalue sur le cinquième, cinq fois. Le même découpage reproductible est utilisé pour chaque candidat. Le pipeline de régression apprend son scaler dans chaque entraînement de pli. Le choix utilise uniquement les moyennes de validation ; `clone` crée le modèle à réajuster sur le développement. Le test final reçoit ensuite une prédiction par ligne, soit 36 au total. Les lignes de la matrice sont les classes réelles, les colonnes les classes prédites. Le compteur affiche zéro si aucune erreur n'est présente.

## 5. Rapport : rendre l'étude vérifiable

Écris ton rapport en français en utilisant les nombres **effectivement affichés** par ton exécution :

- La question, la source du jeu, son nombre de lignes et de caractéristiques, la cible et les limites de ce jeu.
- Les tailles développement/test, la graine, la méthode de validation et la façon dont l'alignement de `X` et `y` est préservé.
- La baseline, les candidats, leurs cinq scores et leurs moyennes de validation, la métrique, la règle de sélection et le choix obtenu.
- Le score et la matrice du modèle choisi sur le test, ainsi que des exemples d'erreurs s'il y en a. Si aucune erreur ne figure dans ce test, écris-le sans en déduire que le modèle ne se trompera jamais.
- Au moins deux limites : taille et provenance du jeu, éventuelles dépendances entre observations, biais de collecte, classes ou coûts d'erreur, différences possibles avec les données futures.

Précise que l'accuracy moyenne du candidat choisi a servi à le sélectionner et n'est pas une évaluation finale indépendante. Si plusieurs candidats sont proches, explique aussi ce qu'il faudrait examiner avant une décision pratique : erreurs par classe, complexité, coût, stabilité et contexte d'utilisation.

## 6. Épreuve d'autonomie

Sans recopier le code, explique le chemin d'une ligne depuis ses 13 mesures jusqu'à la classe prédite. Puis réponds : où choisirais-tu un hyperparamètre ? Pourquoi ne peux-tu pas le régler en essayant plusieurs valeurs sur le test final et conserver ensuite ce test comme contrôle indépendant ?

> [!success]- Proposition de réponse
> La ligne passe d'abord dans les transformations apprises du pipeline si le modèle choisi en possède, puis dans le classifieur qui renvoie une classe. Les hyperparamètres se comparent sur le développement au moyen d'une validation adaptée. Si le test sert à choisir parmi les valeurs, il influence le choix ; une évaluation indépendante exige ensuite des données restées hors de ces décisions.

## Terminer le parcours

Tu as mené l'étude lorsque tu peux reproduire son protocole, justifier ses choix et communiquer ce que ses résultats ne prouvent pas. Tu peux ensuite explorer [[40 - Regroupement et apprentissage par renforcement|les pistes de spécialisation]]. [Documentation du jeu Wine](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_wine.html).
