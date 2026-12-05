# 06 · Boucles : répéter sans recopier

> [!info] Vocabulaire du chapitre
> itération : un tour de boucle ; accumulateur : variable qui conserve un résultat progressif. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[05 - Conditions|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[07 - Listes et dictionnaires|Suivant →]]

## Objectif et prérequis

Tu sais associer des valeurs à des variables, effectuer des calculs et utiliser une condition. Tu vas apprendre à répéter un bloc d'instructions avec `for` puis avec `while`, à suivre l'évolution des variables et à vérifier quand la boucle s'arrête.

Crée `boucles.py` dans ton atelier et lance-le depuis le terminal. Avant chaque exécution, note les sorties attendues. L'indentation détermine les lignes qui sont répétées, comme elle déterminait le bloc d'un `if`.

## 1. Répéter avec `for` et `range`

```python
for numero in range(3):
    print(numero)
print("Terminé")
```

`range(3)` représente la suite des entiers 0, 1 et 2 : elle commence à 0 et s'arrête **avant** 3. La boucle associe successivement chaque valeur au nom `numero`, puis exécute le bloc indenté. `numero` est ici la variable de boucle.

| Passage | Valeur de `numero` | Affichage du bloc |
|---|---:|---|
| 1 | 0 | 0 |
| 2 | 1 | 1 |
| 3 | 2 | 2 |

Après ces trois passages, il n'y a plus de valeur à parcourir. Le `print` non indenté s'exécute ensuite une seule fois et affiche `Terminé`. Avec `range(0)`, le bloc ne s'exécute pas.

Pour commencer ailleurs, `range(debut, fin)` produit les entiers de `debut` inclus à `fin` exclu : `range(1, 4)` donne 1, 2 et 3. Le `4` n'est pas inclus. Les parenthèses contiennent les arguments fournis à `range`.

## 2. Accumuler un résultat

La bibliothèque veut additionner les numéros 1, 2 et 3. Un **accumulateur** est une variable que nous mettons à jour à chaque passage :

```python
total = 0
for nombre in range(1, 4):
    total = total + nombre
print(total)
```

Le total commence à 0. À chaque passage, Python lit l'ancien total et le nombre courant, additionne les deux, puis associe la somme au nom `total`.

| Passage | Nombre courant | Ancien total | Nouveau total |
|---|---:|---:|---:|
| 1 | 1 | 0 | 1 |
| 2 | 2 | 1 | 3 |
| 3 | 3 | 3 | 6 |

Le `print` après la boucle affiche donc 6. S'il était indenté à l'intérieur, il afficherait les trois totaux intermédiaires : 1, 3 puis 6. L'emplacement d'une ligne change le nombre de fois qu'elle est exécutée.

## 3. Répéter tant qu'une condition est vraie : `while`

```python
compteur = 1
while compteur <= 3:
    print(compteur)
    compteur = compteur + 1
print("Terminé")
```

`while` signifie « tant que ». Avant chaque passage, Python vérifie `compteur <= 3`. Si c'est vrai, il exécute le bloc ; à la fin du bloc il revient vérifier la condition. Si c'est faux, il poursuit après la boucle.

| Vérification | `compteur` avant le test | Condition | Action |
|---|---:|---|---|
| 1 | 1 | vrai | afficher 1, puis passer à 2 |
| 2 | 2 | vrai | afficher 2, puis passer à 3 |
| 3 | 3 | vrai | afficher 3, puis passer à 4 |
| 4 | 4 | faux | sortir et afficher `Terminé` |

La ligne `compteur = compteur + 1` fait progresser la situation vers l'arrêt. Si on l'oublie, le compteur reste à 1 et la condition reste vraie : la boucle risque de ne jamais finir. Dans le terminal, `Ctrl+C` permet généralement d'interrompre un programme en cours. Une condition déjà fausse au départ signifie que le bloc ne s'exécute jamais.

## Atelier de raisonnement · L’accumulateur à la main

Pour additionner 2, 3 puis 4, commence à zéro. Le total passe de `0` à `0 + 2 = 2`, puis `2 + 3 = 5`, puis `5 + 4 = 9`. Dans un programme, un accumulateur conserve cette valeur entre les tours : `total = total + nombre` lit l’ancien total et lui associe le résultat.

> [!tip]- À prévoir
> Avec `total = 0`, quelles valeurs successives obtiens-tu en ajoutant 1, 2 et 3 ? Que vaut le total si la liste parcourue est vide ?

> [!success]- Vérification
> Il vaut successivement 1, 3 et 6. Avec une liste vide, la boucle ne tourne pas et le total reste 0. Cette somme pourra être divisée par un nombre d’éléments non nul pour calculer une moyenne : voir [[M01 - Mathématiques pour les données]].

## 4. Exercice guidé · Une somme de relevés

Pour une simulation, additionne les nombres de 1 à 5 inclus. Écris une boucle `for` et un accumulateur, puis affiche uniquement la somme finale. Avant d'écrire, construis le tableau des cinq passages : nombre courant, ancien total et nouveau total. Prédiction : quel est le total ?

> [!tip]- Indice
> Commence à 0. Pour inclure 5, utilise `range(1, 6)` : la borne 6 est exclue. Ajoute chaque `nombre` au total et place l'affichage final après la boucle.

> [!success]- Correction expliquée
> ```python
> total = 0
> for nombre in range(1, 6):
>     total = total + nombre
> print(total)
> ```
> Les valeurs de `nombre` sont 1, 2, 3, 4 et 5. Les totaux après chaque passage sont 1, 3, 6, 10 et 15. Le programme affiche une seule ligne, `15`. Si tu utilisais `range(1, 5)`, tu n'ajouterais pas 5 et obtiendrais 10.

## 5. Exercice sans modèle · Compte à rebours

Écris une boucle `while` qui affiche 3, 2 puis 1, chacun sur sa ligne, avant d'afficher `Départ`. Avant d'exécuter, note la valeur initiale, la condition et la façon dont la variable évoluera pour que la boucle s'arrête. Vérifie en particulier qu'elle ne continue pas après 1.

> [!tip]- Indice
> Commence à 3, continue tant que le compteur est supérieur à 0 et diminue-le de 1 à chaque passage. Place `Départ` après la boucle.

> [!success]- Proposition de correction
> ```python
> compteur = 3
> while compteur > 0:
>     print(compteur)
>     compteur = compteur - 1
> print("Départ")
> ```
> La boucle affiche 3, 2 et 1. Après le troisième passage, `compteur` vaut 0 ; `0 > 0` est faux, donc la boucle s'arrête et `Départ` s'affiche. Le test est effectué avant chaque passage.

## Point de passage

Sans lancer Python, quelles valeurs parcourt `range(2, 5)` ? Combien de fois s'exécute `while compteur < 0` si `compteur` commence à 0 ? Explique comment un accumulateur évolue et pourquoi une boucle `while` doit progresser vers un état d'arrêt. Ensuite, passe aux [[07 - Listes et dictionnaires|listes et dictionnaires]].


> [!tip] Développer le raisonnement
> Le [[L00 - Parcours logique et raisonnement|parcours de logique]] accompagne les bases Python. Les [[V00 - Ateliers visuels Python et ML|ateliers visuels]] se concentrent désormais sur le machine learning.
