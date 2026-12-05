# 23 · Comparer à une règle naïve

> [!info] Vocabulaire du chapitre
> baseline : règle de référence simple ; comparaison : mesure des méthodes selon le même protocole. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[22 - Surapprentissage et sous-apprentissage|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[24 - Projet de régression et classification|Projet du niveau →]]

## Objectif

Un modèle complexe n'est utile que s'il apporte quelque chose à la question étudiée. Tu vas établir une règle de référence simple, l'évaluer sur les mêmes exemples que ton modèle et comprendre pourquoi l'accuracy seule peut masquer un problème.

## 1. Que ferait une règle très simple ?

Une **baseline**, ou règle de référence, donne un point de comparaison compréhensible. En régression, une possibilité est de prédire toujours la moyenne des cibles d'entraînement. Par exemple, si les durées d'entraînement sont 10, 20 et 30 minutes, la règle prévoit toujours 20 minutes.

Si deux durées observées en validation sont 15 et 25, les erreurs absolues de cette règle sont 5 et 5 minutes. Leur moyenne est 5 minutes. Un modèle plus élaboré doit être comparé avec la même mesure, sur ces mêmes observations, avant d'affirmer qu'il apporte une amélioration.

La moyenne de référence doit être calculée avec les cibles **d'entraînement uniquement**, pas avec les réponses de validation ou de test : sinon la règle reçoit une information qu'elle ne posséderait pas sur de nouvelles données.

## 2. Une baseline de classification

Une règle peut toujours annoncer la classe la plus fréquente dans l'entraînement. Supposons 100 messages de validation : 95 normaux et 5 indésirables. Une règle qui prédit toujours `normal` fait 95 bonnes prédictions sur 100, donc son accuracy vaut 0,95. Mais elle ne retrouve aucun indésirable : le rappel pour cette classe est `0 / 5 = 0`.

Il n'y a aucune prédiction positive dans cet exemple : la précision pour les indésirables a un dénominateur nul et n'est pas définie par la formule ordinaire. Une bibliothèque peut appliquer une convention configurable ; il faut lire sa documentation et préciser cette convention, pas présenter automatiquement ce cas comme une performance ordinaire.

La baseline peut donc sembler bonne selon l'accuracy tout en échouant sur l'objectif de détection. Choisir une métrique demande de réfléchir à la classe rare et aux conséquences des erreurs.

## 3. Comparer équitablement

Pour comparer deux méthodes :

1. Sépare d'abord les données en entraînement et validation, en gardant un test final distinct si tu dois évaluer le modèle choisi.
2. Ajuste chaque méthode avec le **même entraînement**. La règle majoritaire apprend sa classe fréquente dans cette partie.
3. Produis des prédictions sur la **même validation**, puis utilise les mêmes mesures adaptées à la question.
4. Examine aussi les erreurs par classe. Si tu choisis une méthode ou des réglages à partir de la validation, ne présente pas cette même validation comme un test final indépendant.

Des transformations peuvent être nécessaires selon le modèle. Si elles apprennent des paramètres à partir des données, elles doivent être ajustées sur l'entraînement seulement. Ici les deux méthodes illustrent une comparaison élémentaire sur les mêmes données, sans recherche de réglage.

## Complément mathématique : comprendre avant de calculer

### Calculer une référence sans fuite

Supposons que les cibles d'entraînement soient 10, 20 et 30 minutes. Leur moyenne est `(10 + 20 + 30) / 3 = 20` minutes : une baseline constante prédit 20 pour chaque nouvelle ligne. Si les cibles de validation sont 15 et 25, les erreurs absolues sont 5 et 5 ; la MAE de validation est `(5 + 5) / 2 = 5` minutes.

Un modèle candidat doit être comparé sur les mêmes deux exemples avec la même mesure. `DummyRegressor(strategy="mean").fit(X_train, y_train)` apprend la constante à partir de `y_train`, pas des cibles de validation. Une petite erreur de référence ne prouve pas que la règle répond à tous les besoins : examine aussi les erreurs individuelles. Voir [[M01 - Mathématiques pour les données]].

## 4. Exercice guidé · Deux règles sur les fleurs Iris

Le jeu Iris intégré à scikit-learn décrit des fleurs de trois espèces au moyen de mesures. Sépare-le en entraînement et validation. Compare une règle qui prédit toujours la classe majoritaire de l'entraînement et un classifieur à trois voisins. Pour chacun, ajuste sur l'entraînement, prédis sur la même validation, puis affiche l'accuracy et la matrice de confusion.

Avant de coder, explique ce que prédit la règle majoritaire et pourquoi la matrice peut montrer des problèmes que l'accuracy ne détaille pas. Ici nous comparons des méthodes sur la validation ; nous ne disposons pas dans cet exercice d'un test final indépendant.

> [!tip]- Indice
> `load_iris(return_X_y=True)` renvoie les caractéristiques et les classes. `DummyClassifier(strategy="most_frequent")` construit la règle de référence ; `KNeighborsClassifier(n_neighbors=3)` construit l'autre classifieur. `confusion_matrix` place les classes réelles en lignes et les prédictions en colonnes.

> [!success]- Correction détaillée
> ```python
> from sklearn.datasets import load_iris
> from sklearn.dummy import DummyClassifier
> from sklearn.metrics import accuracy_score, confusion_matrix
> from sklearn.model_selection import train_test_split
> from sklearn.neighbors import KNeighborsClassifier
>
> X, y = load_iris(return_X_y=True)
> X_train, X_validation, y_train, y_validation = train_test_split(
>     X, y, test_size=0.3, random_state=42, stratify=y
> )
> modeles = [
>     ("majoritaire", DummyClassifier(strategy="most_frequent")),
>     ("voisins", KNeighborsClassifier(n_neighbors=3)),
> ]
> for nom, modele in modeles:
>     modele.fit(X_train, y_train)
>     predictions = modele.predict(X_validation)
>     print(nom, "accuracy", accuracy_score(y_validation, predictions))
>     print(confusion_matrix(y_validation, predictions))
> ```
> Chaque `fit` reçoit le même entraînement. Chaque `predict` reçoit la même validation. La règle majoritaire renvoie une seule classe déterminée à partir de l'entraînement ; en cas d'égalité, ne suppose pas laquelle sans vérifier le comportement de l'implémentation. La matrice montre pour chaque classe réelle vers quelles classes les prédictions vont. Comme la validation sert à comparer les méthodes, il faudrait un test distinct pour une évaluation finale après sélection.

## 5. Sans le modèle · Inspecter une confusion

Un modèle reconnaît bien deux espèces mais prédit souvent une autre classe pour la troisième. Dans la matrice, quelle partie regarder pour comprendre ces erreurs ? Pourquoi l'accuracy seule pourrait-elle cacher le détail ?

> [!success]- Proposition de réponse
> Regarde la ligne de la troisième classe réelle : les colonnes indiquent les classes prédites pour ses exemples. Les valeurs hors de sa diagonale montrent ses confusions. L'accuracy résume toutes les classes en un seul nombre et ne montre pas directement sur quelle classe les erreurs se concentrent.


## Point de passage

Peux-tu calculer une baseline sur l'entraînement uniquement, expliquer pourquoi deux méthodes doivent être évaluées sur la même partie et interpréter le rappel d'une classe rare ? Continue avec le [[24 - Projet de régression et classification|projet de niveau]]. [Référence scikit-learn : estimateurs naïfs](https://scikit-learn.org/stable/modules/model_evaluation.html#dummy-estimators).
