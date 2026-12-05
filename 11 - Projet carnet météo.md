# 11 · Projet de niveau débutant : le carnet météo

> [!info] Vocabulaire du chapitre
> projet : problème à résoudre en combinant plusieurs notions ; résultat attendu : comportement à vérifier. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[10 - Fichiers modules et imports|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[12 - Exemples caractéristiques et cible|Niveau suivant →]]

## Mission

Une petite station possède un fichier texte avec un relevé de température par ligne. Certains relevés sont manquants ou mal écrits. Tu vas construire un programme qui lit ce fichier, identifie les valeurs utilisables et produit un résumé compréhensible.

Ce projet réunit ce que tu as appris : chaînes, nombres, listes, boucles, conditions, fonctions et paramètres, exceptions, fichiers et imports. Il n'est pas nécessaire de tout réussir du premier coup : construis une étape, teste-la, puis continue.

## 1. Préparer les données

Dans ton dossier d'atelier, crée `temperatures.txt` avec les lignes suivantes. Garde bien une ligne vide entre `soleil` et `22` :

```text
18
20
soleil

22
```

Le fichier est lu depuis le dossier courant du terminal, comme expliqué au chapitre 10. La ligne vide est la ligne 4 ; `soleil` est à la ligne 3. Le programme ne modifie pas ce fichier.

Avant de programmer, réponds sur papier : quelles lignes sont des nombres ? Combien y a-t-il de mesures valides ? Quel est leur minimum, leur maximum et leur moyenne ? La moyenne est la somme des valeurs divisée par leur nombre.

## 2. Résultat attendu

Pour le fichier ci-dessus, le programme doit :

1. Signaler `soleil` comme donnée invalide en précisant le numéro **3**.
2. Ignorer la ligne vide sans la compter comme température.
3. Conserver les mesures numériques 18, 20 et 22.
4. Afficher le nombre 3, le minimum 18, le maximum 22 et la moyenne 20.
5. Afficher un message compréhensible si aucune mesure valide n'est disponible ou si le fichier est introuvable.

La forme exacte de l'affichage peut varier ; la valeur et l'explication doivent rester justes. Un nombre décimal comme `18.5` est valide, un nombre négatif comme `-2` aussi. Nous choisissons de rejeter également `nan`, `inf` et `-inf` : `float` peut les convertir, mais ce ne sont pas des températures finies utilisables dans ce résumé.

## Contrôle mathématique indépendant du code

Dans le jeu de l’énoncé, les trois mesures valides sont 18, 20 et 22. La somme vaut `18 + 20 + 22 = 60`, le nombre de valeurs est 3, la moyenne est `60 / 3 = 20`, le minimum est 18 et le maximum est 22. La ligne non numérique et la ligne vide ne sont pas des mesures numériques et ne doivent pas entrer dans le diviseur.

Teste ensuite un fichier ne contenant aucune mesure valide : il doit produire le message prévu, sans calculer `0 / 0`. Cette vérification mathématique est indépendante de la forme du code. Si besoin, reprends [[M01 - Mathématiques pour les données]].

## 3. Dessiner le trajet des données

```text
fichier → texte → lignes → nombres valides → statistiques → affichage
```

Découpe le travail en deux fonctions :

| Fonction | Reçoit | Fait | Renvoie |
|---|---|---|---|
| `extraire_mesures(texte)` | le contenu du fichier sous forme de texte | examine les lignes, signale celles qui ne sont pas des nombres finis, ignore les lignes vides | une liste de nombres valides |
| `resumer(mesures)` | cette liste | calcule son nombre, minimum, maximum et moyenne si elle n'est pas vide | un dictionnaire de résultats, ou `None` si la liste est vide |

L'affichage de la ligne invalide est un effet visible de la première fonction. Les valeurs utiles, elles, sont **renvoyées** par `return` pour que le programme puisse les utiliser. Avec l'exemple, `extraire_mesures` renvoie `[18.0, 20.0, 22.0]`. `resumer` reçoit cette liste et renvoie un dictionnaire dont la clé `"moyenne"` vaut `20.0`.

## 4. Outils utiles avant de commencer

- `texte.splitlines()` renvoie une liste de lignes textuelles, sans les fins de ligne.
- `enumerate(lignes, start=1)` permet de parcourir chaque ligne avec son numéro, en commençant à 1 : `for numero, ligne in enumerate(...)` donne deux noms à chaque passage.
- `ligne.strip()` renvoie une chaîne sans les espaces aux extrémités. Une chaîne vide est fausse dans une condition. L'instruction `continue` passe directement au passage suivant de la boucle : ici elle sert à ignorer les lignes vides.
- `float(ligne)` renvoie un nombre lorsque le texte est convertible, sinon déclenche `ValueError`. `math.isfinite(nombre)` renvoie `True` pour un nombre fini, `False` pour `nan` et les infinis.
- `len`, `min`, `max` et `statistics.mean` reçoivent une liste. Il faut vérifier qu'elle n'est pas vide avant d'appeler les trois dernières pour ce projet.

## 5. Construire par étapes

### Étape A · Lecture

Dans `carnet_meteo.py`, lis `temperatures.txt` en UTF-8. Affiche temporairement le texte pour vérifier le chemin et la ligne vide. Si le fichier est absent, traite `FileNotFoundError` en affichant quel fichier manque. Ne traite pas toutes les exceptions comme si elles avaient la même cause.

### Étape B · Extraction

Écris `extraire_mesures(texte)`. Commence par une liste vide, parcours les lignes numérotées et retire les espaces aux extrémités. Ignore les lignes vides. Essaie de convertir les autres ; signale le numéro en cas de `ValueError`, puis signale séparément les nombres non finis. Ajoute chaque nombre fini à la liste et renvoie-la.

Teste cette fonction avec le fichier initial : la ligne 3 doit être signalée et la liste doit contenir trois nombres. La ligne 4 ne doit pas être signalée comme une erreur.

### Étape C · Résumé et affichage

Écris `resumer(mesures)`. Si la liste est vide, renvoie `None` avant de calculer. Sinon, construis un dictionnaire avec `"nombre"`, `"minimum"`, `"maximum"` et `"moyenne"`, puis renvoie-le. Dans le programme principal, vérifie le retour et affiche soit les quatre résultats, soit `Aucune mesure valide.`

## 6. À toi de jouer

Écris le programme complet dans `carnet_meteo.py` sans ouvrir le corrigé. Exécute-le depuis le dossier d'atelier avec le fichier préparé. Compare chaque valeur de ton résultat à ta prédiction. Les indices et le corrigé sont disponibles si tu bloques.

> [!tip]- Indice 1 · Lire le fichier
> `Path("temperatures.txt").read_text(encoding="utf-8")` renvoie le texte complet. Mets seulement cette lecture dans un `try` et traite `FileNotFoundError`. Dans le `else`, tu peux poursuivre lorsque la lecture réussit.

> [!tip]- Indice 2 · Convertir une ligne
> Après `propre = ligne.strip()`, une condition `if not propre:` suivie de `continue` ignore les lignes blanches. Mets `float(propre)` dans un petit `try` ; dans `except ValueError`, affiche le numéro et utilise `continue`.

> [!tip]- Indice 3 · Construire le résumé
> `if not mesures:` reconnaît une liste vide. Pour une liste non vide, un dictionnaire peut contenir `"nombre": len(mesures)` et les autres calculs.

> [!success]- Correction complète expliquée
> ```python
> from pathlib import Path
> import math
> import statistics
>
> def extraire_mesures(texte):
>     mesures = []
>     lignes = texte.splitlines()
>     for numero, ligne in enumerate(lignes, start=1):
>         propre = ligne.strip()
>         if not propre:
>             continue
>         try:
>             nombre = float(propre)
>         except ValueError:
>             print("Ligne", numero, "invalide :", propre)
>             continue
>         if not math.isfinite(nombre):
>             print("Ligne", numero, "non finie :", propre)
>             continue
>         mesures.append(nombre)
>     return mesures
>
> def resumer(mesures):
>     if not mesures:
>         return None
>     return {
>         "nombre": len(mesures),
>         "minimum": min(mesures),
>         "maximum": max(mesures),
>         "moyenne": statistics.mean(mesures),
>     }
>
> chemin = Path("temperatures.txt")
> try:
>     texte = chemin.read_text(encoding="utf-8")
> except FileNotFoundError:
>     print("Fichier introuvable :", chemin)
> else:
>     valeurs = extraire_mesures(texte)
>     resultat = resumer(valeurs)
>     if resultat is None:
>         print("Aucune mesure valide.")
>     else:
>         print("Nombre :", resultat["nombre"])
>         print("Minimum :", resultat["minimum"])
>         print("Maximum :", resultat["maximum"])
>         print("Moyenne :", resultat["moyenne"])
> ```
>
> Pour la ligne 3, `float("soleil")` déclenche `ValueError` : le numéro et la valeur sont affichés, puis `continue` passe à la ligne suivante. La ligne 4 est vide et ignorée. `extraire_mesures` renvoie `[18.0, 20.0, 22.0]`. `resumer` reçoit cette liste et renvoie un dictionnaire ; ses résultats sont 3, `18.0`, `22.0`, `20.0`. Si le fichier n'existe pas, seul le message de fichier introuvable est affiché et la lecture n'est pas poursuivie.

## 7. Vérifier avec plusieurs jeux d'essai

Utilise un fichier d'exercice différent ou garde une copie du fichier initial avant chaque modification. Chaque ligne de ce tableau décrit un essai séparé.

| Contenu ou situation | Attendu |
|---|---|
| `18`, `20`, `soleil`, ligne vide, `22` | ligne 3 invalide ; 3 mesures ; min 18, max 22, moyenne 20 |
| Fichier vide | `Aucune mesure valide.` |
| `soleil` seul | ligne 1 invalide, puis aucune mesure valide |
| ` -2 ` et `18.5` | deux mesures ; min -2, max 18.5, moyenne 8.25 |
| `nan` et `inf` | les deux lignes signalées comme non finies ; aucune mesure valide |
| Fichier absent | message `Fichier introuvable` avec son chemin |

Les espaces autour de ` -2 ` sont retirés par `strip`. Ces tests vérifient des comportements différents ; une seule exécution réussie ne suffit pas à démontrer que tous les cas sont traités.

## 8. Épreuve de passage sans modèle

Écris une fonction `au_dessus(mesures, seuil)` qui reçoit une liste de nombres et un seuil, puis **renvoie une nouvelle liste** contenant seulement les mesures strictement supérieures au seuil. Appelle-la avec `[18.0, 20.0, 22.0]` et `19`. Explique le passage des arguments aux paramètres, puis prédis et affiche la liste obtenue.

> [!tip]- Indice
> Crée une liste vide dans la fonction, parcours les mesures avec `for`, ajoute celles qui satisfont `mesure > seuil`, puis utilise `return`.

> [!success]- Proposition de correction
> ```python
> def au_dessus(mesures, seuil):
>     resultat = []
>     for mesure in mesures:
>         if mesure > seuil:
>             resultat.append(mesure)
>     return resultat
>
> selection = au_dessus([18.0, 20.0, 22.0], 19)
> print(selection)
> ```
> Le premier argument devient le paramètre `mesures` et 19 devient `seuil`. 18 ne dépasse pas 19 ; 20 et 22 le dépassent. La fonction renvoie `[20.0, 22.0]`, que l'appelant associe à `selection`. La liste d'entrée n'est pas modifiée.

## Passage au niveau suivant

Tu peux avancer si tu sais expliquer le trajet d'une ligne, les entrées et sorties des deux fonctions, pourquoi la liste vide doit être vérifiée et comment tester un fichier absent. Au prochain niveau, tu utiliseras ces bases pour comprendre [[12 - Exemples caractéristiques et cible|les exemples, caractéristiques et cibles]] d'un jeu de données.

