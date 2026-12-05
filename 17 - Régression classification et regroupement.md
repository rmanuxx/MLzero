# 17 · Régression, classification et regroupement

> [!info] Vocabulaire du chapitre
> régression : prédiction numérique ; classification : prédiction de catégorie ; regroupement : rassemblement par similarité. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[16 - Explorer des CSV avec pandas|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[18 - Première régression linéaire|Suivant →]]

## Objectif et prérequis

Tu sais décrire une observation, distinguer caractéristiques et cible, et explorer un tableau. Tu vas maintenant apprendre à reconnaître trois types de problèmes de machine learning avant d'écrire un modèle. Le choix dépend de la **question posée**, du type de réponse souhaitée et des informations disponibles.

## 1. Apprendre à partir d'exemples

Dans un problème **supervisé**, les exemples d'apprentissage comportent des caractéristiques et une réponse connue, appelée cible. On utilise ces exemples pour ajuster un modèle qui produira une prédiction sur de nouvelles observations. Pour mesurer si ce modèle fonctionne sur des données nouvelles, il faudra l'évaluer sur des exemples séparés ; nous détaillerons cette méthode au [[20 - Apprentissage validation et test|chapitre 20]].

Dans un problème **non supervisé** comme le regroupement, l'algorithme reçoit des caractéristiques mais pas de cible connue à apprendre pour chaque observation. Il cherche une structure selon une méthode choisie. L'absence de cible ne signifie pas que le résultat a forcément une interprétation utile : il faut l'examiner.

## 2. Régression : prédire une quantité

On souhaite estimer le prix d'un logement à partir de sa surface et de son nombre de pièces. Pour les logements déjà vendus, le prix connu sert de cible :

```text
caractéristiques : surface, pièces → modèle → estimation d'un prix
cible connue dans les exemples : prix observé
```

Le résultat cherché est une quantité numérique, par exemple un prix ou une durée. C'est une tâche de **régression**. Le modèle peut fournir `120.5` milliers d'unités, mais ce n'est qu'une estimation : il faut confronter ses prédictions à des valeurs réelles et mesurer les erreurs.

La présence de chiffres ne suffit pas toujours à identifier une régression : un chiffre peut servir de code pour une catégorie. C'est le sens de la réponse qui détermine la tâche.

## 3. Classification : prédire une catégorie

Supposons que nous voulions classer un courriel comme `indésirable` ou `normal`, à partir de caractéristiques disponibles avant la décision. Les courriels déjà étiquetés fournissent les réponses connues. La sortie souhaitée est une catégorie : c'est une **classification**.

Même si on code `normal` par 0 et `indésirable` par 1, les valeurs 0 et 1 représentent ici deux catégories. Elles ne deviennent pas une quantité mesurée simplement parce qu'elles sont numériques. Une classification peut comporter deux catégories ou davantage.

Le modèle peut se tromper : compter seulement les bonnes réponses ne suffit pas toujours, par exemple si manquer un message dangereux ou bloquer un message important n'a pas le même coût. Nous étudierons les mesures et les erreurs plus tard.

## 4. Regroupement : explorer des ressemblances

Une librairie veut explorer les habitudes de ses clients. Elle possède pour chaque client le nombre d'achats et le montant total dépensé, mais aucune étiquette de type de client. Un algorithme peut essayer de former des **groupes** de clients proches selon les caractéristiques fournies.

La notion de proximité dépend de la méthode et de l'échelle des variables : si une colonne varie de 0 à 2 et l'autre de 0 à 10 000, la seconde peut peser davantage dans certaines distances. Un numéro de groupe, comme 0 ou 1, est un identifiant produit par la méthode, pas une catégorie vraie connue à l'avance ni une preuve que les clients sont identiques.

Après le calcul, il faut examiner les groupes et se demander s'ils ont un sens pour la librairie. Des groupes différents peuvent apparaître si on choisit d'autres caractéristiques, échelles ou paramètres.

## 5. Comparer les trois questions

| Question | Informations possibles | Réponse recherchée | Tâche |
|---|---|---|---|
| Estimer le prix d'un logement | surface, pièces | quantité numérique | régression supervisée |
| Reconnaître un courriel indésirable | caractéristiques du message | catégorie | classification supervisée |
| Explorer des clients similaires | nombre et montant d'achats | groupes à interpréter | regroupement non supervisé |

Avant de choisir ces entrées, demande-toi si elles sont disponibles **au moment où la prédiction ou l'analyse doit être faite**. Par exemple, le prix final d'une vente future ne peut pas être utilisé comme information d'entrée pour estimer ce prix avant la vente.

## 6. Une même situation, plusieurs questions

Pour des trajets, la question « Combien de minutes durera le prochain trajet ? » demande une quantité : régression. « Le trajet durera-t-il plus de 30 minutes ? » demande une catégorie oui/non : classification, si des exemples comportent cette réponse connue. « Quels trajets se ressemblent selon leur distance et durée ? » peut être une exploration par regroupement, sans étiquette.

Transformer une durée en catégorie peut simplifier une décision, mais on perd la durée précise : 31 et 90 minutes seraient toutes deux dans la catégorie « plus de 30 minutes ». Une seule colonne ou un seul jeu de données ne détermine donc pas automatiquement la tâche ; la question compte.

## Complément mathématique : comprendre avant de calculer

### La forme de la réponse détermine la question

Un trajet de 31 minutes et un trajet de 90 minutes ont des valeurs numériques différentes. Si la question est « combien de minutes ? », la réponse peut être 31 ou 90 : c'est une quantité pour une régression. Si la question est « plus de 30 minutes ? », les deux deviennent la catégorie `oui` : la différence entre 31 et 90 n'apparaît plus dans cette réponse.

Coder `oui` par 1 et `non` par 0 ne fait pas de ces codes des durées : ils représentent des catégories. Pour un regroupement, aucun de ces labels n'est fourni ; une distance et les variables retenues influencent les groupes. Ne déduis pas la tâche du seul fait que les valeurs sont des chiffres. Voir [[M03 - Vecteurs matrices probabilités]].

## 7. Exercice guidé · Identifier le problème

Pour chaque situation, choisis une tâche. Indique la cible si elle existe et propose deux caractéristiques disponibles au moment de la prédiction ou de l'analyse.

1. Estimer la consommation électrique du lendemain en kWh.
2. Reconnaître l'espèce connue d'une fleur à partir de mesures de pétales.
3. Explorer si des capteurs ont des comportements similaires, sans catégorie fournie.

> [!tip]- Indice
> Demande-toi si la réponse cherchée est une quantité, une catégorie déjà définie ou des groupes à explorer. Une prévision n'a accès qu'aux données connues avant son calcul.

> [!success]- Correction détaillée
> 1. **Régression** : la cible est la consommation du lendemain, un nombre de kWh. On peut envisager la consommation passée et une température prévue déjà disponible au moment de la prédiction.
> 2. **Classification** : la cible est l'espèce de la fleur, une catégorie connue pour les exemples d'apprentissage. La longueur et la largeur des pétales sont deux caractéristiques possibles.
> 3. **Regroupement** : aucune cible n'est fournie. La moyenne et la variation des mesures disponibles peuvent servir de caractéristiques pour explorer les ressemblances ; il faudra examiner ce que signifient les groupes obtenus.
>
> Dans chaque cas, vérifie le moment où les informations sont connues. Si une caractéristique n'existe qu'après l'événement à prédire, elle ne convient pas comme entrée de cette prédiction.

## 8. Sans le modèle · Transformer la question

Une entreprise veut d'abord estimer la durée d'un trajet en minutes. Elle décide ensuite de demander seulement si le trajet dépassera 30 minutes. Identifie la tâche pour chaque question ; explique la cible et ce que le changement de question fait perdre comme information.

> [!success]- Proposition de réponse
> La durée en minutes est une cible numérique de régression. Le dépassement ou non de 30 minutes est une cible catégorielle de classification. Les trajets de 31 et 90 minutes reçoivent la même catégorie `oui`, même si leurs durées diffèrent fortement.


## Point de passage

Peux-tu expliquer pourquoi le prix est une quantité, pourquoi 0/1 peut désigner des catégories, et pourquoi un groupe découvert n'est pas automatiquement une étiquette vraie ? Nous passerons ensuite à une [[18 - Première régression linéaire|première régression linéaire]].
