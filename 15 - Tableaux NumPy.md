# 15 · Tableaux NumPy : organiser les nombres

> [!info] Vocabulaire du chapitre
> tableau : structure de valeurs ; dimension : axe du tableau ; forme : tailles de ses axes. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[14 - Lire et tracer des graphiques|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[16 - Explorer des CSV avec pandas|Suivant →]]

## Objectif et prérequis

Tu sais manipuler une liste Python et représenter des observations avec leurs caractéristiques. Nous allons découvrir NumPy, une bibliothèque qui fournit notamment des tableaux numériques, puis comprendre leur forme et sélectionner des données. Tu n'as pas besoin de savoir entraîner un modèle.

Imagine trois maisons. Chaque ligne contient la surface en m² puis le nombre de pièces :

```text
             surface  pièces
maison A        40       1
maison B        60       2
maison C        80       3
```

Nous avons 3 observations et 2 caractéristiques. Garder ces dimensions en tête évite de confondre lignes et colonnes.

## 1. Vérifier NumPy dans l'atelier

Le [[00 - Parcours Python et ML|sommaire]] indique l'environnement `.venv` de l'atelier. Depuis le terminal PowerShell ouvert dans ce dossier, vérifie son import :

```powershell
.\.venv\Scripts\python.exe -c "import numpy; print(numpy.__version__)"
```

Si l'import fonctionne, une version s'affiche. Si le chemin échoue, vérifie ton dossier courant et l'existence de `.venv`. Si NumPy manque dans cet environnement, tu peux l'installer avec `.\.venv\Scripts\python.exe -m pip install numpy`. Les exemples suivants se lancent avec ce même interpréteur ; ils ne garantissent pas que NumPy est présent pour un autre Python.

## 2. Créer un tableau et lire sa forme

```python
import numpy as np

maisons = np.array([[40, 1], [60, 2], [80, 3]])
print(maisons)
print(maisons.shape)
```

`import numpy as np` rend NumPy disponible sous le nom court `np`. `np.array` reçoit ici une liste de trois lignes et renvoie un tableau NumPy ; `maisons` désigne ce tableau. L'attribut `shape` décrit ses dimensions : il se lit sans parenthèses. La sortie est :

```text
[[40  1]
 [60  2]
 [80  3]]
(3, 2)
```

`(3, 2)` signifie 3 lignes et 2 colonnes. L'affichage des espaces peut varier. Une liste simple `np.array([40, 60, 80])` a pour forme `(3,)` : elle possède une dimension de trois éléments, et non deux dimensions `(3, 1)`. Ces formes ne sont pas interchangeables dans toutes les fonctions.

## 3. Sélectionner une valeur, une ligne, une colonne

Les indices commencent à 0 comme dans les listes. Pour un tableau à deux dimensions, écris `[indice_ligne, indice_colonne]` :

| Expression | Lecture | Résultat |
|---|---|---|
| `maisons[0, 0]` | première ligne, première colonne | `40` |
| `maisons[1, 1]` | deuxième ligne, deuxième colonne | `2` |
| `maisons[0]` | toute la première ligne | tableau contenant `40` et `1` |
| `maisons[:, 0]` | toutes les lignes, première colonne | surfaces `40`, `60`, `80` |
| `maisons[:, 1]` | toutes les lignes, deuxième colonne | pièces `1`, `2`, `3` |

Le `:` signifie ici « toutes les positions de cette dimension ». Par exemple, `maisons[:, 0]` conserve toutes les lignes et sélectionne la colonne d'indice 0. Le résultat a la forme `(3,)`. Un indice inexistant peut provoquer `IndexError`.

## 4. Calculer sur des valeurs

```python
surfaces = maisons[:, 0]
print(surfaces + 10)
print(np.mean(surfaces))
```

Dans cet exemple, `surfaces + 10` calcule une nouvelle valeur pour chaque surface : `[50, 70, 90]`. Il ne modifie pas `maisons` par cette seule expression. `np.mean` reçoit les trois surfaces et renvoie leur moyenne : `(40 + 60 + 80) / 3 = 60.0`.

Ne confonds pas ce comportement avec celui d'une liste Python : `[1, 2] * 2` répète la liste et donne `[1, 2, 1, 2]`, tandis que `np.array([1, 2]) * 2` multiplie chaque élément et donne un tableau contenant 2 et 4.

Un tableau NumPy possède un type de données `dtype` pour ses éléments ; NumPy peut convertir les valeurs lors de la création pour leur donner un type commun. Pour l'instant, nous travaillons avec des valeurs numériques de même nature.

**Attention aux vues :** certaines sélections NumPy, dont des tranches courantes comme `maisons[:, 0]`, peuvent partager les données du tableau d'origine. Modifier une telle sélection peut donc modifier l'original. Si une copie indépendante est nécessaire, utilise explicitement `.copy()` et vérifie ton intention. Ici nous ne modifions pas la sélection.

## Complément mathématique : comprendre avant de calculer

### La forme comme comptage des données

Dans le tableau de trois maisons à deux colonnes, `3 × 2 = 6` valeurs sont rangées : 3 observations et 2 caractéristiques. La forme `(3, 2)` le décrit ; elle ne signifie pas que chaque ligne contient six valeurs. La sélection `maisons[:, 0]` conserve trois surfaces et sa forme devient `(3,)`.

À la main, la moyenne de ces surfaces est `(40 + 60 + 80) / 3 = 60`. `np.mean(maisons[:, 0])` reçoit la sélection et calcule cette moyenne. Si l'on avait sélectionné les pièces avec l'indice 1, on obtiendrait une autre question et une moyenne de 2. La forme seule n'indique ni l'unité ni le sens d'une colonne. Pour revoir la moyenne, consulte [[M01 - Mathématiques pour les données]].

## 5. Exercice guidé · Le tableau des maisons

Construis le tableau des trois maisons du début du chapitre. Affiche sa forme, sélectionne les surfaces puis affiche leur moyenne. Avant de coder, écris la forme attendue et calcule la moyenne à la main. Explique ce que signifie chaque nombre de la forme.

> [!tip]- Indice
> `np.array` reçoit une liste de lignes. Pour toutes les surfaces, sélectionne toutes les lignes et la colonne 0 avec `[:, 0]`.

> [!success]- Correction détaillée
> ```python
> import numpy as np
>
> maisons = np.array([[40, 1], [60, 2], [80, 3]])
> print(maisons.shape)
> surfaces = maisons[:, 0]
> print(surfaces)
> print(np.mean(surfaces))
> ```
> Les sorties indiquent `(3, 2)`, les surfaces `[40 60 80]`, puis `60.0`. Il y a trois lignes et deux colonnes. `np.mean` reçoit les surfaces sélectionnées et renvoie leur moyenne.

## 6. Sans le modèle · Nombre moyen de pièces

Avec le même tableau, sélectionne la colonne des pièces, affiche sa forme et calcule sa moyenne. Avant d'exécuter, calcule `(1 + 2 + 3) / 3` et indique pourquoi cette colonne a l'indice 1.

> [!success]- Proposition de correction
> ```python
> import numpy as np
>
> maisons = np.array([[40, 1], [60, 2], [80, 3]])
> pieces = maisons[:, 1]
> print(pieces.shape)
> print(np.mean(pieces))
> ```
> Les résultats sont `(3,)` et `2.0`. La première colonne a l'indice 0 et la seconde l'indice 1. La sélection contient une valeur pour chacune des trois maisons.


## Point de passage

Peux-tu expliquer ce que représentent `(3, 2)` et `(3,)`, lire `[1, 0]` et distinguer une nouvelle expression d'une sélection qui peut partager ses données ? Poursuis avec [[16 - Explorer des CSV avec pandas|pandas et les CSV]]. [Guide débutant NumPy](https://numpy.org/doc/stable/user/absolute_beginners.html).
