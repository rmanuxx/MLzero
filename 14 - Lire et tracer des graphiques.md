# 14 · Lire et tracer des graphiques

> [!info] Vocabulaire du chapitre
> axe : direction d’un graphique ; dispersion : étalement des observations. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[13 - Moyenne médiane et valeurs extrêmes|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[15 - Tableaux NumPy|Suivant →]]

## Objectif et prérequis

Tu sais reconnaître les observations et calculer des résumés statistiques. Tu vas maintenant lire un graphique, placer des points sur papier puis construire le même graphique avec Python et Matplotlib. Les données utilisées sont fictives : elles servent à apprendre à observer, pas à estimer de vrais prix immobiliers.

## 1. Pourquoi représenter les données ?

Un résumé comme une moyenne ne montre pas à lui seul la forme des données. Un graphique peut aider à repérer une tendance, des groupes ou des observations éloignées des autres. Il faut encore examiner les unités, la façon dont les données ont été recueillies et les valeurs du tableau : un graphique ne prouve pas qu'une observation est correcte ou incorrecte.

## 2. Lire les axes et les points

Considérons quatre maisons fictives :

| Maison | Surface en m² | Prix en milliers d'unités |
|---|---:|---:|
| A | 40 | 80 |
| B | 60 | 120 |
| C | 80 | 160 |
| D | 90 | 100 |

Un **nuage de points** montre chaque observation par un point. Nous choisissons l'axe horizontal pour la surface et l'axe vertical pour le prix. Le point `(40, 80)` représente la maison A : sa position horizontale correspond à 40 m² et sa position verticale à 80 milliers. Les deux coordonnées proviennent de la **même ligne**.

Pour lire un graphique, commence par son titre s'il existe, puis examine les axes, leurs unités et leurs graduations. Si l'axe vertical est exprimé en milliers, une valeur 80 correspond à 80 000 unités, pas à 80 unités. L'échelle des axes influence aussi l'impression visuelle d'une différence.

Les trois premières maisons ont une relation régulière dans ce jeu inventé : quand la surface augmente, le prix augmente aussi. Le point D `(90, 100)` se situe plus bas que ce que cette première tendance suggère. **Prédiction :** un prix de 100 pour 90 m² est-il automatiquement une erreur ?

Non. Il pourrait s'agir d'une maison nécessitant des travaux, d'une situation différente ou d'une erreur de saisie. Il faut chercher des informations supplémentaires. Une association visuelle ne démontre pas non plus que la surface, à elle seule, cause un prix : d'autres facteurs peuvent intervenir.

## Atelier de raisonnement · Lire deux points

Sur un graphique fictif, l’axe horizontal indique une distance en km et l’axe vertical une durée en minutes. Les points `(2, 10)` et `(4, 20)` signifient que 2 km correspondent à 10 minutes et 4 km à 20 minutes. Entre ces deux points, la durée augmente de `20 − 10 = 10` minutes quand la distance augmente de `4 − 2 = 2` km. Le rapport est donc `10 / 2 = 5 minutes par km`.

> [!tip]- À prévoir
> Le point `(4, 20)` signifie-t-il 20 km en 4 minutes ? Les deux points suffisent-ils pour garantir qu’un trajet de 100 km suit la même règle ?

> [!success]- Vérification
> Non : les coordonnées sont dans l’ordre des axes, donc 4 km et 20 minutes. Deux points ne garantissent pas la relation à de grandes distances ; extrapoler exige des hypothèses et d’autres observations. Le rapport de variation d’une droite est expliqué dans [[M02 - Droites erreurs et gradients]].

## 3. Exercice guidé sur papier

Dessine deux axes : surface de 0 à 100 par pas de 10 ; prix de 0 à 180 par pas de 20. Place les quatre couples du tableau. Entoure le point qui s'écarte de la tendance formée par les trois premiers. Note une question à poser avant de décider quoi faire de cette observation.

> [!tip]- Indice
> Pour chaque ligne, pars de la surface sur l'axe horizontal puis monte jusqu'au prix sur l'axe vertical. Ne relie pas les points par une ligne pour cet exercice.

> [!success]- Correction et raisonnement
> Les trois premiers points sont `(40, 80)`, `(60, 120)` et `(80, 160)` ; ils montent ensemble. Le quatrième est `(90, 100)` et se trouve sous cette tendance. On peut demander, par exemple, si le bien est dans le même état et la même zone que les autres ou si le prix a été correctement saisi. Cela ne permet pas à lui seul de conclure qu'il faut supprimer le point.

## 4. Préparer Matplotlib

**Matplotlib** est une bibliothèque Python de graphiques ; `pyplot` regroupe notamment les fonctions utilisées ici. L'environnement `.venv` indiqué dans le [[00 - Parcours Python et ML|sommaire]] est prévu pour le parcours. Depuis son dossier sous Windows, tu peux vérifier la disponibilité de Matplotlib avec :

```powershell
.\.venv\Scripts\python.exe -c "import matplotlib; print(matplotlib.__version__)"
```

Si la commande affiche une version, l'import fonctionne dans **cet interpréteur**. Si elle échoue, vérifie d'abord que le terminal est dans le dossier d'atelier et que `.venv` est présent. Pour un nouvel environnement où Python et `pip` sont déjà disponibles, l'installation de la bibliothèque dans l'environnement choisi peut se faire avec `python -m pip install matplotlib` ; consulte au besoin les [instructions officielles Matplotlib](https://matplotlib.org/stable/install/index.html). Un autre interpréteur peut utiliser un ensemble différent de bibliothèques.

## 5. Du tableau au graphique Python

Crée `graphique.py` dans l'atelier :

```python
import matplotlib.pyplot as plt

surfaces = [40, 60, 80, 90]
prix = [80, 120, 160, 100]

plt.scatter(surfaces, prix)
plt.xlabel("Surface (m²)")
plt.ylabel("Prix (milliers d'unités)")
plt.title("Maisons fictives : surface et prix")
plt.show()
```

`import matplotlib.pyplot as plt` rend le module `pyplot` disponible sous le nom court `plt`. Les deux listes doivent avoir la même longueur : chaque surface est associée au prix **du même indice**. Ainsi, `surfaces[0]` vaut 40 et `prix[0]` vaut 80 ; leur paire devient le premier point.

`plt.scatter(surfaces, prix)` reçoit les coordonnées horizontales puis verticales et prépare un nuage de points. `xlabel` et `ylabel` reçoivent les textes des axes ; `title` reçoit le titre. Ces fonctions configurent le graphique ; elles ne calculent pas de prédiction. `plt.show()` demande l'affichage du graphique. Selon l'environnement, une fenêtre peut s'ouvrir ou l'affichage peut fonctionner différemment.

Depuis le dossier de l'atelier, exécute le fichier avec `python graphique.py` ou l'interpréteur `.venv` indiqué au sommaire. Si rien ne s'affiche, vérifie l'import, le terminal et la prise en charge des fenêtres graphiques par ton environnement. Ne conclus pas que les données sont fausses simplement parce que la fenêtre ne s'ouvre pas.

## 6. Exercice guidé · Refaire le nuage

Sans recopier immédiatement le code, prépare deux listes pour les quatre maisons, trace le nuage et ajoute des noms d'axes avec leurs unités. Compare avec ton dessin sur papier. Vérifie le point de la maison D et explique ce qu'il représente.

> [!tip]- Indice
> La surface et le prix de D sont les derniers éléments des deux listes. Passe les surfaces en premier à `scatter`, puis les prix.

> [!success]- Correction détaillée
> ```python
> import matplotlib.pyplot as plt
>
> surfaces = [40, 60, 80, 90]
> prix = [80, 120, 160, 100]
> plt.scatter(surfaces, prix)
> plt.xlabel("Surface (m²)")
> plt.ylabel("Prix (milliers d'unités)")
> plt.title("Maisons fictives")
> plt.show()
> ```
> Le quatrième point représente 90 m² et un prix de 100 milliers d'unités. Si on réordonnait les surfaces sans réordonner les prix correspondants, on créerait de mauvaises associations et donc un graphique trompeur.

## 7. Sans le modèle · Comparer deux trajets

Pour trois trajets fictifs, les distances en kilomètres sont `[2, 4, 6]` et les durées correspondantes en minutes sont `[10, 18, 30]`. Dessine les points sur papier, puis adapte le programme : distance sur l'axe horizontal, durée sur l'axe vertical. Quel couple correspond au deuxième trajet ? Que peux-tu observer, et que ne peux-tu pas conclure avec ces trois seuls points ?

> [!success]- Proposition de correction
> ```python
> import matplotlib.pyplot as plt
>
> distances = [2, 4, 6]
> durees = [10, 18, 30]
> plt.scatter(distances, durees)
> plt.xlabel("Distance (km)")
> plt.ylabel("Durée (minutes)")
> plt.title("Trois trajets fictifs")
> plt.show()
> ```
> Le deuxième couple est `(4, 18)`. Dans ces trois exemples, les durées augmentent avec les distances. On ne peut pas conclure à une durée précise pour tous les trajets : circulation, itinéraire et mode de transport peuvent être différents.

## 8. Jusqu'où étendre une observation ?

Pour les maisons de 40 à 90 m², une question sur 70 m² se situe **dans** l'intervalle observé : c'est une interpolation. Une question sur 400 m² se situe bien **en dehors** : c'est une extrapolation. Cette dernière demande particulièrement de prudence, car rien dans ces quatre lignes ne montre ce qui se passe dans cette zone. Même une interpolation peut être peu fiable avec si peu d'exemples.

## Point de passage

Peux-tu lire les unités et les coordonnées d'un point, expliquer pourquoi deux listes doivent rester alignées et distinguer une observation inhabituelle d'une erreur prouvée ? Tu peux maintenant découvrir les [[15 - Tableaux NumPy|tableaux NumPy]].

