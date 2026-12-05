# 10 · Fichiers, modules et imports

> [!info] Vocabulaire du chapitre
> chemin : emplacement d’un fichier ; module : fichier ou ensemble de code que l’on peut importer. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[09 - Erreurs et exceptions|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[11 - Projet carnet météo|Projet du niveau →]]

## Objectif

Ton programme peut garder des données dans un fichier pour les retrouver lors d'une autre exécution. Il peut aussi réutiliser des outils fournis par Python dans des modules. Tu vas lire un fichier de relevés, comprendre les chemins et les imports, puis écrire un résultat dans un nouveau fichier d'exercice.

Tu connais les chaînes, listes, boucles, fonctions et les erreurs. Travaille dans un dossier d'atelier que tu peux modifier et garde tes fichiers importants à l'écart des exercices.

## 1. Un fichier et son chemin

Un **chemin** indique où trouver un fichier. `mesures.txt` est un chemin relatif : il est résolu à partir du **dossier courant du processus**, généralement celui du terminal depuis lequel tu as lancé Python. Il ne dépend pas automatiquement du dossier où se trouve le script. Un chemin absolu identifie un emplacement complet, par exemple sous Windows `C:\\atelier\\mesures.txt`.

Dans PowerShell, `Get-Location` indique le dossier courant. Pour éviter la confusion dans cet exercice, ouvre le terminal dans le dossier contenant le script et `mesures.txt`. Si le fichier est absent, sa lecture peut provoquer `FileNotFoundError` : vérifie son nom, son extension et ton dossier courant.

## 2. Importer des outils

Un **module** est un fichier ou ensemble de code organisé sous un nom. La bibliothèque standard de Python fournit notamment `pathlib` et `statistics` :

```python
from pathlib import Path
import statistics
```

La première ligne rend disponible le nom `Path`, fourni par `pathlib`. Un objet `Path` représente un chemin ; il ne crée pas le fichier à lui seul. La deuxième permet d'accéder à `statistics.mean` : `statistics` est le module et `mean` la fonction de moyenne qu'il fournit. N'appelle pas ton propre fichier `statistics.py` ou `pathlib.py` : il pourrait gêner l'import du module attendu.

## 3. Lire le texte puis le convertir

Crée `mesures.txt` dans le dossier courant avec exactement trois lignes :

```text
18
20
22
```

Crée ensuite `lire_mesures.py` dans le même dossier :

```python
from pathlib import Path

chemin = Path("mesures.txt")
texte = chemin.read_text(encoding="utf-8")
lignes = texte.splitlines()
print(lignes)
```

`Path("mesures.txt")` construit un objet représentant le chemin. `read_text` lit le contenu complet et renvoie une chaîne ; `encoding="utf-8"` précise comment interpréter les octets du fichier en texte. `splitlines()` reçoit cette chaîne comme objet et renvoie une liste de chaînes séparées par les fins de ligne. Ici l'affichage est `['18', '20', '22']` : ce sont encore des textes, pas des nombres.

## 4. Transformer les lignes en nombres

```python
from pathlib import Path
import statistics

texte = Path("mesures.txt").read_text(encoding="utf-8")
valeurs = []
for ligne in texte.splitlines():
    valeurs.append(float(ligne))
print(statistics.mean(valeurs))
```

À chaque passage, `float` reçoit une ligne telle que `"18"` et renvoie `18.0`. `append` ajoute ce nombre à la liste. Après les trois passages, `valeurs` vaut `[18.0, 20.0, 22.0]`. `statistics.mean` reçoit cette liste non vide et renvoie `20.0`, que `print` affiche. Une ligne comme `soleil` provoque `ValueError` lors de sa conversion ; une liste vide ne permet pas ici de calculer la moyenne. Le projet suivant traitera ces cas explicitement.

## 5. Écrire sans écraser ton travail

`open` peut ouvrir un fichier. Le mode `"x"` crée un **nouveau** fichier et échoue avec `FileExistsError` s'il existe déjà : c'est utile pour un premier essai sans remplacer un résultat. Choisis un nom d'exercice libre dans ton dossier :

```python
with open("rapport_exercice.txt", "x", encoding="utf-8") as fichier:
    fichier.write("Moyenne : 20.0\n")
```

`open` reçoit le chemin, le mode et l'encodage. `with` ouvre un bloc pendant lequel `fichier` représente le fichier ouvert ; en quittant le bloc, Python le ferme, même si une exception se produit dans ce bloc. `write` reçoit le texte et l'écrit ; `\n` représente une fin de ligne. Si le fichier existe, utilise un autre nom libre pour l'exercice.

Le mode `"w"` ouvre pour écriture et **tronque un fichier existant** : n'utilise ce mode que lorsque tu veux réellement remplacer son contenu. Le mode `"a"` ouvre pour ajouter en fin de fichier ; il peut créer le fichier s'il manque. Une lecture ne modifie pas le fichier, mais une écriture change son contenu.

## Atelier de raisonnement · Du fichier au calcul

Un fichier contient trois lignes : `2`, `4`, `6`. Après lecture et séparation, les éléments sont les textes `"2"`, `"4"`, `"6"`. Après conversion, ce sont les nombres 2, 4 et 6. Leur somme vaut 12 et leur moyenne `12 / 3 = 4`. La lecture ne convertit pas automatiquement les chaînes en nombres.

> [!tip]- À prévoir
> Si une quatrième ligne est vide et que l’on décide de l’ignorer, par combien faut-il diviser ? Que faire si aucune ligne valide ne reste ?

> [!success]- Vérification
> La ligne vide ne représente aucune mesure : on divise par 3, pas 4. Si aucune valeur valide ne reste, on évite de diviser par zéro et on affiche un résultat adapté. [[M01 - Mathématiques pour les données]] détaille la moyenne.

## 6. Exercice guidé · Lire trois relevés

Avec `mesures.txt` contenant 18, 20 et 22 sur trois lignes, écris un programme qui lit le fichier en UTF-8, transforme chaque ligne en nombre et affiche le nombre de mesures et leur moyenne. Prédis les deux résultats et trace le passage d'une ligne texte à un nombre.

> [!tip]- Indice
> Utilise `Path(...).read_text`, `splitlines`, une liste vide, `append(float(ligne))`, puis `len` et `statistics.mean`.

> [!success]- Correction expliquée
> ```python
> from pathlib import Path
> import statistics
>
> texte = Path("mesures.txt").read_text(encoding="utf-8")
> valeurs = []
> for ligne in texte.splitlines():
>     valeurs.append(float(ligne))
> print("Nombre :", len(valeurs))
> print("Moyenne :", statistics.mean(valeurs))
> ```
> Les sorties sont `Nombre : 3` et `Moyenne : 20.0`. La première ligne `"18"` devient `18.0` ; après les trois passages la liste contient trois nombres. La fonction `mean` renvoie leur moyenne à `print`.

## 7. Sans le modèle · Éviter les lignes blanches

Dans une copie d'exercice de `mesures.txt`, ajoute une ligne vide entre deux nombres. Adapte la lecture pour ignorer les lignes vides ou composées seulement d'espaces. Vérifie que les trois mesures et la moyenne restent identiques. Quelle erreur se produisait si on passait une chaîne vide à `float` ?

> [!tip]- Indice
> `ligne.strip()` renvoie une nouvelle chaîne sans les espaces et retours aux extrémités. Une chaîne vide est considérée comme fausse dans une condition.

> [!success]- Proposition de correction
> ```python
> from pathlib import Path
> import statistics
>
> texte = Path("mesures.txt").read_text(encoding="utf-8")
> valeurs = []
> for ligne in texte.splitlines():
>     propre = ligne.strip()
>     if propre:
>         valeurs.append(float(propre))
> print(len(valeurs))
> print(statistics.mean(valeurs))
> ```
> Les résultats sont 3 et `20.0`. `float("")` déclenche `ValueError` ; la condition évite de convertir les lignes vides. Cette version suppose encore au moins une valeur numérique et aucune ligne non numérique : le projet suivant traite ces autres cas.

## Point de passage

Peux-tu expliquer d'où vient un chemin relatif, ce que renvoient `read_text`, `splitlines` et `float`, et pourquoi le mode `"x"` est adapté à un nouveau fichier d'exercice ? Tu es prêt pour le [[11 - Projet carnet météo|carnet météo]].

