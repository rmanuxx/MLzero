# 02 · Valeurs, variables et types

> [!info] Vocabulaire du chapitre
> variable : nom associé à une valeur ; type : nature de cette valeur. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[01 - Installer Python et lancer un fichier|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[03 - Texte nombres et conversions|Suivant →]]

## Ce que tu vas apprendre

Dans le chapitre précédent, tu as affiché directement du texte et des calculs. Maintenant, tu vas donner un nom à une valeur, la réutiliser et observer son type. Tu as seulement besoin de savoir créer et lancer un fichier Python, et d'avoir vu `print`.

Pour essayer les exemples, crée `variables.py` dans ton dossier d'atelier, enregistre-le puis lance-le comme au [[01 - Installer Python et lancer un fichier|chapitre 01]]. Modifie le fichier, enregistre et relance-le après chaque expérience.

## 1. Qu'est-ce qu'une valeur ?

Une **valeur** est une information que le programme peut utiliser. Voici quatre exemples :

| Écriture dans le code | Information | Type Python |
|---|---|---|
| `21` | un nombre entier | `int` |
| `21.5` | un nombre à virgule, écrit avec un point | `float` |
| `"21"` | un texte contenant les caractères 2 et 1 | `str` |
| `True` | la valeur booléenne « vrai » | `bool` |

Un booléen peut valoir `True` ou `False`. Nous l'utiliserons pour décider dans le [[05 - Conditions|chapitre sur les conditions]]. En Python, les majuscules comptent : `True` est une valeur booléenne, alors que `"True"` est du texte.

Le **type** indique la nature d'une valeur et les opérations que Python peut effectuer avec elle. `21` et `"21"` peuvent sembler identiques à l'écran, mais le premier est un nombre et le second du texte. Ne te fie donc pas uniquement à leur affichage.

## 2. Donner un nom à une valeur

```python
temperature = 21
print(temperature)
```

La première ligne associe le nom `temperature` à la valeur `21` : on parle d'**affectation**. La seconde demande à Python de lire la valeur associée à ce nom et de la transmettre à `print`. Résultat :

```text
21
```

Le nom `temperature` est une **variable**. Tu peux imaginer une étiquette qui désigne une valeur ; plus tard, la même étiquette pourra désigner une autre valeur. L'analogie de la boîte est utile au début, mais il suffit ici de retenir que Python associe un nom à une valeur.

Attention : `print(temperature)` lit la variable ; `print("temperature")` affiche le mot `temperature`, car les guillemets indiquent du texte. Un nom doit être affecté avant d'être lu : `print(soleil)` sans affectation préalable produit une erreur `NameError`.

## 3. Faire évoluer une variable

Avant d'exécuter cet exemple, prédis les deux valeurs affichées :

```python
temperature = 21
print(temperature)
temperature = temperature + 2
print(temperature)
```

Suivons précisément la troisième ligne :

1. Python lit la valeur actuelle de `temperature` : `21`.
2. Il calcule `21 + 2`, ce qui donne `23`.
3. Il associe ensuite `23` au nom `temperature`.

Le premier `print` affiche `21`, le second `23`. Dans cette instruction, `=` est une **affectation**, pas une affirmation mathématique disant qu'un nombre est égal à lui-même plus deux. L'expression à droite est calculée avant l'association au nom situé à gauche.

## 4. Découvrir le type avec `type`

```python
mesure = 21.5
print(type(mesure))
```

La fonction `type` reçoit la valeur `21.5` et **renvoie** son type. Ce résultat est ensuite transmis à `print`, qui l'affiche, par exemple sous la forme `<class 'float'>`. `type` et `print` ont donc deux rôles : la première renvoie une information et la seconde l'affiche.

La distinction apparaîtra à nouveau quand tu écriras tes propres fonctions. Pour le moment, lis les appels imbriqués de l'intérieur vers l'extérieur : `mesure` → valeur `21.5` → type `float` → affichage.

## 5. Nommer ses variables

Choisis un nom qui décrit l'information : `temperature`, `prix_unitaire` ou `nombre_livres`. Un nom peut contenir des lettres, des chiffres après le premier caractère et `_` ; il ne peut pas contenir d'espace. Python distingue `prix` et `Prix`. Évite de nommer une variable `print` ou `type`, car cela masquerait ces fonctions dans le programme.

## Atelier de raisonnement · Suivre une valeur

Un livre coûte 7 €. On stocke ce prix dans `prix`. Deux livres coûtent `7 × 2 = 14 €`. Si on écrit `prix = prix + 3`, Python lit l’ancien prix 7, calcule 10, puis associe 10 au nom `prix` ; il ne résout pas une équation mathématique. Avec le nouveau prix, deux livres coûtent 20 €.

> [!tip]- À faire avant d’exécuter
> Si `nombre = 4`, que valent `nombre` puis `nombre * 3` après `nombre = nombre + 1` ?

> [!success]- Vérification
> `nombre` vaut 5, puis `nombre * 3` vaut 15. Pour vérifier, affiche les deux expressions avec `print`. L’addition met à jour le nom seulement si tu affectes son résultat.

## 6. Exercice guidé · Suivre une température

Un relevé commence à 18 degrés. Il augmente de 3 degrés. Dans `releve.py` :

1. Associe `18` à `temperature`.
2. Affiche la température puis son type.
3. Augmente la température de 3 en réutilisant la variable.
4. Affiche la nouvelle valeur. Avant l'exécution, note les valeurs attendues et justifie-les.

> [!tip]- Indice
> Pour modifier le nom, calcule d'abord `temperature + 3` à droite de `=`. Pour examiner son type, utilise `type(temperature)` à l'intérieur de `print`.

> [!success]- Correction détaillée
> ```python
> temperature = 18
> print(temperature)
> print(type(temperature))
> temperature = temperature + 3
> print(temperature)
> ```
> La sortie est `18`, puis `<class 'int'>`, puis `21`. À l'avant-dernière ligne, Python lit 18, calcule 18 + 3 et associe 21 au même nom. `type` reçoit la valeur 18 et renvoie le type `int` ; `print` affiche ce résultat.

## 7. Sans le modèle · Calculer un petit total

Un article coûte `2.5` unités et tu en prends 4. Crée une variable pour le prix, une pour la quantité et une pour le résultat de leur multiplication. Affiche le total et son type. Avant l'exécution, écris le calcul attendu. Le type de résultat te paraît-il entier ou décimal ?

> [!tip]- Indice
> La multiplication s'écrit `*`. La variable du total peut être associée au résultat de `prix * quantite`.

> [!success]- Proposition de correction
> ```python
> prix = 2.5
> quantite = 4
> total = prix * quantite
> print(total)
> print(type(total))
> ```
> Python calcule `2.5 * 4` : l'affichage est `10.0`, puis `<class 'float'>`. Le résultat est de type `float` dans cet exemple, même si sa valeur mathématique est un nombre entier. Les flottants sont des approximations pour certains calculs ; le prochain chapitre y revient.

## Point de passage

Peux-tu expliquer sans exécuter ce qu'affichent `x = 4`, `x = x + 3`, puis `print(x)` ? Quelle différence y a-t-il entre `print(x)` et `print("x")` ? Si tu sais suivre l'ancienne valeur, le calcul puis la nouvelle association, passe au [[03 - Texte nombres et conversions|chapitre 03]].


> [!tip] Développer le raisonnement
> Le [[L00 - Parcours logique et raisonnement|parcours de logique]] accompagne les bases Python. Les [[V00 - Ateliers visuels Python et ML|ateliers visuels]] se concentrent désormais sur le machine learning.
