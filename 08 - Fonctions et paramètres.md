# 08 · Fonctions et paramètres : faire circuler les valeurs

> [!info] Vocabulaire du chapitre
> paramètre : nom déclaré dans une fonction pour recevoir une valeur ; argument : valeur fournie lors de son appel. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[07 - Listes et dictionnaires|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[09 - Erreurs et exceptions|Suivant →]]

## Pourquoi ce chapitre est essentiel

Depuis le début, tu appelles des fonctions comme `print`, `int` et `len`. En machine learning, nous appellerons aussi des fonctions qui préparent des données, entraînent un modèle et calculent des mesures. Comprendre ce qu'une fonction **reçoit**, ce qu'elle **fait** et ce qu'elle **renvoie** permet de suivre ces programmes sans les apprendre par cœur.

Tu connais déjà variables, calculs, conditions, listes et boucles. Dans ce chapitre, nous allons écrire nos propres fonctions. Crée `fonctions.py` dans l'atelier, enregistre et exécute les exemples séparément.

## 1. Une fonction est une recette nommée

Une **fonction** regroupe des instructions sous un nom. On peut la définir une fois et l'appeler plusieurs fois avec des valeurs différentes.

```python
def saluer():
    print("Bonjour")

saluer()
saluer()
```

`def` commence la définition ; `saluer` est le nom choisi ; les parenthèses indiquent ici qu'aucune information n'est demandée ; le `:` annonce le bloc de la fonction. La ligne indentée est son **corps**. Définir la fonction ne l'exécute pas immédiatement. Chaque ligne `saluer()` est un **appel** : elle exécute le corps. Le programme affiche donc `Bonjour` deux fois.

La définition doit être exécutée avant l'appel. Si on écrit seulement `def saluer(): ...` sans appeler la fonction, son message ne s'affiche pas.

## 2. Paramètre, argument et retour

```python
def augmenter(nombre, ajout):
    resultat = nombre + ajout
    return resultat

valeur = augmenter(18, 3)
print(valeur)
```

Dans la définition, `nombre` et `ajout` sont des **paramètres** : des noms qui serviront à recevoir les informations d'un appel. Dans `augmenter(18, 3)`, 18 et 3 sont les **arguments** fournis à cet appel. Suis leur trajet :

| Étape | Ce que Python fait | Valeurs |
|---|---|---|
| 1 | Commence l'appel et associe les arguments aux paramètres, par position. | `nombre = 18`, `ajout = 3` |
| 2 | Exécute l'addition dans la fonction. | `resultat = 21` |
| 3 | Exécute `return resultat` : la fonction s'arrête et renvoie sa valeur. | valeur renvoyée : 21 |
| 4 | Reprend la ligne de l'appel et termine l'affectation. | `valeur = 21` |
| 5 | `print` reçoit `valeur` et affiche son contenu. | affichage : `21` |

Le nom `resultat` dans la fonction et le nom `valeur` à l'extérieur peuvent être différents : c'est la valeur 21 qui revient à l'appelant. Un autre appel `augmenter(10, 5)` crée un nouveau passage avec `nombre = 10`, `ajout = 5`, puis renvoie 15. Un appel seul n'affiche pas automatiquement son résultat dans un fichier exécuté comme script : il faut l'utiliser ou l'afficher.

## 3. Afficher n'est pas renvoyer

Compare ces deux fonctions :

```python
def afficher_double(nombre):
    print(nombre * 2)

def calculer_double(nombre):
    return nombre * 2

premier = afficher_double(4)
second = calculer_double(4)
print(premier)
print(second)
```

L'appel `afficher_double(4)` affiche 8 dans la fonction. Comme cette fonction se termine sans `return` explicite, elle renvoie `None` ; `premier` vaut donc `None`. `calculer_double(4)` renvoie 8 sans l'afficher elle-même ; `second` vaut 8. Les deux derniers `print` affichent ensuite `None` puis `8`.

La sortie complète est donc 8, `None`, 8, chacun sur sa ligne. Pour **réutiliser un calcul** dans une autre opération, `return` est généralement le bon outil. `print` sert à présenter une information ; il ne remplace pas un retour.

`return` termine l'appel immédiatement. Une instruction située après ce `return` dans le même bloc ne sera donc pas exécutée lors de ce passage.

## 4. Variables locales

Les paramètres et les noms affectés dans la fonction sont, dans les cas présentés ici, **locaux** à cet appel. Dans `augmenter`, `nombre`, `ajout` et `resultat` servent au calcul interne ; après l'appel, utilise la valeur renvoyée plutôt que d'essayer de lire directement `resultat` depuis l'extérieur.

Chaque appel dispose de ses propres paramètres : appeler `augmenter(18, 3)` puis `augmenter(10, 5)` ne remplace pas les variables locales du premier appel pendant que celui-ci s'exécute. Pour transmettre un résultat à la suite du programme, `return` rend le trajet explicite.

## 5. Arguments par position, par nom et valeur par défaut

```python
def augmenter(nombre, ajout=1):
    return nombre + ajout

print(augmenter(10))
print(augmenter(10, 3))
print(augmenter(nombre=10, ajout=5))
```

La définition donne à `ajout` une valeur **par défaut** de 1. Le premier appel fournit seulement 10 : `nombre` vaut 10 et `ajout` utilise 1, donc le résultat est 11. Le deuxième fournit deux arguments par position et renvoie 13. Le troisième associe les arguments par leur nom et renvoie 15.

Le nom utilisé dans un argument nommé doit correspondre au paramètre de la définition. Les paramètres obligatoires sont écrits avant ceux qui ont une valeur par défaut. Oublier un argument obligatoire produit `TypeError`. Pour l'instant, évite de mettre une liste mutable comme valeur par défaut : elle serait créée lors de la définition et pourrait être réutilisée entre appels.

## 6. Une fonction peut recevoir une liste

Une moyenne arithmétique est la somme des valeurs divisée par leur nombre. Nous supposerons ici que la liste n'est pas vide.

```python
def moyenne(valeurs):
    total = sum(valeurs)
    nombre = len(valeurs)
    return total / nombre

resultat = moyenne([18, 20, 22])
print(resultat)
```

L'appel fournit la liste `[18, 20, 22]` au paramètre `valeurs`. La fonction intégrée `sum` reçoit cette liste et renvoie 60 ; `len` reçoit la même liste et renvoie 3 ; `60 / 3` produit `20.0`. Notre fonction `moyenne` renvoie `20.0`, associé à `resultat` puis affiché.

Avec une liste vide, `len(valeurs)` renverrait 0 et la division par zéro provoquerait `ZeroDivisionError`. L'exemple suppose donc explicitement une liste non vide. Nous approfondirons la gestion des erreurs dans le chapitre suivant.

Une liste est modifiable : si une fonction appelle `valeurs.append(...)` sur la liste reçue, l'appelant peut voir la modification. La fonction `moyenne` ci-dessus ne fait que lire la liste : elle ne la modifie pas.

## Atelier de raisonnement · Suivre une moyenne

Pour les durées `[4, 6, 8]`, calcule la somme `4 + 6 + 8 = 18`, puis divise par 3 : la moyenne vaut 6. Si une fonction `moyenne(valeurs)` reçoit cette liste, le paramètre `valeurs` désigne la liste pendant l’appel ; `sum(valeurs)` retourne 18, `len(valeurs)` retourne 3, et `return 18 / 3` transmet `6.0` à l’appelant. `print` peut ensuite l’afficher.

> [!tip]- À prévoir
> Si la liste est `[2, 10]`, quelle moyenne la fonction doit-elle retourner ? Quelle difficulté apparaît avec `[]` ?

> [!success]- Vérification
> `(2 + 10) / 2 = 6.0`. Pour `[]`, la longueur est zéro : la division échoue. Une fonction doit définir ce qu’elle fait pour cette entrée, par exemple renvoyer un message d’erreur explicite. Le raisonnement statistique est repris dans [[M01 - Mathématiques pour les données]].

## 7. Exercice guidé · Calculer deux moyennes

Une station possède deux séries de relevés : `[18, 20, 22]` et `[10, 14]`. Écris une fonction `moyenne` qui reçoit une liste non vide, calcule son total et son nombre d'éléments puis renvoie la moyenne. Appelle-la pour chaque série, conserve les résultats dans deux variables et affiche-les.

Avant d'écrire, calcule les deux moyennes à la main. Pour chaque appel, trace l'argument, le paramètre, la somme, la taille et la valeur renvoyée. Vérifie ensuite que tu peux réutiliser une moyenne dans une addition.

> [!tip]- Indice
> `sum(valeurs)` reçoit la liste et renvoie son total. `len(valeurs)` renvoie sa taille. Après avoir calculé la division dans la fonction, utilise `return` pour transmettre la valeur à l'appelant.

> [!success]- Correction expliquée
> ```python
> def moyenne(valeurs):
>     total = sum(valeurs)
>     nombre = len(valeurs)
>     return total / nombre
>
> moyenne_cour = moyenne([18, 20, 22])
> moyenne_toit = moyenne([10, 14])
> print(moyenne_cour)
> print(moyenne_toit)
> print(moyenne_toit + 1)
> ```
> Le premier appel transmet la liste de trois valeurs : somme 60, taille 3, retour `20.0`. Le second transmet deux valeurs : somme 24, taille 2, retour `12.0`. Les affichages sont `20.0`, `12.0`, `13.0`. Le troisième affichage réutilise la valeur renvoyée, ce que `print` seul n'aurait pas permis.

## 8. Défi sans modèle · Comparer à un seuil

Écris `est_chaud(valeur, seuil=25)` qui **renvoie** le résultat de `valeur > seuil`. Appelle-la pour 26 avec le seuil par défaut, puis pour 20 avec un seuil de 19. Prédis les deux booléens ; affiche ensuite les résultats. Que se passe-t-il quand la valeur est exactement égale au seuil ?

> [!tip]- Indice
> Une comparaison produit `True` ou `False`. Tu peux renvoyer directement cette valeur avec `return valeur > seuil`.

> [!success]- Proposition de correction
> ```python
> def est_chaud(valeur, seuil=25):
>     return valeur > seuil
>
> print(est_chaud(26))
> print(est_chaud(20, seuil=19))
> print(est_chaud(25))
> ```
> Les résultats sont `True`, `True`, puis `False`. Le dernier cas compare 25 au seuil par défaut 25 : `>` signifie strictement supérieur, donc l'égalité donne `False`.

## Point de passage

Sur papier, suis `augmenter(7, 2)` jusqu'à sa valeur renvoyée. Distingue un paramètre d'un argument, puis explique ce qu'on peut faire avec `return` et pourquoi une fonction qui ne fait qu'afficher renvoie `None`. Si ces trajets ne sont pas clairs, reprends les tableaux avec d'autres nombres avant le [[09 - Erreurs et exceptions|chapitre suivant]].

