# 16 · Explorer un CSV avec pandas

> [!info] Vocabulaire du chapitre
> DataFrame : tableau de données pandas ; filtre : condition qui sélectionne des lignes. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[15 - Tableaux NumPy|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[17 - Régression classification et regroupement|Suivant →]]

## Objectif et prérequis

Tu sais lire un fichier texte, utiliser des listes et repérer les lignes et les colonnes d'un tableau. Tu vas maintenant lire un fichier CSV avec pandas, sélectionner certaines lignes, calculer un résumé et exporter le résultat. Nous suivrons les données à chaque étape.

## 1. Qu'est-ce qu'un CSV ?

Un fichier **CSV** est un fichier texte qui représente des lignes et des colonnes séparées par un caractère, souvent une virgule. La première ligne peut contenir les noms de colonnes, appelés **en-têtes**. Selon le fichier, le séparateur peut être différent : un point-virgule est également courant. Il faut connaître ce format avant la lecture.

Dans ton dossier d'atelier, crée un fichier `maisons.csv` avec ce contenu fictif :

```text
ville,surface,prix
A,40,80
B,60,120
A,80,160
```

Chaque ligne décrit une maison : ville fictive A ou B, surface en m² et prix en milliers d'unités. Par exemple, la première maison est en ville A, mesure 40 m² et coûte 80 milliers. Le nom `maisons.csv` est un chemin relatif au **dossier courant du terminal** ; vérifie le dossier avant de lancer le programme.

## 2. Vérifier pandas

Depuis PowerShell, dans le dossier `atelier_ml`, vérifie l'environnement du parcours :

```powershell
.\.venv\Scripts\python.exe -c "import pandas; print(pandas.__version__)"
```

Si une version s'affiche, pandas est importable avec cet interpréteur. Si le module manque, il peut être installé dans cet environnement avec `.\.venv\Scripts\python.exe -m pip install pandas`. Ne recrée pas l'environnement existant pour ce chapitre. Une autre installation de Python peut avoir d'autres bibliothèques.

## 3. Charger et observer

```python
import pandas as pd

table = pd.read_csv("maisons.csv")
print(table)
print(table.head())
```

`import pandas as pd` rend pandas disponible sous le nom court `pd`. `pd.read_csv` reçoit le chemin, lit le fichier et renvoie un **DataFrame** : un tableau pandas avec des noms de colonnes et un index de lignes. Dans cet exemple, la première ligne du fichier fournit les noms et la virgule est le séparateur par défaut.

Le tableau contient trois lignes de données ; pandas affiche normalement des indices 0, 1 et 2 à gauche. Ces indices sont des repères de lignes dans le DataFrame, pas une colonne présente dans notre fichier initial. `table.head()` renvoie les premières lignes ; ici elles tiennent toutes dans le résultat par défaut. La fonction n'efface rien.

Si le fichier utilise des points-virgules, `pd.read_csv("fichier.csv", sep=";")` précise le séparateur. Un chemin incorrect peut provoquer `FileNotFoundError`. Un nom de colonne différent ou un espace inattendu dans l'en-tête peut conduire à `KeyError` lorsqu'on cherche une colonne.

## 4. Sélectionner les colonnes puis les lignes

```python
print(table["ville"])
masque = table["ville"] == "A"
print(masque)
selection = table[masque]
print(selection)
```

`table["ville"]` sélectionne la colonne `ville`. La comparaison à `"A"` est appliquée à chaque ligne et produit une série de booléens appelée ici **masque** : vrai pour l'indice 0, faux pour 1, vrai pour 2. `table[masque]` renvoie les lignes dont le masque est vrai, en conservant leurs indices d'origine 0 et 2.

La sélection contient donc les maisons `(A, 40, 80)` et `(A, 80, 160)`. Le tableau initial reste disponible dans `table`. Une valeur absente dans un fichier peut être représentée par pandas comme donnée manquante ; ne la confonds pas avec zéro et n'invente pas de remplacement sans examiner son sens. Nous approfondirons ce sujet au chapitre 25.

## 5. Résumer et exporter sans mauvaise surprise

`selection["prix"].mean()` reçoit les valeurs numériques de la colonne sélectionnée et renvoie leur moyenne. Pour les deux prix 80 et 160, le calcul est `(80 + 160) / 2 = 120`.

La méthode `selection.to_csv("ville_a.csv", index=False)` écrit le tableau dans un fichier CSV ; `index=False` évite d'ajouter l'index pandas comme colonne dans ce fichier. **Attention : `to_csv` peut remplacer un fichier existant portant ce nom.** Choisis un nom de sortie libre dans ton dossier d'exercice et vérifie qu'il n'existe pas avant de lancer l'export. Après l'export, rouvre le fichier pour vérifier les colonnes et les deux lignes.

## Complément mathématique : comprendre avant de calculer

### Vérifier une sélection par le calcul

Pour les deux maisons de la ville A, les surfaces sont 40 et 80 m² : leur moyenne est `(40 + 80) / 2 = 60` m². Leurs prix sont 80 et 160 milliers, donc leur prix moyen est `120` milliers. Il est important de ne pas additionner surfaces et prix : leurs unités ne sont pas les mêmes.

Après le filtre, `selection["surface"].mean()` calcule la moyenne de la colonne des lignes retenues. Avant de comparer avec le calcul manuel, vérifie qu'il y a bien deux lignes et qu'aucune valeur manquante n'a changé le nombre de valeurs effectivement prises en compte. Voir [[M01 - Mathématiques pour les données]].

## 6. Exercice guidé · Les maisons de la ville A

Lis le fichier fourni, affiche les premières lignes, sélectionne les maisons de la ville A, calcule le prix moyen de cette sélection et exporte-la dans un nouveau fichier `ville_a.csv`. Avant de coder, indique les indices retenus, le nombre de lignes, les prix utilisés et la moyenne attendue.

> [!tip]- Indice
> La condition est `table["ville"] == "A"`. Utilise-la comme masque entre les crochets de `table`. Pour l'export, assure-toi d'abord que le nom de destination est libre.

> [!success]- Correction détaillée
> ```python
> import pandas as pd
>
> table = pd.read_csv("maisons.csv")
> print(table.head())
> masque = table["ville"] == "A"
> selection = table[masque]
> print(selection)
> print("Prix moyen :", selection["prix"].mean())
> selection.to_csv("ville_a.csv", index=False)
> ```
> Le masque est vrai, faux, vrai ; la sélection a deux lignes, avec les prix 80 et 160. La moyenne affichée est `120.0`. Le fichier exporté contient l'en-tête et ces deux maisons, sans colonne d'index supplémentaire. `to_csv` écrit le résultat ; ce n'est pas une simple opération d'affichage.

## 7. Sans le modèle · Relire pour vérifier

Relis le fichier exporté avec `pd.read_csv`, affiche-le et vérifie le nombre de lignes ainsi que la moyenne des surfaces. Calcule d'abord cette moyenne à la main. Que vérifierais-tu si les noms de colonnes n'étaient pas ceux que tu attends ?

> [!success]- Proposition de correction
> ```python
> import pandas as pd
>
> resultat = pd.read_csv("ville_a.csv")
> print(resultat)
> print("Nombre de lignes :", len(resultat))
> print("Surface moyenne :", resultat["surface"].mean())
> ```
> Il y a 2 lignes et la moyenne des surfaces 40 et 80 est `60.0`. La relecture construit un nouveau DataFrame, avec ses propres indices. Si les colonnes ne correspondent pas, vérifie l'en-tête du fichier et son séparateur.


## Point de passage

Explique le trajet CSV → DataFrame → masque → lignes sélectionnées → export, et pourquoi `index=False` ne protège pas un fichier existant contre un remplacement. Continue avec [[17 - Régression classification et regroupement|les grandes questions du machine learning]]. [Tutoriels pandas](https://pandas.pydata.org/docs/getting_started/intro_tutorials/).
