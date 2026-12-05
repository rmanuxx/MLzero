# 13 · Moyenne, médiane et valeurs extrêmes

> [!info] Vocabulaire du chapitre
> moyenne : somme divisée par le nombre de valeurs ; médiane : valeur centrale après tri, ou moyenne des deux valeurs centrales pour un nombre pair. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[12 - Exemples caractéristiques et cible|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[14 - Lire et tracer des graphiques|Suivant →]] · [[M01 - Mathématiques pour les données|Mathématiques associées]]


> [!info] Visualiser cette notion
> [Ouvrir l’expérience interactive « Moyenne et médiane »](Ateliers%20visuels/Moyenne-mediane.html)

## Objectif et prérequis

Tu sais lire des observations dans un tableau et utiliser une liste Python. Tu vas résumer plusieurs mesures avec la moyenne, la médiane et l'étendue. Nous calculerons d'abord à la main, puis utiliserons Python pour vérifier. Ces mesures décrivent les données observées ; aucune ne raconte toute l'histoire à elle seule.

## 1. La moyenne : répartir le total

Supposons trois durées de trajet en minutes : `[10, 12, 14]`. Leur somme est `10 + 12 + 14 = 36` minutes. Il y a 3 valeurs. La **moyenne** est `36 / 3 = 12` minutes.

Elle répond ici à la question : « Si le total était réparti également entre les trois observations, quelle valeur chacune recevrait-elle ? » Chaque observation intervient dans la somme ; une seule valeur très grande peut donc déplacer la moyenne.

Avec une liste vide, nous ne pouvons pas diviser par un nombre d'observations égal à zéro : il faut d'abord vérifier si des données existent.

## 2. La médiane : trouver le milieu

Pour calculer la **médiane**, commence par trier les valeurs. Pour `[14, 10, 12]`, l'ordre devient `[10, 12, 14]`. Il y a trois valeurs : celle du milieu est 12.

Si le nombre de valeurs est pair, il y a deux valeurs centrales. Pour `[10, 12, 14, 16]`, les deux centrales sont 12 et 14 ; leur moyenne est `(12 + 14) / 2 = 13`. La médiane vaut donc 13.

La médiane dépend du rang des valeurs après tri ; la moyenne dépend de toutes leurs amplitudes. Elles peuvent être proches ou très différentes.

## 3. L'étendue : combien sépare les extrêmes ?

L'**étendue** est le maximum moins le minimum. Pour `[10, 12, 14, 16]`, le maximum est 16 et le minimum 10, donc l'étendue est `16 - 10 = 6`. Elle donne une idée de l'écart total, mais ne dit pas comment les valeurs sont réparties entre les deux extrêmes.

Par exemple, `[10, 10, 16]` et `[10, 16, 16]` ont toutes deux une étendue de 6, mais ne contiennent pas les mêmes observations. Un seul résumé ne suffit donc pas à reconstruire une liste.

## 4. Comprendre l'effet d'une valeur extrême

Considère `[2, 3, 40]`, déjà triée :

- Moyenne : `(2 + 3 + 40) / 3 = 15`.
- Médiane : la valeur du milieu, `3`.
- Étendue : `40 - 2 = 38`.

La moyenne de 15 est bien supérieure à deux des observations ; la grande valeur 40 la tire vers le haut. La médiane reste 3. Une valeur extrême peut provenir d'une erreur de saisie **ou** d'un événement réel rare. Ne la supprime pas automatiquement : vérifie sa provenance et demande-toi ce qu'elle signifie pour la question étudiée.

## 5. Vérifier avec Python

Le module standard `statistics` fournit `mean` et `median`. Dans le code suivant, `from statistics import mean, median` rend disponibles ces deux fonctions :

```python
from statistics import mean, median

mesures = [10, 12, 14, 16]
print(mean(mesures))
print(median(mesures))
print(max(mesures) - min(mesures))
```

`mean` reçoit la liste et renvoie sa moyenne ; `median` reçoit la liste et renvoie sa médiane ; `max` et `min` renvoient les valeurs extrêmes. `print` affiche chaque résultat. Les valeurs numériques sont 13, 13 et 6 ; l'affichage peut présenter un résultat comme `13.0` selon l'opération et les valeurs utilisées.

Ces fonctions ont besoin de données appropriées ; cet exemple suppose une liste de nombres non vide. Les valeurs manquantes et leur traitement seront étudiés plus tard.

## Atelier de raisonnement · Même nombre, autre dispersion

Compare `[4, 4, 4]` et `[2, 4, 6]`. Chaque liste a pour moyenne 4 : `(4 + 4 + 4) / 3 = 4` et `(2 + 4 + 6) / 3 = 4`. Pourtant, la première a une étendue de `4 − 4 = 0` ; la seconde a une étendue de `6 − 2 = 4`. Une moyenne identique ne signifie donc pas que les observations sont également dispersées.

> [!tip]- À prévoir
> Quelle est la médiane de chaque liste ?

> [!success]- Vérification
> Les deux médianes valent 4, car 4 est au milieu de chaque liste triée. Elles n’indiquent pas non plus cette différence de dispersion. Pour compléter avec la variance et l’écart-type, lis [[M01 - Mathématiques pour les données]].

## 6. Exercice guidé · Un rapport de quatre mesures

Pour `[10, 12, 14, 16]`, calcule à la main la moyenne, la médiane et l'étendue. Écris ensuite une fonction `resumer(valeurs)` qui reçoit une liste numérique non vide et **renvoie un dictionnaire** contenant les trois résultats. Appelle-la, affiche le résultat et compare avec tes calculs.

> [!tip]- Indice
> Les deux valeurs centrales sont 12 et 14. Utilise les clés `"moyenne"`, `"mediane"` et `"etendue"` ; la différence des extrêmes s'écrit `max(valeurs) - min(valeurs)`.

> [!success]- Correction détaillée
> ```python
> from statistics import mean, median
>
> def resumer(valeurs):
>     return {
>         "moyenne": mean(valeurs),
>         "mediane": median(valeurs),
>         "etendue": max(valeurs) - min(valeurs),
>     }
>
> resultat = resumer([10, 12, 14, 16])
> print(resultat)
> ```
> La somme vaut 52 et la moyenne `52 / 4 = 13`. Les valeurs centrales 12 et 14 donnent une médiane de 13. L'étendue est 6. La fonction reçoit la liste, calcule trois valeurs et renvoie le dictionnaire à l'appelant ; elle suppose la liste non vide.

## 7. Sans le modèle · Une valeur très élevée

Remplace 16 par 100 pour obtenir `[10, 12, 14, 100]`. Avant d'utiliser Python, recalcule la moyenne, la médiane et l'étendue. Compare chaque résultat à l'exercice précédent. Une telle valeur doit-elle être supprimée automatiquement ?

> [!tip]- Indice
> Pour la médiane, les deux nombres centraux sont toujours 12 et 14. Pour la moyenne, additionne désormais 100 au lieu de 16.

> [!success]- Vérification
> La somme vaut 136 : la moyenne est 34. La médiane reste 13. L'étendue devient `100 - 10 = 90`. Par rapport à la liste précédente, la moyenne et l'étendue changent beaucoup, alors que la médiane reste identique. Il faut chercher l'origine de 100 avant de décider quoi que ce soit.

## Point de passage

Peux-tu expliquer pourquoi on trie avant de trouver la médiane, calculer celle d'une liste de longueur paire, puis raconter ce qu'une valeur extrême fait à la moyenne ? Continue avec [[14 - Lire et tracer des graphiques|la lecture de graphiques]].

