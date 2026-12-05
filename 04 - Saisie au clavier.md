# 04 · Saisie au clavier

> [!info] Vocabulaire du chapitre
> entrée : information fournie au programme ; `input` renvoie le texte saisi. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[03 - Texte nombres et conversions|← Précédent]] · [[00 - Parcours Python et ML|Sommaire]] · [[05 - Conditions|Suivant →]]

## Objectif

Jusqu'ici, les valeurs étaient écrites dans ton fichier. Tu vas maintenant demander une information à la personne qui lance le programme, la récupérer et, si nécessaire, la convertir avant de calculer. Tu utiliseras les variables du chapitre 02 et les conversions du chapitre 03.

Crée `saisie.py` dans ton dossier d'atelier, enregistre-le et lance-le dans le terminal comme au [[01 - Installer Python et lancer un fichier|chapitre 01]]. Le programme peut sembler s'arrêter pendant qu'il attend ta réponse : c'est normal.

## 1. Lire une réponse avec `input`

```python
prenom = input("Quel est ton prénom ? ")
print("Bonjour", prenom)
```

Voici ce qui se passe :

1. `input` reçoit le texte `"Quel est ton prénom ? "` et l'affiche comme invitation.
2. Le programme attend que la personne écrive une réponse dans le terminal et appuie sur **Entrée**.
3. `input` renvoie la ligne saisie sous forme de texte, sans le caractère de fin de ligne envoyé par Entrée.
4. L'affectation associe ce texte au nom `prenom`.
5. `print` reçoit deux arguments : le texte `"Bonjour"` et la valeur de `prenom`, puis les affiche séparés par un espace par défaut.

Par exemple, si tu tapes `Lina` puis Entrée, la deuxième ligne du programme affiche `Bonjour Lina`. Le nom tapé ne fait pas partie du fichier : une autre personne peut donner une réponse différente au prochain lancement.

## 2. Une réponse est toujours du texte

Que se passe-t-il si une personne tape `20` ? `input` renvoie le texte `"20"`, et non l'entier `20`. L'affichage peut prêter à confusion car `print` n'affiche pas les guillemets.

```python
reponse = input("Écris un nombre : ")
print(reponse)
print(type(reponse))
```

Avec une saisie `20`, le programme affiche `20` puis `<class 'str'>`. `type` reçoit le texte et renvoie son type ; `print` affiche le résultat. Si la personne appuie sur Entrée sans rien écrire, la réponse est une chaîne vide `""`, elle aussi de type `str`.

## 3. De la saisie au calcul

Si nous voulons ajouter 1 à un entier saisi, il faut convertir le texte obtenu :

```python
texte_nombre = input("Un entier : ")
nombre = int(texte_nombre)
resultat = nombre + 1
print(resultat)
```

Avec la saisie `20`, suis le trajet :

| Étape | Valeur | Ce qui se passe |
|---|---|---|
| `input` | texte `"20"` | La ligne saisie est renvoyée. |
| `int(texte_nombre)` | entier `20` | La chaîne valide est convertie en entier. |
| `nombre + 1` | entier `21` | Python calcule une addition. |
| `print(resultat)` | affichage `21` | La valeur est transmise à `print`. |

Séparer les étapes rend l'évolution des valeurs visible. Sans conversion, `texte_nombre + 1` mélangerait texte et entier et provoquerait `TypeError`.

## 4. Que se passe-t-il avec une réponse inattendue ?

Teste les entrées suivantes en relançant le programme précédent pour chaque cas :

| Saisie | Résultat attendu |
|---|---|
| `20` | Conversion en 20, puis affichage de 21. |
| `0` | Conversion en 0, puis affichage de 1. |
| `vingt` | `ValueError` : le texte ne représente pas un entier. |
| Rien, puis Entrée | `ValueError` : la chaîne vide ne représente pas un entier. |

L'erreur apparaît à l'étape `int(texte_nombre)` ; les lignes suivantes ne s'exécutent pas normalement. Lis le message et recommence avec une entrée valide. Nous apprendrons à prévoir des choix dans [[05 - Conditions]] et à gérer les exceptions dans [[09 - Erreurs et exceptions]]. Pour le moment, l'objectif est de comprendre où la conversion échoue.

## Atelier de raisonnement · Un ticket simple

Un article coûte 4 € et la personne en demande 3. À la main, le total est `4 × 3 = 12 €`. Si l’utilisateur saisit `3`, `input` retourne le texte `"3"`, pas l’entier 3. Convertir ce texte avec `int` fournit l’entier utilisable pour calculer.

> [!tip]- À prévoir
> Quelle différence entre `"3" * 4` et `int("3") * 4` ? Que se passe-t-il si l’utilisateur saisit `trois` ?

> [!success]- Vérification
> Le premier calcul répète le texte et donne `"3333"` ; le second donne le nombre 12. `int("trois")` lève `ValueError` : l’entrée doit être traitée comme texte invalide ; le [[09 - Erreurs et exceptions|chapitre 09]] approfondit ce cas.

## 5. Exercice guidé · Un compteur d'anniversaires

Demande à une personne son âge sous forme d'un nombre entier. Convertis sa réponse et affiche le résultat du calcul « âge saisi + 1 » comme âge prévu au prochain anniversaire. Sépare la saisie, la conversion et le calcul.

Avant d'écrire, trace les valeurs pour une saisie de `20`. Puis essaie le programme avec `20` et `0`. Enfin, prédis et observe l'erreur avec `vingt`. Ce calcul est un exercice : il suppose une réponse entière et ne vérifie pas si l'âge saisi est réaliste.

> [!tip]- Indice
> Commence par `texte_age = input(...)`. Utilise `int(texte_age)` pour obtenir un nombre, puis ajoute 1 à ce nombre. N'oublie pas d'enregistrer le fichier avant de le relancer.

> [!success]- Correction détaillée
> ```python
> texte_age = input("Quel âge as-tu ? ")
> age = int(texte_age)
> prochain_age = age + 1
> print("Au prochain anniversaire :", prochain_age)
> ```
> Pour une saisie `20`, `input` renvoie `"20"`, `int` renvoie 20, puis l'addition produit 21. La sortie est `Au prochain anniversaire : 21`. Pour `0`, elle indique 1. Avec `vingt`, `int` lève `ValueError` et le programme s'arrête à cette ligne.

## 6. Sans le modèle · Calculer le coût de plusieurs articles

Demande un prix unitaire décimal et une quantité entière. Calcule et affiche leur produit. Pour tester, saisis `2.5` puis `4` : prédis d'abord ce que renvoie chaque `input`, quels types tu dois obtenir après conversion et le résultat du calcul. Tu peux ensuite essayer une réponse vide pour voir à quelle étape l'erreur apparaît.

> [!tip]- Indice
> Utilise `float` pour le prix et `int` pour la quantité. Dans cet exercice, saisis le prix avec un point décimal. `*` effectue la multiplication.

> [!success]- Proposition de correction
> ```python
> texte_prix = input("Prix unitaire : ")
> texte_quantite = input("Quantité : ")
> prix = float(texte_prix)
> quantite = int(texte_quantite)
> total = prix * quantite
> print("Total :", total)
> ```
> Les saisies `2.5` et `4` arrivent comme les textes `"2.5"` et `"4"`. `float` renvoie `2.5`, `int` renvoie 4, puis le produit affiché est `10.0`. Cette version suppose des saisies valides ; une chaîne vide provoque `ValueError` à sa conversion. Comme vu au chapitre 03, les flottants ont des limites pour les calculs financiers exacts.

## Point de passage

Sans regarder la correction, peux-tu tracer une saisie depuis l'invitation jusqu'au résultat affiché, expliquer pourquoi `input` donne du texte et dire ce que fait `int` quand il reçoit `"vingt"` ? Lorsque c'est clair, continue avec les [[05 - Conditions|conditions]], qui permettront au programme de choisir entre plusieurs actions.

