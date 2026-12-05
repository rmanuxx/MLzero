# 12 · Exemples, caractéristiques et cible

> [!info] Vocabulaire du chapitre
> caractéristique : information utilisée pour prédire ; cible : résultat que l’on cherche à prévoir. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[11 - Projet carnet météo|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[13 - Moyenne médiane et valeurs extrêmes|Suivant →]]

## Objectif et prérequis

Tu sais désormais utiliser des listes, des fonctions et lire un fichier. Nous entrons dans la partie consacrée aux données. Tu vas apprendre à lire un tableau comme une collection d'observations et à distinguer les informations disponibles pour faire une prédiction de la valeur qu'on cherche à prédire.

Dans ce chapitre, aucun modèle n'est entraîné : nous construisons d'abord le sens des données. Les maisons et leurs prix ci-dessous sont fictifs.

## 1. Une question avant un modèle

Supposons qu'une personne demande : « Quel pourrait être le prix d'une maison dont je connais la surface ? » Pour lui répondre, nous disposons d'exemples de ventes passées.

| Maison | Surface en m² | Prix en milliers d'unités |
|---|---:|---:|
| A | 40 | 80 |
| B | 60 | 120 |
| C | 80 | 160 |

Une **observation** ou un **exemple** est ici une maison vendue. Une ligne décrit une observation ; une colonne décrit un type d'information. La surface et le prix de la maison A appartiennent à la même ligne : perdre ce lien reviendrait à attribuer un prix à la mauvaise maison.

Nous allons utiliser ces données pour imaginer une prédiction de prix. Elles sont volontairement petites et parfaitement régulières pour faciliter les calculs : elles ne suffisent pas à représenter le marché immobilier réel.

## 2. Caractéristique et cible

Une **caractéristique** est une information fournie au modèle pour l'aider à faire sa prédiction. Dans notre question, la surface est disponible avant la prédiction : nous pouvons l'utiliser comme caractéristique.

La **cible** est la valeur que l'on cherche à estimer. Ici, c'est le prix. Pour les maisons déjà vendues, les exemples contiennent un prix connu : cette réponse permet au modèle d'apprendre, puis d'être évalué. Pour une maison nouvelle, le prix à estimer est encore inconnu au moment de l'utilisation.

La distinction dépend de la question. Si nous voulions prédire la surface à partir du prix, les rôles pourraient être inversés. Il faut donc définir la question et le moment de la prédiction avant de choisir les colonnes.

## 3. Du tableau aux listes Python

Par convention, on écrit souvent `X` pour les caractéristiques et `y` pour les cibles. Ces noms ne sont pas magiques : ils désignent ici deux variables que nous choisissons.

```python
X = [[40], [60], [80]]
y = [80, 120, 160]
print(X[0])
print(y[0])
```

`X` est une liste contenant trois listes. Chaque liste intérieure représente une ligne et contient ici une seule caractéristique : la surface. `X[0]` est `[40]`. `y[0]` est `80`. Les deux valeurs d'indice 0 concernent la maison A. Les autres indices correspondent de la même manière aux maisons B et C.

Nous avons donc **3 observations et 1 caractéristique par observation**. La liste de cibles contient 3 réponses, dans le même ordre. Les crochets supplémentaires dans `X` montrent les lignes : ce sont des listes Python ordinaires pour l'instant, pas encore des tableaux NumPy.

## 4. Prédire et vérifier sont deux étapes différentes

Une fois un modèle construit, la surface d'une nouvelle maison peut lui être donnée pour produire une estimation. Une estimation reste une prédiction, pas automatiquement le vrai prix. Pour savoir s'il se généralise à de nouvelles observations, il faut le tester honnêtement sur des exemples qui n'ont pas servi à ajuster le modèle ; nous détaillerons cette séparation au [[20 - Apprentissage validation et test|chapitre 20]].

Il faut aussi éviter de fournir comme entrée une information qu'on ne connaît qu'après la prédiction. Par exemple, si le prix final est précisément ce qu'on veut estimer, le mettre dans les caractéristiques comme s'il était disponible pour une nouvelle maison donnerait une réponse trompeuse. Cette situation est une forme de **fuite de données**, approfondie au [[25 - Valeurs manquantes et fuite de données|chapitre 25]].

## Atelier de raisonnement · Compter les dimensions

Avec trois maisons et deux caractéristiques par maison, `X = [[40, 1], [60, 2], [80, 3]]` compte **3 lignes × 2 colonnes**. Les prix correspondants peuvent être `y = [80, 120, 160]` : il y a 3 cibles. La ligne `X[1] = [60, 2]` correspond à `y[1] = 120` ; les indices commencent à zéro.

> [!tip]- À prévoir
> Si on ajoute une quatrième maison dont on connaît la surface, les pièces et le prix, combien de lignes ont `X` et `y` ? Et si on inverse deux lignes de `X` sans toucher à `y` ?

> [!success]- Vérification
> `X` a 4 lignes et 2 colonnes ; `y` contient 4 valeurs. Inverser seulement deux lignes de `X` associe des caractéristiques aux mauvais prix. Les dimensions vectorielles sont développées dans [[M03 - Vecteurs matrices probabilités]].

## 5. Exercice guidé · Ajouter le nombre de pièces

On ajoute une colonne connue avant la prédiction : A a 1 pièce, B en a 2 et C en a 3.

1. Réécris `X` avec la surface puis le nombre de pièces dans chaque ligne.
2. Garde `y` avec les prix correspondants.
3. Écris la ligne de caractéristiques d'une nouvelle maison de 50 m² et 2 pièces.
4. Précise combien il y a d'observations et de caractéristiques dans les exemples connus. Explique pourquoi on ne connaît pas encore la cible de la nouvelle maison.

> [!tip]- Indice
> Conserve l'ordre A, B, C pour `X` et `y`. Chaque ligne de `X` aura deux nombres dans le même ordre : surface, puis pièces.

> [!success]- Correction détaillée
> ```python
> X = [[40, 1], [60, 2], [80, 3]]
> y = [80, 120, 160]
> nouvelle_maison = [[50, 2]]
> print(X[1], y[1])
> ```
> Il y a 3 observations et 2 caractéristiques par observation. L'affichage `[60, 2] 120` relie bien la surface et les pièces de B à son prix. `nouvelle_maison` contient une seule ligne avec ses deux caractéristiques ; son prix est précisément la valeur recherchée, pas une entrée connue de cet exemple.

## 6. Sans le modèle · La station météo

Une station voudrait estimer la température maximale de demain. Elle dispose de la température actuelle, de l'humidité actuelle et, dans ses archives, de la température maximale observée le lendemain de chaque relevé. Propose deux caractéristiques et une cible. Pour une journée nouvelle, que peut-on connaître au moment de la prédiction ?

> [!success]- Proposition de réponse
> La température actuelle et l'humidité actuelle peuvent être des caractéristiques si elles sont mesurées avant la prédiction. La température maximale du lendemain est la cible. Dans les archives, elle est connue après coup ; pour demain, elle reste inconnue au moment où l'on fait la prédiction. Il faudrait aussi vérifier que l'humidité et la température sont mesurées au même moment pour chaque exemple.

## Point de passage

Explique ce que représente une ligne, ce que contient `X`, ce que contient `y` et pourquoi leur ordre doit correspondre. Sais-tu distinguer une caractéristique disponible d'une réponse connue seulement après coup ? Poursuis avec [[13 - Moyenne médiane et valeurs extrêmes|les résumés statistiques]].

