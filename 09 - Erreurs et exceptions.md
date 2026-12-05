# 09 · Comprendre et traiter les erreurs

> [!info] Vocabulaire du chapitre
> exception : signal d’erreur pendant l’exécution ; traceback : indication du chemin jusqu’à l’erreur. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[08 - Fonctions et paramètres|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[10 - Fichiers modules et imports|Suivant →]]

## Objectif

Une erreur n'est pas un verdict sur tes capacités : c'est une information sur ce qui a empêché le programme d'avancer ou sur un résultat à vérifier. Tu vas apprendre à lire un message, trouver la ligne concernée et traiter un cas prévu sans masquer toutes les erreurs.

Tu connais déjà les variables, les conversions, les conditions et les fonctions. Pour les expériences, crée un petit fichier `erreurs.py` ; exécute un exemple à la fois, car une exception non traitée arrête normalement le programme à la ligne concernée.

## 1. Trois situations différentes

**Erreur de syntaxe.** Python ne comprend pas la forme du code, par exemple une parenthèse non fermée dans `print("Bonjour"`. Il signale souvent `SyntaxError`. Vérifie aussi la ligne précédente : l'endroit signalé est un indice, pas toujours l'origine exacte.

**Exception pendant l'exécution.** Le code a une forme compréhensible mais une opération échoue, par exemple `int("vingt")`. `int` reçoit un texte qui ne représente pas un entier et déclenche `ValueError`. Les instructions suivantes ne s'exécutent pas normalement si rien ne traite cette exception.

**Erreur logique.** Le programme s'exécute mais son résultat ne correspond pas à la question. Par exemple, multiplier un prix par 3 au lieu de 4 produit un nombre sans forcément produire de message d'erreur. Comparer le résultat à un calcul attendu est indispensable.

## 2. Lire un traceback

Un message d'exception contient souvent un **traceback**, c'est-à-dire la trace des appels qui ont conduit à l'erreur. Lis d'abord sa dernière ligne : elle indique le type d'exception et souvent une description. Remonte ensuite vers ton fichier et son numéro de ligne. Si plusieurs fonctions sont impliquées, leurs appels sont indiqués dans la trace.

| Exception | Exemple possible | Question à se poser |
|---|---|---|
| `ValueError` | `int("vingt")` | Le texte a-t-il le bon format pour cette conversion ? |
| `IndexError` | accéder à l'indice 3 d'une liste de trois éléments | La position existe-t-elle ? |
| `KeyError` | lire une clé absente d'un dictionnaire | La clé est-elle présente ? |
| `ZeroDivisionError` | `4 / 0` | Le dénominateur peut-il être zéro ? |
| `FileNotFoundError` | ouvrir un fichier absent | Le chemin et le dossier courant sont-ils corrects ? |

La nature exacte du problème dépend du contexte. Ne modifie pas le programme au hasard : reproduis l'erreur, lis la trace, vérifie les valeurs utilisées et ne change qu'une chose à la fois.

## 3. Traiter une conversion prévue

```python
texte = input("Un entier : ")
try:
    nombre = int(texte)
except ValueError:
    print("Le texte ne représente pas un entier.")
else:
    print("Nombre augmenté :", nombre + 1)
```

`try` délimite ici l'opération à surveiller : la conversion. Si `int` réussit, `nombre` reçoit le résultat et le bloc `else` s'exécute. Si `int` déclenche `ValueError`, Python passe au bloc `except ValueError` et n'exécute pas le `else` associé. Les blocs `try`, `except` et `else` sont alignés ; leur contenu est indenté.

| Saisie | Trajet | Affichage |
|---|---|---|
| `20` | conversion réussie : 20 | `Nombre augmenté : 21` |
| `0` | conversion réussie : 0 | `Nombre augmenté : 1` |
| `vingt` | `ValueError` | message de format invalide |
| rien puis Entrée | `ValueError` pour le texte vide | message de format invalide |

Garder le `try` limité à la conversion aide à savoir quelle opération on traite. `except ValueError` cible une erreur prévue ; il ne doit pas être remplacé par un `except:` qui intercepterait silencieusement toutes sortes de problèmes. Afficher une explication donne à la personne un indice pour corriger sa saisie.

## 4. Format valide et valeur acceptable

`int("-4")` réussit : `-4` est un entier. Mais une application peut décider qu'un âge négatif ne convient pas. C'est une **règle sur la valeur**, distincte de l'erreur de conversion. Une condition après conversion peut vérifier cette règle. Une réponse qui n'est pas un entier et un entier hors plage sont deux cas différents.

## Atelier de raisonnement · Détecter un résultat faux

Une liste contient les prix `[2, 4, 6]`. À la main, sa moyenne est `(2 + 4 + 6) / 3 = 4`. Un programme qui divise la somme 12 par 2 affiche 6 sans lever d’exception : son calcul est valide pour Python, mais faux pour la question posée. C’est une erreur de logique.

> [!tip]- À prévoir
> Quel cas particulier peut provoquer une erreur si une fonction calcule `sum(valeurs) / len(valeurs)` ?

> [!success]- Vérification
> Avec une liste vide, `len(valeurs)` vaut zéro et la division lève `ZeroDivisionError`. Prévoyez un comportement adapté avant de diviser ; un test avec une liste connue permet aussi de repérer un résultat erroné sans exception.

## 5. Exercice guidé · Comprendre une saisie

Demande un âge écrit en entier. Si la conversion échoue, affiche `Entre un nombre entier.` Sinon, affiche l'âge augmenté de 1. Utilise un `try` qui ne couvre que la conversion. Avant de coder, prédis le résultat de `20`, `0`, `vingt` et d'une saisie vide ; teste chacun en relançant le programme.

> [!tip]- Indice
> Place `age = int(texte)` sous `try`. Le `except ValueError` affiche l'erreur ; le `else` utilise `age` uniquement lorsque la conversion a réussi.

> [!success]- Correction expliquée
> ```python
> texte = input("Âge entier : ")
> try:
>     age = int(texte)
> except ValueError:
>     print("Entre un nombre entier.")
> else:
>     print("Âge augmenté :", age + 1)
> ```
> Pour `20`, la conversion renvoie 20 puis l'affichage indique 21. Pour `0`, il indique 1. Pour `vingt` ou une réponse vide, la conversion déclenche `ValueError` ; le message apparaît et le calcul n'est pas exécuté.

## 6. Sans le modèle · Vérifier aussi une plage

Adapte le programme : après une conversion réussie, accepte seulement les âges de 0 à 120 inclus ; affiche un autre message pour un entier hors de cette plage. Prédiction : que doivent produire `-1`, `0`, `120`, `121` et `vingt` ? La plage est une règle choisie pour cet exercice.

> [!tip]- Indice
> Garde le traitement de `ValueError` et utilise un `if` dans le `else` de la conversion. La comparaison `0 <= age <= 120` vérifie les deux bornes incluses.

> [!success]- Proposition de correction
> ```python
> texte = input("Âge entier : ")
> try:
>     age = int(texte)
> except ValueError:
>     print("Entre un nombre entier.")
> else:
>     if 0 <= age <= 120:
>         print("Âge accepté :", age)
>     else:
>         print("Âge hors de la plage 0 à 120.")
> ```
> `0` et `120` sont acceptés ; `-1` et `121` sont des entiers hors plage ; `vingt` ne se convertit pas. Le premier problème concerne le format du texte, le second la règle métier.

## Point de passage

Peux-tu identifier le type d'une exception dans la dernière ligne du traceback, expliquer pourquoi un résultat faux n'entraîne pas toujours une exception et justifier un `try` limité ? Passe ensuite aux [[10 - Fichiers modules et imports|fichiers et modules]].

