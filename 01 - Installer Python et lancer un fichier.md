# 01 · Installer Python et lancer un fichier

> [!info] Vocabulaire du chapitre
> interpréteur : programme qui exécute le code Python ; terminal : fenêtre pour lancer des commandes. Retrouve ces notions dans le [[A02 - Glossaire Python et machine learning|glossaire]].

[[00 - Parcours Python et ML|Sommaire]] · [[02 - Valeurs variables et types|Chapitre suivant →]]

## Ce que tu vas apprendre

À la fin de ce chapitre, tu sauras expliquer à quoi servent Python, un fichier `.py`, un éditeur et un terminal. Tu créeras un programme, tu l'exécuteras, puis tu apprendras à reconnaître quelques erreurs fréquentes. Aucune connaissance préalable de la programmation n'est nécessaire.

## 1. Un programme, c'est quoi ?

Un programme est une suite d'instructions écrites pour obtenir un résultat. Une recette de cuisine est une comparaison utile : elle décrit des étapes, mais un programme doit respecter une syntaxe très précise pour être compris.

**Python** est un langage de programmation. Dans ce cours, nous écrivons ses instructions sous forme de texte. L'**interpréteur Python** est le programme qui lit et exécute ces instructions. Un fichier dont le nom se termine par `.py` contient généralement du code Python ; l'extension aide à reconnaître son contenu.

Imagine le trajet suivant :

```text
toi → fichier bonjour.py → interpréteur Python → résultat dans le terminal
```

L'éditeur sert à écrire et enregistrer le fichier ; l'interpréteur exécute son contenu. Le terminal est une zone où tu écris des commandes et où certains résultats s'affichent. Ce sont trois rôles différents, même si VS Code réunit l'éditeur et le terminal dans une même fenêtre.

## 2. Vérifier Python sous Windows

Ouvre PowerShell ou le terminal de VS Code. À l'invite, saisis :

```powershell
python --version
```

Appuie sur Entrée. Si Python est accessible par cette commande, une ligne comme `Python 3.13.2` s'affiche ; le numéro exact peut être différent. Ici `python` désigne le programme à lancer et `--version` lui demande d'afficher sa version. Ce n'est pas du code à copier dans un fichier `.py`.

Si la commande ne fonctionne pas, essaie `py --version`. Si aucune des deux ne fonctionne, ouvre la [page officielle de téléchargement Python](https://www.python.org/downloads/), télécharge l'installateur Windows proposé, lance-le et suis les étapes affichées. Les écrans peuvent varier selon la version ; si l'installateur propose d'ajouter Python aux commandes du terminal, accepte cette option. Ferme et rouvre ensuite le terminal, puis vérifie à nouveau avec `python --version` ou `py --version`. Pour les détails, consulte les [instructions officielles pour Windows](https://docs.python.org/3/using/windows.html). Plusieurs installations peuvent coexister : une version affichée ne garantit pas que VS Code utilise exactement le même interpréteur.

### L'atelier déjà prévu dans ce parcours

Le sommaire indique un dossier `atelier_ml` avec un environnement `.venv`. Un **environnement virtuel** est un environnement Python isolé destiné à un projet : il aide à garder ses bibliothèques séparées de celles d'autres projets. Pour ce chapitre, aucune bibliothèque supplémentaire n'est nécessaire.

Si tu ouvres cet atelier dans VS Code et que son environnement existe, tu peux vérifier son interpréteur dans le terminal PowerShell :

```powershell
.\.venv\Scripts\python.exe --version
```

Ce chemin est relatif au dossier courant : il ne fonctionne que si le terminal est ouvert dans l'atelier. Si tu n'utilises pas cet environnement, `python` peut suffire ; les bibliothèques du parcours ne seront cependant pas forcément disponibles avec cet autre interpréteur.

## 3. Créer ton premier fichier

1. Dans VS Code, ouvre un dossier de travail par **Fichier → Ouvrir un dossier**.
2. Dans l'explorateur de fichiers de VS Code, crée un fichier nommé `bonjour.py`.
3. Dans ce fichier, écris la ligne suivante et enregistre avec `Ctrl+S` :

```python
print("Bonjour")
```

**Attention :** cette ligne va dans le fichier. La commande pour lancer le programme va dans le terminal. Écrire le nom du fichier et écrire son contenu sont deux actions distinctes.

## 4. Comprendre la ligne avant de l'exécuter

`print` est une fonction fournie par Python. Une **fonction** est un outil que l'on peut appeler pour effectuer une action. Les parenthèses indiquent ici l'appel de la fonction ; ce qui se trouve entre elles est l'information qu'on lui transmet, appelée **argument**.

Dans `print("Bonjour")`, l'argument est le texte `Bonjour`. Les guillemets indiquent à Python que ce qui se trouve entre eux est du texte ; ils ne s'affichent pas ici. La fonction écrit ce texte dans le terminal, puis passe à la ligne. Nous approfondirons les fonctions dans [[08 - Fonctions et paramètres]].

Avant de continuer, prédis ce qui apparaîtra : `Bonjour`, `"Bonjour"`, ou la ligne complète `print("Bonjour")` ?

## 5. Exécuter et observer

Dans VS Code, ouvre **Terminal → Nouveau terminal**. Assure-toi que ce terminal se trouve dans le dossier contenant `bonjour.py`. Dans PowerShell, `Get-Location` montre le dossier courant et `Get-ChildItem` liste son contenu.

Si le terminal se trouve ailleurs, utilise `cd` suivi du chemin du dossier, par exemple `cd "C:\Users\hp\Documents\mon_atelier"`, en remplaçant ce chemin par celui de ton propre dossier. Les guillemets protègent notamment les espaces du chemin. Vérifie ensuite avec `Get-Location` et `Get-ChildItem`.

Lance ensuite, depuis ce dossier :

```powershell
python bonjour.py
```

Si `python --version` échouait mais que `py --version` fonctionnait, utilise `py bonjour.py` dans ce même dossier.

Ou, si tu utilises l'environnement du parcours :

```powershell
.\.venv\Scripts\python.exe bonjour.py
```

Le premier élément de la commande choisit l'interpréteur ; `bonjour.py` lui indique quel fichier lire. Le résultat attendu est :

```text
Bonjour
```

Après l'affichage, l'invite de commande revient : ici le programme est terminé. Si tu modifies le fichier sans l'enregistrer, l'interpréteur peut relire l'ancienne version enregistrée. Enregistre, puis relance la commande.

## 6. Une expérience guidée

**Énoncé :** la bibliothèque de données veut un petit panneau d'accueil. Dans `bonjour.py`, fais afficher trois lignes dans cet ordre : un message de bienvenue, ton prénom, puis le résultat du calcul `3 + 4`.

Avant d'écrire, note les trois lignes attendues. Ensuite, exécute ton fichier. Sur la dernière ligne, le programme doit calculer le résultat plutôt que d'afficher le texte `3 + 4`.

> [!tip]- Indice
> Utilise un appel à `print` par ligne. Mets les messages textuels entre guillemets ; place `3 + 4` sans guillemets dans le dernier appel.

> [!success]- Correction expliquée
> ```python
> print("Bienvenue")
> print("Amina")
> print(3 + 4)
> ```
> La sortie est `Bienvenue`, puis `Amina`, puis `7`, chacune sur une ligne. Pour la troisième instruction, Python calcule d'abord `3 + 4`, puis transmet la valeur `7` à `print`. Remplace `Amina` par ton prénom. Avec `print("3 + 4")`, les guillemets indiqueraient du texte et le calcul ne serait pas effectué.

## 7. Dépanner sans paniquer

| Ce que tu observes | Première vérification |
|---|---|
| `python` n'est pas reconnu | Réessaie `py --version`, vérifie l'installation et rouvre le terminal. |
| Le fichier est introuvable | Vérifie le dossier courant, le nom exact et l'extension `.py`. |
| `SyntaxError` | Relis la ligne indiquée et celle qui précède : guillemets et parenthèses sont-ils fermés ? |
| Ancien résultat affiché | Enregistre le fichier et vérifie que tu exécutes le bon fichier. |

Une erreur est un indice : lis son message et le numéro de ligne, puis change une chose à la fois. Le chapitre [[09 - Erreurs et exceptions]] approfondira cette méthode.

## 8. Exercice sans modèle

Crée un fichier `calculs.py` qui affiche d'abord `Mes calculs`, puis les résultats de `8 + 2` et de `6 * 3`, chacun sur sa ligne. Prédiction : quelles sont les trois lignes affichées ? Quel argument reçoit `print` lors de chaque appel ?

> [!success]- Proposition de correction
> ```python
> print("Mes calculs")
> print(8 + 2)
> print(6 * 3)
> ```
> Les lignes affichées sont `Mes calculs`, `10`, puis `18`. Les arguments reçus par `print` sont respectivement le texte `Mes calculs`, le nombre 10 et le nombre 18.

## Pour savoir si tu peux continuer

Sans regarder la correction, peux-tu créer et enregistrer un fichier `.py`, le lancer depuis le bon dossier, expliquer ce que reçoit `print` et distinguer le texte `"3 + 4"` du calcul `3 + 4` ? Si oui, poursuis avec les [[02 - Valeurs variables et types|valeurs et variables]]. Sinon, reprends l'expérience en modifiant un seul élément à la fois.
