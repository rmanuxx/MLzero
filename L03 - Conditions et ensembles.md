# L03 · Conditions et ensembles

[[L02 - Suivre les valeurs|← Précédent]] · [[L00 - Parcours logique et raisonnement|Carte]] · [[L04 - Boucles et invariants|Suivant →]] · [[05 - Conditions|Cours Python : conditions]]

## Objectif

Une condition découpe des situations en cas. Tu vas utiliser un tableau de cas et des ensembles pour vérifier que les règles couvrent toutes les possibilités attendues et traitent correctement les frontières.

## 1. Une condition sépare deux ensembles

Une bibliothèque propose un prêt si elle possède au moins un exemplaire. Pour un nombre entier non négatif `stock`, la condition est `stock > 0`.

| Stock | `stock > 0` | Décision |
|---:|---|---|
| 0 | faux | indisponible |
| 1 | vrai | disponible |
| 3 | vrai | disponible |

L'**ensemble** des valeurs possibles peut se voir comme une collection de cas. Ici nous avons supposé que le stock est un entier non négatif. Si une saisie négative est possible, la règle doit aussi préciser ce qu'on fait de cette entrée ; l'ignorer cacherait une hypothèse.

Le symbole `>` signifie strictement supérieur ; `>=` inclut la frontière. En Python, `==` compare deux valeurs, alors que `=` affecte une valeur à un nom. `stock == 0` est vrai à 0, mais pas à 1.

## 2. Combiner deux conditions

Une réduction est accordée si la personne possède une carte **et** si le panier atteint 20 unités. Appelons A « carte présente » et B « panier au moins égal à 20 » :

| A | B | `A and B` | `A or B` |
|---|---|---|---|
| faux | faux | faux | faux |
| faux | vrai | faux | vrai |
| vrai | faux | faux | vrai |
| vrai | vrai | vrai | vrai |

`and` exige les deux conditions ; `or` accepte au moins l'une d'elles. `not A` inverse le résultat de A. La règle de réduction utilise `and` : une carte seule ou un panier suffisant seul ne suffit pas. Tester 19, 20 et 21 aide à vérifier la frontière 20.

## 3. Couvrir les cas sans contradiction

Supposons trois catégories de temps de trajet : `court` pour moins de 10 minutes, `moyen` de 10 à moins de 30 minutes, `long` à partir de 30 minutes. Les catégories sont ici conçues pour ne pas se chevaucher et couvrir toutes les durées non négatives.

| Minutes | Catégorie |
|---:|---|
| 9 | court |
| 10 | moyen |
| 29 | moyen |
| 30 | long |

On peut tester dans cet ordre : si le temps est inférieur à 10, sinon s'il est inférieur à 30, sinon long. Le deuxième test est atteint seulement si le premier est faux. Si une durée négative peut arriver, définis d'abord comment la signaler ; une règle d'exercice doit expliciter son domaine.

## 4. Exercice guidé · Une réduction

La règle exige une carte et un panier d'au moins 20 unités. Pour les cas suivants, prédis si la réduction s'applique : carte et 19 ; carte et 20 ; pas de carte et 25. Écris ensuite une condition Python qui retourne `True` ou `False` à partir de `carte` et `panier` déjà définis.

> [!tip]- Indice
> La carte et le seuil doivent tous deux être satisfaits. L'expression qui inclut 20 est `panier >= 20`.

> [!success]- Correction détaillée
> ```python
> carte = True
> panier = 20
> reduction = carte and panier >= 20
> print(reduction)
> ```
> Avec carte et 19, le résultat est faux ; avec carte et 20, il est vrai ; sans carte et avec 25, il est faux. La comparaison renvoie un booléen et `and` renvoie ici le résultat de la combinaison des deux conditions booléennes.

## 5. Sans le modèle · La frontière d'un trajet

Classe les durées 9, 10, 29 et 30 avec les trois catégories ci-dessus. Si tu écrivais `duree <= 10` pour `court`, quel cas changerait de catégorie par rapport à la règle initiale ?

> [!success]- Proposition de réponse
> Les catégories sont respectivement court, moyen, moyen et long. Avec `<= 10`, la valeur 10 serait classée court alors que la règle l'inclut dans moyen : c'est une erreur de frontière.

## Point de passage

Peux-tu justifier chaque cas et expliquer pourquoi tester les bornes est utile ? Poursuis avec [[L04 - Boucles et invariants|les boucles]].
