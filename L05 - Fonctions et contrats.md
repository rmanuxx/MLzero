# L05 · Fonctions, entrées et sorties

[[L04 - Boucles et invariants|← Précédent]] · [[L00 - Parcours logique et raisonnement|Carte]] · [[L06 - Raisonnement sur les données et ML|Suivant →]] · [[08 - Fonctions et paramètres|Cours Python : fonctions]]

## Objectif

Une fonction n'est pas seulement un nom à mémoriser. Pour la comprendre, demande-toi ce qu'elle reçoit, ce qu'elle suppose sur ces valeurs, ce qu'elle calcule et ce qu'elle renvoie. Cet accord est souvent appelé son **contrat**.

## 1. Un contrat pour un calcul simple

Une fonction de coût reçoit un prix unitaire et une quantité ; elle renvoie leur produit. Pour notre exercice, les deux entrées sont numériques et non négatives. Le résultat utilise l'unité monétaire du prix.

```python
def cout(prix, quantite):
    return prix * quantite

total = cout(4, 3)
print(total)
```

Lors de l'appel, l'argument 4 est associé au paramètre `prix`, et l'argument 3 au paramètre `quantite`. La fonction calcule 12 et le renvoie ; `total` reçoit 12 ; `print` affiche 12. La définition ne se lance pas tant que la fonction n'est pas appelée.

| Élément | Valeur ou rôle |
|---|---|
| Entrées de l'appel | 4 et 3 |
| Paramètres locaux | `prix = 4`, `quantite = 3` |
| Calcul | `4 * 3 = 12` |
| Sortie renvoyée | 12 |
| Action de l'appelant | conserver puis afficher 12 |

`return` transmet une valeur à l'appelant. `print` affiche une information ; une fonction qui ne fait qu'afficher et se termine sans `return` explicite renvoie `None`, pas automatiquement la valeur affichée.

## 2. Relier plusieurs fonctions

Pour calculer la monnaie à rendre, on peut d'abord appeler `cout` puis soustraire son résultat au paiement :

```text
cout(4, 3) → 12
20 - 12 → 8
```

Chaque flèche correspond à une valeur transmise à l'étape suivante. Ce découpage permet de tester le calcul du coût indépendamment de la monnaie. Il faut toutefois préciser ce qui se passe si le paiement est insuffisant : sans cette règle, le contrat est incomplet.

## 3. Exercice guidé · Ajouter une livraison

Une commande coûte le prix unitaire multiplié par la quantité, auquel s'ajoute un coût de livraison fixe. Écris une fonction `total_commande(prix, quantite, livraison)` qui renvoie le total. On suppose trois nombres non négatifs. Teste avec 4, 3 et 2 ; avant de coder, note la valeur attendue et ce que chaque paramètre reçoit.

> [!tip]- Indice
> Calcule d'abord le coût des articles, puis ajoute la livraison. Utilise `return`, pas seulement `print`, pour permettre à l'appelant de réutiliser le total.

> [!success]- Correction détaillée
> ```python
> def total_commande(prix, quantite, livraison):
>     articles = prix * quantite
>     return articles + livraison
>
> total = total_commande(4, 3, 2)
> print(total)
> ```
> Les paramètres reçoivent respectivement 4, 3 et 2. `articles` vaut 12 à l'intérieur de la fonction. `return` renvoie 14 à l'appelant, qui l'associe à `total` puis l'affiche. La variable locale `articles` n'est pas nécessaire à l'extérieur.

## 4. Sans le modèle · Un cas non prévu

Une fonction `moyenne` doit recevoir une liste de nombres et renvoyer leur moyenne. Quel problème pose une liste vide ? Propose deux contrats possibles et explique pourquoi il faut que l'appelant sache lequel est choisi.

> [!success]- Proposition de réponse
> Une liste vide a zéro élément : diviser la somme par sa taille reviendrait à diviser par zéro. Un contrat peut exiger une liste non vide et signaler une erreur si elle est vide ; un autre peut prévoir une valeur spéciale comme `None`. L'appelant doit connaître ce choix pour éviter d'utiliser une absence de moyenne comme un nombre.

## Point de passage

Peux-tu expliquer la différence entre argument, paramètre, variable locale et valeur renvoyée ? Continue avec [[L06 - Raisonnement sur les données et ML|le raisonnement sur les données]].
