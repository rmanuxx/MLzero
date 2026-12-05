# 05 · Conditions : faire des choix

> [!info] Vocabulaire du chapitre
> condition : expression qui guide un choix ; booléen : valeur vraie ou fausse. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[04 - Saisie au clavier|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[06 - Boucles|Suivant →]]

## Objectif et prérequis

Tu sais lire un nombre au clavier, le convertir et le stocker dans une variable. Tu vas maintenant permettre au programme de choisir une action selon une situation. À la fin, tu sauras comparer des valeurs, lire une condition et vérifier les cas limites d'un choix.

Crée un fichier `conditions.py`, enregistre-le et lance-le comme au chapitre 01. Pour chaque exemple, prédis la sortie avant l'exécution.

## 1. Une question dont la réponse est vraie ou fausse

Supposons qu'une bibliothèque dispose d'un nombre d'exemplaires. La question « reste-t-il au moins un exemplaire ? » peut être vraie ou fausse. Python représente ces réponses avec les booléens `True` et `False`.

```python
stock = 3
print(stock > 0)
```

Python lit `stock`, obtient 3, compare 3 à 0 et produit `True`. `print` reçoit cette valeur booléenne et l'affiche. Si `stock` vaut 0, la même comparaison produit `False`. Une comparaison ne change pas la variable.

| Opérateur | Question posée | Exemple vrai |
|---|---|---|
| `==` | est égal à | `3 == 3` |
| `!=` | est différent de | `3 != 0` |
| `>` | est strictement supérieur à | `3 > 0` |
| `<` | est strictement inférieur à | `1 < 3` |
| `>=` | est supérieur ou égal à | `3 >= 3` |
| `<=` | est inférieur ou égal à | `2 <= 3` |

**Ne confonds pas** `=` et `==` : `stock = 3` associe 3 au nom `stock` ; `stock == 3` compare la valeur à 3 et produit un booléen. Pour comparer, deux signes `=` sont nécessaires.

## 2. Exécuter un bloc avec `if`

```python
stock = 3
if stock > 0:
    print("Livre disponible")
print("Vérification terminée")
```

`if` signifie « si ». Python évalue `stock > 0`. Comme le résultat est vrai, il exécute le bloc placé après le `:`. Les quatre espaces devant le premier `print` indiquent que cette ligne appartient au bloc. Le second `print`, sans ces espaces, est après le bloc et s'exécute dans les deux cas.

Avec `stock = 3`, deux lignes s'affichent. Avec `stock = 0`, seule `Vérification terminée` s'affiche. L'**indentation** est donc une partie du sens du programme, pas une décoration. Un bloc manquant ou mal aligné peut produire une `IndentationError` ou modifier le comportement.

## 3. Prévoir une autre action avec `else`

```python
stock = 0
if stock > 0:
    print("Livre disponible")
else:
    print("Aucun exemplaire disponible")
```

La condition est fausse, donc Python saute le premier bloc et exécute celui de `else`, aligné sur `if`. Pour une exécution de cette structure, un seul des deux blocs est choisi. L'instruction `else` ne porte pas de condition : elle couvre les cas restants.

## 4. Plusieurs cas avec `elif`

Un relevé de température peut être présenté en trois catégories d'exercice : froid sous 10, doux de 10 à moins de 25, chaud à partir de 25. Il ne s'agit pas ici d'une norme météo, mais de règles que nous choisissons pour apprendre.

```python
temperature = 10
if temperature < 10:
    print("froid")
elif temperature < 25:
    print("doux")
else:
    print("chaud")
```

`elif` signifie « sinon, si ». Python teste dans l'ordre et exécute le premier bloc correspondant. Avec 10, `10 < 10` est faux ; `10 < 25` est vrai : le résultat est `doux`. Le `else` s'applique lorsque les deux tests précédents sont faux. Si plusieurs tests pourraient être vrais, leur ordre peut changer le résultat : teste donc soigneusement les bornes.

| Température | Premier test `< 10` | Second test `< 25` si nécessaire | Résultat |
|---:|---|---|---|
| 9 | vrai | non testé | froid |
| 10 | faux | vrai | doux |
| 24 | faux | vrai | doux |
| 25 | faux | faux | chaud |

Un **cas limite** est ici une valeur située exactement sur une borne, comme 10 ou 25. Tester aussi la valeur juste en dessous aide à déceler une confusion entre `<` et `<=`.

## Atelier de raisonnement · Vérifier les bornes

Une entrée est gratuite pour une personne de moins de 12 ans. Traduis « moins de 12 » par `age < 12`. Pour les âges 11, 12 et 13, les résultats du test sont respectivement `True`, `False` et `False`. Le cas égal à la borne distingue `< 12` de `<= 12`.

> [!tip]- À prévoir
> Une réduction s’applique à partir de 65 ans inclus. Quels résultats donne `age >= 65` pour 64, 65 et 66 ?

> [!success]- Vérification
> `False`, `True`, puis `True`. Dans le code, une comparaison produit un booléen ; `if` utilise ce booléen pour choisir une branche. Le nombre 65 est inclus grâce à `>=`.

## 5. Exercice guidé · Guichet de prêt

La bibliothèque demande le nombre d'exemplaires disponibles sous forme d'un entier. Si ce nombre est supérieur à zéro, affiche `Disponible` ; sinon, affiche `Indisponible`. Pour cet exercice, on suppose une saisie entière valide et un stock non négatif. Avant de coder, remplis sur papier : stock 0 → ?, stock 1 → ?, stock 3 → ? Puis exécute le programme avec ces trois valeurs, en le relançant à chaque fois.

> [!tip]- Indice
> Utilise `input` et `int` comme au chapitre 04. Compare le stock à 0 avec `>`, puis écris deux blocs alignés sous `if` et `else`.

> [!success]- Correction expliquée
> ```python
> texte_stock = input("Nombre d'exemplaires : ")
> stock = int(texte_stock)
> if stock > 0:
>     print("Disponible")
> else:
>     print("Indisponible")
> ```
> `input` renvoie du texte ; `int` renvoie l'entier correspondant. Pour 0, `0 > 0` est faux, donc `Indisponible` s'affiche. Pour 1 ou 3, la comparaison est vraie et `Disponible` s'affiche. Une saisie non entière provoque `ValueError` ; nous apprendrons à traiter les erreurs au chapitre 09.

## 6. Défi sans modèle · Choisir une catégorie

Demande une température entière et affiche `froid` si elle est inférieure à 10, `doux` si elle est comprise entre 10 inclus et 25 exclu, sinon `chaud`. Teste 9, 10, 24 et 25 et compare au tableau de la section 4.

> [!tip]- Indice
> Utilise d'abord `< 10`. Si ce test est faux, il ne reste qu'à tester `< 25` pour distinguer les deux derniers cas.

> [!success]- Proposition de correction
> ```python
> texte = input("Température entière : ")
> temperature = int(texte)
> if temperature < 10:
>     print("froid")
> elif temperature < 25:
>     print("doux")
> else:
>     print("chaud")
> ```
> Les quatre tests donnent successivement froid, doux, doux et chaud. Le second test n'a pas besoin de répéter `temperature >= 10` : il n'est atteint que si le premier est faux.

## Point de passage

Explique la différence entre `=` et `==`, le rôle des espaces en début de ligne et ce qui s'affiche pour 25. Si tu sais suivre les tests dans l'ordre, passe aux [[06 - Boucles|boucles]].

