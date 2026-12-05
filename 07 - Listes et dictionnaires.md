# 07 · Listes et dictionnaires : ranger plusieurs valeurs

> [!info] Vocabulaire du chapitre
> collection : ensemble organisé de valeurs ; clé : élément qui permet de retrouver une valeur dans un dictionnaire. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[06 - Boucles|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[08 - Fonctions et paramètres|Suivant →]]

## Objectif et prérequis

Tu sais utiliser des variables, des conditions et des boucles. Tu vas maintenant conserver plusieurs relevés dans une liste, retrouver une valeur par sa position, puis regrouper des informations nommées dans un dictionnaire. Tu apprendras aussi à distinguer une copie d'un second nom pour la même liste, un piège fréquent quand on prépare des données.

Crée `releves_listes.py`, enregistre et exécute les petits exemples l'un après l'autre. Avant chaque résultat, fais une prédiction.

## 1. Une liste : plusieurs valeurs dans un ordre

```python
mesures = [18, 21, 23]
print(mesures)
print(len(mesures))
```

Les crochets construisent une **liste**, et les virgules séparent ses éléments. `mesures` désigne une liste de trois entiers. `len(mesures)` reçoit cette liste et renvoie le nombre d'éléments, 3 ; `print` affiche ce résultat. La liste peut être vide : `[]` contient zéro élément. Ici nous utilisons des nombres, même si Python accepte aussi d'autres valeurs.

### Retrouver un élément par son indice

Un **indice** désigne une position. Python commence à 0 :

| Expression | Position | Valeur |
|---|---|---:|
| `mesures[0]` | première | 18 |
| `mesures[1]` | deuxième | 21 |
| `mesures[2]` | troisième | 23 |
| `mesures[-1]` | dernière | 23 |

Pour trois éléments, `mesures[3]` demande une quatrième position inexistante et produit `IndexError`. Le nombre d'éléments est 3 mais le dernier indice positif est 2. Retrouver une valeur ne la supprime pas.

### Extraire une tranche

`mesures[0:2]` produit une nouvelle liste extérieure contenant les éléments d'indice 0 jusqu'à l'indice 2 **exclu** : `[18, 21]`. `mesures[1:]` donne `[21, 23]`. L'écriture `debut:fin` rappelle `range` : le début est inclus, la fin exclue. L'extraction ne modifie pas la liste d'origine.

## 2. Modifier et parcourir une liste

Une liste est **modifiable** :

```python
mesures = [18, 21, 23]
mesures[1] = 20
print(mesures)
```

L'affectation remplace l'élément à l'indice 1 : le résultat est `[18, 20, 23]`. Pour parcourir tous les relevés :

```python
mesures = [18, 21, 23]
for mesure in mesures:
    print(mesure)
```

À chaque passage, `mesure` désigne successivement 18, 21 puis 23. La boucle parcourt directement les valeurs. Elle ne change pas la liste dans cet exemple.

## 3. Les méthodes utiles

Une **méthode** est une fonction associée à une valeur. Dans `mesures.append(25)`, le point indique que nous appelons la méthode `append` sur la liste `mesures`, avec l'argument 25. Cette méthode ajoute un élément à la liste et renvoie `None`, une valeur spéciale indiquant ici qu'elle ne renvoie pas la liste modifiée.

| Instruction | Effet sur la liste | Valeur renvoyée |
|---|---|---|
| `mesures.append(25)` | ajoute 25 à la fin | `None` |
| `mesures.extend([26, 27])` | ajoute chacun des deux éléments à la fin | `None` |
| `mesures.pop()` | retire le dernier élément si la liste n'est pas vide | la valeur retirée |
| `mesures.sort()` | trie cette liste sur place | `None` |
| `sorted(mesures)` | laisse l'original intact | une nouvelle liste triée |

`append([26, 27])` ajoute **une seule valeur**, la liste `[26, 27]`, alors que `extend([26, 27])` ajoute deux nombres. Pour afficher une liste après `sort`, appelle d'abord `mesures.sort()`, puis `print(mesures)` ; `print(mesures.sort())` affiche `None`, la valeur renvoyée par la méthode.

```python
valeurs = [20, 18, 22]
classees = sorted(valeurs)
print(valeurs)   # [20, 18, 22]
print(classees)  # [18, 20, 22]
```

`sorted` reçoit la liste et renvoie une nouvelle liste triée ; `valeurs` reste dans son ordre initial. Pour une liste vide, `pop()` sans argument provoque `IndexError` car il n'y a rien à retirer.

## 4. Deux noms ou deux listes ?

Prédis les deux affichages :

```python
mesures = [20, 18]
autre = mesures
autre.append(22)
print(mesures)
print(autre)
```

Les deux noms désignent la **même liste**. `append` modifie cette liste ; les deux affichages donnent `[20, 18, 22]`. L'affectation `autre = mesures` n'a pas copié les éléments.

Pour obtenir une autre liste extérieure, utilise `copy` :

```python
mesures = [20, 18]
copie = mesures.copy()
copie.append(22)
print(mesures)  # [20, 18]
print(copie)    # [20, 18, 22]
```

`copy()` renvoie une nouvelle liste extérieure ; ajouter un élément à l'une ne l'ajoute pas à l'autre. Cette copie est **superficielle** : si un élément est lui-même une liste modifiable, les deux listes extérieures peuvent encore désigner la même liste intérieure.

```python
lignes = [[1, 2], [3, 4]]
copie = lignes.copy()
copie[0].append(9)
print(lignes)  # [[1, 2, 9], [3, 4]]
```

`copie[0]` et `lignes[0]` désignent la même liste intérieure `[1, 2]` ; la modification est visible depuis les deux. Pour des copies imbriquées indépendantes, il faut une démarche adaptée, étudiée plus tard ; ne suppose pas que `copy()` duplique tout ce qui est à l'intérieur.

## 5. Un dictionnaire : retrouver par une clé

Une liste permet un accès par position. Un **dictionnaire** associe des **clés** à des valeurs :

```python
station = {"lieu": "cour", "temperature": 21}
print(station["lieu"])
print(station["temperature"])
```

Les accolades construisent ici un dictionnaire. Chaque paire `clé: valeur` associe par exemple la clé textuelle `"lieu"` à la valeur `"cour"`. Les affichages sont `cour` et `21`. Un dictionnaire peut contenir une liste comme valeur, par exemple `{"lieu": "cour", "mesures": [18, 21]}`.

Pour ajouter ou remplacer une valeur : `station["temperature"] = 22`. Si tu demandes directement une clé absente, par exemple `station["humidite"]`, Python produit `KeyError`. `station.get("humidite", 0)` reçoit une clé et une valeur de repli : il renvoie 0 si la clé manque, sans l'ajouter au dictionnaire. Si la clé existe, il renvoie sa valeur, même si celle-ci vaut `None`.

Pour parcourir les couples :

```python
for cle, valeur in station.items():
    print(cle, valeur)
```

`items()` fournit les couples clé-valeur ; à chaque passage, `cle` et `valeur` reçoivent ceux d'une paire. La première ligne d'affichage pour la station initiale est `lieu cour`.

## Atelier de raisonnement · Positions et longueur

Pour `prix = [4, 7, 9]`, les positions sont 0, 1 et 2. Il y a trois valeurs, donc `len(prix)` vaut 3, mais `prix[3]` est hors limites : les indices vont de 0 à 2. Leur somme vaut `4 + 7 + 9 = 20` et leur moyenne `20 / 3 ≈ 6,67`.

> [!tip]- À prévoir
> Quelle valeur obtient-on avec `prix[-1]` ? Peut-on calculer la moyenne d’une liste vide en divisant sa somme par sa longueur ?

> [!success]- Vérification
> `prix[-1]` vaut 9 : l’indice négatif −1 désigne la dernière valeur. Une liste vide a une longueur de 0, donc cette division est impossible ; vérifie d’abord qu’elle contient des valeurs. Voir [[M01 - Mathématiques pour les données]].

## 6. Exercice guidé · Relevés d'une station

La station de la cour a relevé 20, 18 et 22 degrés. Crée une liste avec ces valeurs. Fais une copie extérieure, ajoute 24 à la copie, puis affiche les deux listes. Utilise `sorted` pour afficher la copie triée sans changer son ordre. Enfin, crée un dictionnaire avec le lieu et la liste originale ; affiche le lieu et le nombre de mesures originales.

Avant de coder, écris les deux listes attendues après l'ajout. Pourquoi le nombre de mesures originales doit-il rester 3 ?

> [!tip]- Indice
> `copy()` renvoie une nouvelle liste extérieure ; `len` reçoit une liste et renvoie sa taille. Dans le dictionnaire, tu peux utiliser les clés `"lieu"` et `"mesures"`.

> [!success]- Correction détaillée
> ```python
> mesures = [20, 18, 22]
> copie = mesures.copy()
> copie.append(24)
> print(mesures)
> print(copie)
> classees = sorted(copie)
> print(classees)
> station = {"lieu": "cour", "mesures": mesures}
> print(station["lieu"])
> print(len(station["mesures"]))
> ```
> Les affichages sont `[20, 18, 22]`, `[20, 18, 22, 24]`, `[18, 20, 22, 24]`, `cour`, puis `3`. L'ajout modifie uniquement la copie extérieure. `sorted` renvoie une autre liste ; `len` reçoit la liste associée à la clé `"mesures"` et renvoie 3.

## 7. Sans le modèle · Comparer une liste et son alias

Crée `notes = [12, 15]` et `alias = notes`. Ajoute 18 par `alias`, puis affiche `notes`. Ensuite, crée une copie extérieure de `notes`, retire le dernier élément avec `pop`, conserve la valeur retirée dans une variable et affiche la copie, la valeur retirée et `notes`. Prédiction : que contiendra chaque liste ?

> [!success]- Proposition de correction
> ```python
> notes = [12, 15]
> alias = notes
> alias.append(18)
> print(notes)
> copie = notes.copy()
> retiree = copie.pop()
> print(copie)
> print(retiree)
> print(notes)
> ```
> On voit `[12, 15, 18]`, puis `[12, 15]`, `18`, et à nouveau `[12, 15, 18]`. `alias` partage l'original, mais `copie` est une autre liste extérieure. `pop` renvoie la valeur retirée de la copie.

## Point de passage

Explique la différence entre `mesures[1]` et `station["lieu"]`, entre `append` et `extend`, puis entre `alias = mesures` et `mesures.copy()`. Tu es prêt à transmettre ces collections à tes propres [[08 - Fonctions et paramètres|fonctions]]. [Documentation Python : structures de données](https://docs.python.org/3/tutorial/datastructures.html).

