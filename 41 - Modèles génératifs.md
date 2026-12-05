# 41 · Modèles génératifs : produire et vérifier

> [!info] Vocabulaire
> Un modèle génératif produit de nouvelles sorties ; un contexte lui fournit des informations pour orienter cette production. Retrouve ces mots dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[40 - Regroupement et apprentissage par renforcement|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]]

## Objectif et prérequis

Tu sais distinguer une tâche, des données d'apprentissage et une évaluation séparée. Tu vas découvrir ce qu'est une génération conditionnée par un contexte, comprendre pourquoi une réponse fluide n'est pas une preuve de vérité, puis construire une petite évaluation reproductible. Nous utiliserons uniquement des exemples fictifs locaux ; aucun service ou modèle externe n'est nécessaire.

## 1. Produire plutôt que choisir une catégorie

Un classifieur peut choisir une catégorie comme `positif` ou `negatif`. Un **modèle génératif** vise à produire de nouvelles données : par exemple du texte, une image ou une autre sortie. Certains modèles produisent une sortie à partir d'un **contexte**, comme une question ou le début d'une phrase.

Un modèle de langage peut générer du texte progressivement. Il traite une entrée sous forme de petits éléments appelés **tokens**, puis estime des possibilités de suite en fonction de ce contexte et de ses paramètres. Un token n'est pas toujours un mot entier : il peut représenter une partie de mot ou un autre fragment. Différentes stratégies peuvent choisir la suite à partir des scores ; la génération peut donc varier.

Le **préentraînement** désigne une phase où les paramètres du modèle sont ajustés sur des données. L'**inférence** est l'utilisation d'un modèle ajusté pour produire une sortie. Produire un texte plausible ne garantit pas que les faits sont exacts, ni que le modèle a accès aux sources nécessaires.

## 2. Une simulation très simple

Supposons une règle fictive : après le mot `chat`, on autorise les suites `dort` ou `joue`. Un programme pourrait choisir l'une de ces deux suites. Il ne s'agit pas d'un modèle de langage entraîné : c'est seulement un moyen de visualiser le choix d'une suite selon un contexte.

Si la règle autorise `dort` et `joue`, aucune ne devient vraie parce qu'elle a été choisie. De même, une réponse générée peut être grammaticalement convaincante tout en contenant un chiffre faux. Il faut donc vérifier la sortie contre les données ou références appropriées.

## 3. Évaluer une tâche avant d'évaluer un score

Supposons qu'on demande trois calculs, avec des réponses fictives d'un système :

| Question | Réponse attendue | Réponse fictive |
|---|---:|---:|
| Combien font 2 + 3 ? | 5 | 5 |
| Combien font 4 × 2 ? | 8 | 9 |
| Combien font 7 − 1 ? | 6 | 6 |

Sur ces trois questions, deux réponses correspondent exactement à la référence ; la proportion correcte est `2 / 3`, soit environ 0,67. Les réponses attendues et obtenues doivent être alignées : comparer la réponse d'une question à la référence d'une autre rendrait le résultat inutile.

Ce mini-test mesure seulement l'égalité sur trois calculs simples inventés. Il ne permet pas de conclure à la qualité générale d'un modèle, ni à sa capacité à répondre à d'autres types de questions.

## Comprendre les maths derrière cette étape

### Calcul à la main : évaluer une génération

Sur cinq questions fictives, supposons que trois réponses correspondent exactement à la référence. La proportion de correspondances exactes est `3 / 5 = 0,6`, soit 60 %. Ce nombre décrit uniquement ce petit jeu et ce critère : une réponse juste formulée autrement peut être comptée fausse, et une réponse qui correspond peut manquer de contexte.

Si le jeu comporte zéro question, `0 / 0` n'est pas défini : le programme doit traiter ce cas au lieu de calculer la division. Dans le corrigé, `compter_correctes` reçoit les réponses et références, vérifie leur nombre et renvoie le nombre de correspondances ; le programme appelant calcule ensuite la proportion si la liste n'est pas vide. Des critères complémentaires et un examen des erreurs sont nécessaires ; une sortie fluide ne garantit pas sa vérité. Voir [[M01 - Mathématiques pour les données]].

## 4. Exercice guidé · Vérifier les réponses

Écris une fonction `compter_correctes` qui reçoit deux listes de réponses, vérifie qu'elles ont la même longueur, puis renvoie le nombre de paires identiques. Dans le programme appelant, vérifie aussi que les listes ne sont pas vides avant de calculer une proportion, afin de ne pas diviser par zéro.

Utilise les réponses du tableau. Avant de coder, identifie le calcul faux et calcule le nombre correct ainsi que la proportion. Teste également deux listes de longueurs différentes et deux listes vides.

> [!tip]- Indice
> `zip(attendues, obtenues)` associe les valeurs de même position, mais s'arrête à la plus courte des listes : il faut vérifier les longueurs avant la boucle. `raise ValueError(...)` signale une entrée que ton programme ne peut pas traiter.

> [!success]- Correction détaillée
> ```python
> def compter_correctes(attendues, obtenues):
>     if len(attendues) != len(obtenues):
>         raise ValueError("Les listes doivent avoir la même longueur.")
>     nombre = 0
>     for attendue, obtenue in zip(attendues, obtenues):
>         if attendue == obtenue:
>             nombre = nombre + 1
>     return nombre
>
> attendues = [5, 8, 6]
> obtenues = [5, 9, 6]
> correctes = compter_correctes(attendues, obtenues)
> if len(attendues) == 0:
>     print("Aucune réponse à évaluer.")
> else:
>     print("Correctes :", correctes)
>     print("Proportion :", correctes / len(attendues))
> ```
> La fonction reçoit les deux listes, vérifie leur longueur et renvoie 2 : seules les première et troisième réponses correspondent. Le programme affiche une proportion proche de 0,67. Pour deux listes vides de même longueur, la fonction renvoie 0 et le programme affiche `Aucune réponse à évaluer.` au lieu de diviser par zéro. Pour des longueurs différentes, la fonction déclenche `ValueError` avant la comparaison.

## 5. Les limites de l'égalité exacte

Pour des réponses rédigées, deux formulations différentes peuvent être toutes deux correctes. Comparer les textes caractère par caractère peut donc compter une bonne réponse comme fausse. À l'inverse, une réponse peut contenir les mots attendus tout en affirmant une information incorrecte.

Selon la tâche, on peut combiner vérification des faits et des sources, respect d'un format, examen humain de cas ambigus, mesures d'erreur et attention portée aux biais. Il faut choisir des exemples variés et définir la méthode avant de comparer des systèmes. Dans un usage réel, pense aussi à la confidentialité des informations envoyées et au coût d'une réponse erronée.

## 6. Sans le modèle · Concevoir un test plus utile

Tu veux vérifier si un système répond à des questions sur un document fourni. Propose trois questions : une réponse directement présente dans le document, une question dont la réponse est absente et une formulation différente d'un même fait. Pour chacune, indique comment tu vérifierais la réponse et pourquoi une simple égalité de texte peut être insuffisante.

> [!success]- Proposition de réponse
> On peut demander la date explicitement écrite dans le document et la comparer à cette source ; demander un fait absent et vérifier que la réponse ne l'invente pas ; puis reformuler une question pour voir si une réponse correcte reste acceptée même avec des mots différents. Une personne peut examiner les cas où plusieurs formulations sont valides. Les références doivent rester séparées des réponses à évaluer.

## Pour continuer

Cette introduction n'enseigne ni l'entraînement complet d'un modèle génératif ni une méthode d'évaluation universelle. Pour progresser, approfondis les représentations textuelles, les probabilités, la provenance des données, les protocoles de test et les risques propres à l'usage envisagé. Reviens au [[00 - Parcours Python et ML|sommaire]] ou au [[A02 - Glossaire Python et machine learning|glossaire]] selon tes besoins.
