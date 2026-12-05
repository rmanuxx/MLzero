# 03 · Texte, nombres et conversions

> [!info] Vocabulaire du chapitre
> chaîne : valeur textuelle ; conversion : transformation d’une valeur en une autre représentation. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[02 - Valeurs variables et types|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[04 - Saisie au clavier|Suivant →]]

## Objectif

Tu sais maintenant associer un nom à une valeur et reconnaître les types `str`, `int` et `float`. Dans ce chapitre, tu vas comprendre pourquoi deux valeurs qui s'affichent pareil peuvent réagir différemment, puis transformer un texte numérique en nombre quand son contenu le permet.

Crée un fichier `conversions.py` dans l'atelier. Enregistre et lance-le après chaque essai. Avant d'exécuter, écris ta prédiction ; l'écart éventuel t'aidera à repérer ce qui reste à comprendre.

## 1. Même affichage, valeurs différentes

```python
print("21")
print(21)
```

Les deux lignes affichent `21`, sans les guillemets. Pourtant, `"21"` est du **texte**, une chaîne de caractères de type `str`, et `21` est un entier de type `int`. Les guillemets appartiennent à l'écriture du code : ils indiquent à Python de créer du texte ; ils ne font pas ici partie du texte affiché.

Pour vérifier :

```python
print(type("21"))
print(type(21))
```

La sortie indique `<class 'str'>` puis `<class 'int'>`. `type` reçoit chaque valeur et renvoie son type ; `print` affiche le résultat. L'apparence à l'écran ne suffit pas à identifier le type.

## 2. Que fait `+` ?

Prédis les résultats avant de les essayer :

```python
print("21" + "2")
print(21 + 2)
```

La première ligne affiche `212` : avec deux textes, `+` **concatène**, c'est-à-dire qu'il colle les caractères dans l'ordre. La seconde affiche `23` : avec deux nombres, `+` effectue une addition.

L'expression `"21" + 2` mélange un texte et un entier : elle produit une erreur `TypeError`. Python ne décide pas automatiquement si tu souhaites une addition ou un collage. Il faut choisir une conversion adaptée à ton intention.

## 3. Convertir avec `int`, `float` et `str`

Une conversion demande une nouvelle valeur à partir d'une valeur existante :

| Expression | Valeur renvoyée | Rôle |
|---|---|---|
| `int("21")` | `21`, entier | Lire un texte qui représente un entier. |
| `float("3.5")` | `3.5`, flottant | Lire un texte qui représente un nombre décimal. |
| `str(21)` | `"21"`, texte | Obtenir une représentation textuelle d'une valeur. |

Par exemple :

```python
texte = "21"
nombre = int(texte)
print(nombre + 2)
print(texte)
```

Suivons les valeurs : `texte` désigne `"21"` ; `int` reçoit ce texte et renvoie l'entier `21` ; `nombre` désigne cet entier ; l'addition produit `23`. La dernière ligne affiche toujours `21` : convertir n'a pas modifié la valeur associée à `texte`. Comme les guillemets ne s'affichent pas, on peut utiliser `type(texte)` pour vérifier qu'il reste du texte.

## 4. Une conversion peut échouer

`int("soleil")` produit une erreur `ValueError` : le texte ne décrit pas un entier. `int("3.5")` produit aussi `ValueError` : ce texte décrit un décimal, pas l'écriture d'un entier. Pour celui-ci, `float("3.5")` convient. Dans les chaînes destinées à `float`, écris le séparateur décimal avec un point : `float("3,5")` échoue.

La conversion d'un texte et la conversion d'un nombre flottant sont deux situations différentes : `int("3.5")` échoue alors que `int(3.5)` renvoie `3` en supprimant la partie fractionnaire. Ce n'est pas un arrondi. Ne suppose donc pas que toutes les écritures visuellement proches se convertissent de la même manière.

Pour observer une erreur sans perdre ton travail, essaie une instruction fautive dans un petit fichier séparé ; lis le message et la ligne indiquée. Nous apprendrons à gérer les exceptions plus tard, au [[09 - Erreurs et exceptions|chapitre 09]].

## 5. Attention aux flottants

Un `float` permet de nombreux calculs décimaux, mais sa représentation est approximative pour certaines valeurs. Par exemple, `0.1 + 0.2` peut afficher `0.30000000000000004`. Ce n'est pas une raison pour renoncer aux flottants en machine learning ; c'est une limite à connaître. Pour des calculs d'argent exigeant des règles décimales exactes, on utilise généralement des entiers dans la plus petite unité pertinente ou le module `decimal`, selon le besoin.

## Atelier de raisonnement · Des chiffres ou des nombres ?

À la main, `12 + 3 = 15`. En Python, `"12" + "3"` produit le texte `"123"` : on assemble les caractères. En revanche, `int("12") + int("3")` convertit chaque texte en entier puis calcule 15. La conversion reçoit un texte et retourne un nombre ; les deux étapes ont des rôles différents.

> [!tip]- À prévoir
> Que vaut `float("2.5") * 2` ? Et que se passe-t-il avec `int("2.5")` ?

> [!success]- Vérification
> Le premier calcul vaut `5.0`. Le second lève `ValueError` : la chaîne `"2.5"` n’est pas une écriture entière acceptée par `int`. Les flottants sont approximatifs pour certains décimaux ; pour des montants exacts en monnaie on peut aussi compter en centimes entiers.

## 6. Exercice guidé · Deux opérations différentes

Une fiche contient deux textes : `"21"` et `"2"`. Tu veux d'abord afficher les caractères collés, puis additionner les valeurs numériques. Avant de coder, prédis les deux sorties. Écris un petit programme qui réalise les deux opérations et explique l'ordre des étapes de la seconde.

> [!tip]- Indice
> Le premier `+` reçoit deux chaînes. Pour le calcul numérique, transforme chaque chaîne en entier avec `int` avant d'utiliser `+`.

> [!success]- Correction expliquée
> ```python
> texte_a = "21"
> texte_b = "2"
> print(texte_a + texte_b)
> nombre_a = int(texte_a)
> nombre_b = int(texte_b)
> print(nombre_a + nombre_b)
> ```
> La sortie est `212`, puis `23`. `int` reçoit d'abord `"21"` et renvoie 21 ; un autre appel reçoit `"2"` et renvoie 2. Python additionne ensuite 21 et 2 puis transmet 23 à `print`. Les variables `texte_a` et `texte_b` restent des chaînes.

## 7. Sans le modèle · Une mesure doublée

Une mesure est stockée comme texte `"3.5"`. Convertis-la en nombre, multiplie-la par 2 et affiche le résultat ainsi que son type. Prédis les sorties, puis explique pourquoi `int("3.5")` ne convient pas.

> [!tip]- Indice
> La mesure contient un point décimal. Utilise `float` pour convertir le texte avant de multiplier.

> [!success]- Proposition de correction
> ```python
> texte_mesure = "3.5"
> mesure = float(texte_mesure)
> double = mesure * 2
> print(double)
> print(type(double))
> ```
> `float` reçoit le texte et renvoie le nombre flottant `3.5`. Le calcul donne `7.0` et le type affiché est `float`. `int("3.5")` ne reconnaît pas ce texte comme l'écriture d'un entier.

## Point de passage

Sans lancer Python, peux-tu expliquer pourquoi `"4" + "2"` donne `"42"` alors que `int("4") + int("2")` donne `6` ? Peux-tu donner un exemple de texte qu'`int` ne peut pas convertir ? Dans le [[04 - Saisie au clavier|chapitre 04]], tu utiliseras ces conversions avec des réponses saisies au clavier.

