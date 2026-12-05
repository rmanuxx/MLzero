# Glossaire Python et machine learning

[[00 - Parcours Python et ML|← Sommaire]]

Ce glossaire sert à retrouver un mot rencontré dans le parcours. Les termes sont regroupés par thème puis classés par ordre alphabétique dans chaque groupe. Lis d'abord les chapitres concernés : une définition courte ne remplace pas les exemples et les exercices.

Les mots anglais utilisés dans les bibliothèques sont indiqués entre parenthèses quand ils sont courants. Les définitions concernent le sens employé dans ce parcours ; certains termes ont d'autres sens selon le contexte.

## Commencer avec Python

- **Argument** : valeur fournie lors d'un appel de fonction. Dans `augmenter(5)`, `5` est l'argument. [[08 - Fonctions et paramètres]]
- **Bibliothèque** : ensemble de code réutilisable. Par exemple, NumPy fournit des outils pour manipuler des tableaux. [[15 - Tableaux NumPy]]
- **Booléen (`bool`)** : valeur `True` ou `False`, notamment produite par une comparaison. `3 > 2` donne `True`. [[05 - Conditions]]
- **Chaîne de caractères (`str`, texte)** : suite de caractères. `"12"` est du texte, même si elle contient des chiffres. [[03 - Texte nombres et conversions]]
- **Dictionnaire (`dict`)** : association de clés à des valeurs. Dans `{"ville": "Lyon"}`, la clé `"ville"` donne accès à `"Lyon"`. [[07 - Listes et dictionnaires]]
- **Environnement virtuel** : environnement Python propre à un projet, utilisé pour gérer ses bibliothèques. Le dossier `.venv` de l'atelier contient un interpréteur et ses dépendances. [[01 - Installer Python et lancer un fichier]]
- **Exception** : événement signalant qu'une opération n'a pas pu se dérouler normalement. `int("bonjour")` déclenche `ValueError`. [[09 - Erreurs et exceptions]]
- **Flottant (`float`)** : nombre représenté en virgule flottante, par exemple `2.5`. Certains nombres décimaux y sont approximatifs. [[03 - Texte nombres et conversions]]
- **Fonction** : bloc nommé qui reçoit éventuellement des informations et peut renvoyer une valeur. `len([4, 5])` reçoit une liste et renvoie 2. [[08 - Fonctions et paramètres]]
- **Import** : opération qui rend disponibles des éléments d'un module. `import statistics` permet d'utiliser `statistics.mean`. [[10 - Fichiers modules et imports]]
- **Interpréteur Python** : programme qui lit et exécute les instructions Python. On lui fournit par exemple le fichier `bonjour.py`. [[01 - Installer Python et lancer un fichier]]
- **Liste (`list`)** : collection ordonnée et modifiable. Dans `[18, 20]`, l'élément d'indice 0 vaut 18. [[07 - Listes et dictionnaires]]
- **Module** : code organisé sous un nom que l'on peut importer. `statistics` contient notamment des fonctions de résumé statistique. [[10 - Fichiers modules et imports]]
- **Nombre entier (`int`)** : nombre sans partie fractionnaire, comme `-2`, `0` ou `21`. [[02 - Valeurs variables et types]]
- **`None`** : valeur spéciale souvent utilisée pour représenter l'absence de résultat. Une fonction qui se termine sans `return` explicite renvoie `None`. [[08 - Fonctions et paramètres]]
- **Paramètre** : nom déclaré dans la définition d'une fonction pour recevoir une valeur lors d'un appel. Dans `def doubler(nombre):`, `nombre` est le paramètre. [[08 - Fonctions et paramètres]]
- **`print` et `return`** : `print` affiche une valeur ; `return` termine une fonction et rend une valeur à son appelant. Afficher 8 ne suffit pas à renvoyer 8 pour un calcul ultérieur. [[08 - Fonctions et paramètres]]
- **Script ou fichier Python** : fichier contenant du code Python, généralement avec l'extension `.py`. `bonjour.py` peut contenir un appel à `print`. [[01 - Installer Python et lancer un fichier]]
- **Terminal** : espace où l'on saisit des commandes et lit certains résultats. La commande `python bonjour.py` demande à l'interpréteur d'exécuter un fichier. [[01 - Installer Python et lancer un fichier]]
- **Traceback** : trace des appels menant à une exception. La dernière ligne indique généralement le type d'erreur ; on remonte ensuite vers le fichier et la ligne concernés. [[09 - Erreurs et exceptions]]
- **Variable et affectation** : un nom associé à une valeur. `prix = 10` associe 10 au nom `prix` ; `=` n'est pas le test d'égalité `==`. [[02 - Valeurs variables et types]]

## Lire des données

- **Caractéristique (*feature*)** : information fournie à un modèle. Pour estimer un prix, la surface connue avant la vente peut être une caractéristique. [[12 - Exemples caractéristiques et cible]]
- **Cible (*target*)** : valeur que l'on veut prédire. Dans l'exemple immobilier, le prix connu des ventes passées est la cible. [[12 - Exemples caractéristiques et cible]]
- **Colonne** : ensemble de valeurs décrivant une même information, par exemple la surface des maisons. Son nom et son unité doivent être compris avant l'analyse. [[12 - Exemples caractéristiques et cible]]
- **Étiquette ou classe (*label*)** : catégorie associée à un exemple de classification. `indésirable` et `normal` sont deux étiquettes possibles. [[19 - Classification]]
- **Observation ou exemple** : élément décrit par les données. Une ligne peut représenter une maison, une fleur ou un trajet. [[12 - Exemples caractéristiques et cible]]
- **Tableau et forme (*shape*)** : organisation des valeurs et nombre d'éléments dans chaque dimension. Une forme `(3, 2)` indique trois lignes et deux colonnes. [[15 - Tableaux NumPy]]
- **Valeur manquante (`NaN`)** : information absente dans certaines représentations numériques. Un prix absent ne signifie pas que son montant vaut zéro. [[25 - Valeurs manquantes et fuite de données]]
- **`X` et `y`** : noms fréquents pour les caractéristiques et les cibles. Si `X[0]` décrit la maison A, `y[0]` doit être sa réponse correspondante. [[12 - Exemples caractéristiques et cible]]

## Décrire les données

- **Corrélation** : association observée entre des variables. Deux quantités peuvent évoluer ensemble sans que l'une cause l'autre. [[29 - Interprétation et causalité]]
- **Dispersion** : façon dont les valeurs ou résultats s'écartent les uns des autres. Deux listes peuvent avoir la même moyenne et des étendues différentes. [[13 - Moyenne médiane et valeurs extrêmes]]
- **Échantillon** : ensemble d'observations utilisé dans une étude. Un échantillon de dix trajets ne représente pas forcément tous les trajets possibles. [[13 - Moyenne médiane et valeurs extrêmes]]
- **Étendue** : maximum moins minimum. Pour `[2, 3, 40]`, l'étendue est `40 - 2 = 38`. [[13 - Moyenne médiane et valeurs extrêmes]]
- **Médiane** : valeur centrale après tri, ou moyenne des deux valeurs centrales si leur nombre est pair. La médiane de `[10, 12, 14, 16]` vaut 13. [[13 - Moyenne médiane et valeurs extrêmes]]
- **Moyenne** : somme des valeurs divisée par leur nombre. Pour `[10, 12, 14]`, elle vaut 12. [[13 - Moyenne médiane et valeurs extrêmes]]
- **Nuage de points** : graphique représentant chaque observation par ses coordonnées sur deux axes. Une maison peut être représentée par sa surface en abscisse et son prix en ordonnée. [[14 - Lire et tracer des graphiques]]
- **Population** : ensemble des éléments que l'étude cherche à décrire. Pour étudier tous les trajets d'une ville, dix trajets observés ne sont qu'un échantillon de cette population.
- **Valeur extrême** : observation éloignée de la plupart des autres. `100` dans `[10, 12, 14, 100]` mérite vérification ; ce n'est pas forcément une erreur. [[13 - Moyenne médiane et valeurs extrêmes]]

## Construire un modèle

- **Activation** : fonction transformant la sortie d'une unité de calcul. ReLU renvoie `max(0, z)` : pour `z = -3`, elle renvoie 0. [[31 - Calculer un neurone à la main]]
- **Apprentissage supervisé** : apprentissage à partir d'exemples dont la cible est connue. Associer des surfaces à des prix connus en est un exemple. [[17 - Régression classification et regroupement]]
- **Apprentissage non supervisé** : recherche d'une structure sans cible fournie à l'algorithme. On peut explorer des clients semblables à partir de leurs achats. [[17 - Régression classification et regroupement]]
- **Biais d'un neurone** : paramètre ajouté à la somme des entrées pondérées. Dans `3 × 2 - 1`, `-1` joue ce rôle. [[31 - Calculer un neurone à la main]]
- **Classification** : tâche qui prédit une catégorie. Reconnaître si un message est normal ou indésirable en est une. Les codes 0 et 1 peuvent représenter des catégories. [[19 - Classification]]
- **Fonction de perte (*loss*)** : nombre résumant l'écart que l'entraînement cherche à réduire. Une erreur quadratique compare les prédictions et cibles en élevant les écarts au carré. [[33 - Gradients et boucle apprentissage]]
- **Gradient** : indication de variation locale de la perte par rapport aux paramètres. Il sert à calculer une mise à jour, mais ne garantit pas une baisse avec n'importe quel taux. [[33 - Gradients et boucle apprentissage]]
- **Hyperparamètre** : réglage choisi avant l'ajustement d'un modèle, comme le nombre de voisins à consulter. Il se distingue des paramètres appris par `fit`. [[28 - Réglage des hyperparamètres]]
- **K-means** : méthode de regroupement qui cherche à réduire l'inertie, c'est-à-dire la somme des distances euclidiennes au carré entre chaque point et son centre assigné. Les numéros de groupe sont arbitraires et l'algorithme ne garantit pas toujours la meilleure solution globale. [[40 - Regroupement et apprentissage par renforcement]]
- **Modèle** : procédure ajustable qui produit des sorties à partir d'entrées. Une droite ajustée peut estimer un prix à partir d'une surface. [[18 - Première régression linéaire]]
- **Paramètre appris** : valeur ajustée pendant l'entraînement, comme le poids d'une couche linéaire. [[28 - Réglage des hyperparamètres]]
- **Poids** : paramètre qui multiplie une entrée dans un calcul pondéré. Dans `3 × 2`, 3 peut être le poids et 2 l'entrée. [[31 - Calculer un neurone à la main]]
- **Regroupement (*clustering*)** : construction de groupes selon une notion de proximité sans classes cibles fournies. Le numéro d'un groupe n'est pas automatiquement une catégorie vraie. [[40 - Regroupement et apprentissage par renforcement]]
- **Régression** : tâche qui prédit une quantité numérique, comme une durée de trajet ou un prix. [[18 - Première régression linéaire]]
- **`fit` et `predict`** : `fit` ajuste un objet sur les données reçues ; `predict` utilise l'objet ajusté pour produire des prédictions. On ne donne pas les cibles du test à `fit`. [[18 - Première régression linéaire]]

## Évaluer et préparer

- **Accuracy ou exactitude** : proportion de prédictions correctes parmi toutes les observations évaluées. Si 7 prédictions sur 10 sont correctes, elle vaut 0,7. [[21 - Mesurer les erreurs]]
- **Baseline ou règle de référence** : méthode simple servant de point de comparaison. Prédire toujours la moyenne des cibles d'entraînement est une baseline de régression possible. [[23 - Comparer à une règle naïve]]
- **Entraînement, validation et test** : l'entraînement ajuste les paramètres ; la validation aide à choisir ; le test final évalue la procédure une fois les choix terminés. [[20 - Apprentissage validation et test]]
- **Faux négatif / faux positif** : un faux négatif est un positif réel prédit négatif ; un faux positif est un négatif réel prédit positif. Leur coût dépend de la situation. [[21 - Mesurer les erreurs]]
- **Fuite de données** : utilisation d'une information qui ne devrait pas être disponible dans le protocole d'évaluation ou au moment de la prédiction. Calculer une moyenne en incluant le test avant de préparer l'entraînement est un exemple. [[25 - Valeurs manquantes et fuite de données]]
- **Imputation** : remplacement de valeurs manquantes selon une règle, par exemple la médiane calculée sur l'entraînement. Ce choix doit être justifié. [[25 - Valeurs manquantes et fuite de données]]
- **MAE et MSE** : la MAE est la moyenne des écarts absolus, dans l'unité de la cible ; la MSE est la moyenne de leurs carrés, dans l'unité au carré. [[21 - Mesurer les erreurs]]
- **Matrice de confusion** : tableau comptant les catégories réelles et prédites. Avec scikit-learn, les classes réelles sont en lignes et les prédictions en colonnes. [[21 - Mesurer les erreurs]]
- **Mise à l'échelle** : transformation numérique rendant des caractéristiques comparables selon une règle. Les paramètres de la transformation doivent être appris sur l'entraînement. [[26 - Pipelines et transformations]]
- **Pipeline** : objet qui enchaîne les transformations et le modèle. Il permet d'appliquer aux nouvelles données les transformations apprises à l'entraînement. [[26 - Pipelines et transformations]]
- **Précision (*precision*)** : parmi les prédictions positives, part de vrais positifs. Elle n'est pas définie par sa formule ordinaire s'il n'y a aucun positif prédit. [[21 - Mesurer les erreurs]]
- **Rappel (*recall*)** : parmi les positifs réels, part de ceux retrouvés par le modèle. Si 3 positifs réels sur 4 sont reconnus, le rappel vaut 0,75. [[21 - Mesurer les erreurs]]
- **Seuil de décision** : frontière transformant un score en classe. Avec la règle `score >= 0,5`, un score de 0,6 est déclaré positif. [[30 - Classes rares et seuils]]
- **Sous-apprentissage / surapprentissage** : pistes de diagnostic lorsqu'un modèle semble respectivement trop limité pour les données ou trop adapté à l'entraînement. Les scores seuls ne prouvent pas toujours la cause. [[22 - Surapprentissage et sous-apprentissage]]
- **Validation croisée et pli** : répétition d'une évaluation sur plusieurs séparations ; un pli est une partie servant à tour de rôle à la validation. Cinq plis produisent cinq scores. [[27 - Validation croisée]]

## Réseaux de neurones et domaines

- **Agent, action et récompense** : en apprentissage par renforcement, un agent choisit une action dans un environnement et reçoit notamment une récompense. Par exemple, une action peut déplacer un personnage dans un jeu. [[40 - Regroupement et apprentissage par renforcement]]
- **Époque (*epoch*)** : passage sur l'ensemble d'entraînement ; plusieurs lots et mises à jour peuvent composer une époque. [[34 - Diagnostiquer entraînement]]
- **Lot (*batch*)** : groupe d'exemples utilisé ensemble pour un calcul, souvent suivi d'une mise à jour. [[34 - Diagnostiquer entraînement]]
- **Modèle génératif** : modèle destiné à produire de nouvelles données selon une méthode apprise. Il peut générer du texte, mais cela ne garantit ni exactitude ni compréhension humaine. [[41 - Modèles génératifs]]
- **Préentraînement et inférence** : le préentraînement ajuste d'abord un modèle sur des données ; l'inférence consiste ensuite à utiliser un modèle ajusté pour produire une sortie. [[36 - Texte et langage]]
- **Pixel et canal** : un pixel décrit un emplacement d'image ; un canal contient une composante, par exemple un niveau de gris ou une couleur. Une image grise 8 × 8 contient 64 valeurs. [[35 - Vision par ordinateur]]
- **Série temporelle et horizon** : observations ordonnées dans le temps et distance entre le moment de prévision et la cible. Prévoir demain à partir d'aujourd'hui a un horizon d'un jour. [[37 - Séries temporelles]]
- **Taux d'apprentissage** : réglage contrôlant l'ampleur d'une mise à jour des paramètres. Un taux trop élevé peut rendre l'entraînement instable. [[33 - Gradients et boucle apprentissage]]
- **Tenseur** : structure numérique PyTorch organisée selon zéro, une ou plusieurs dimensions. Deux exemples de deux caractéristiques peuvent avoir la forme `(2, 2)`. [[32 - Tenseurs et modèles PyTorch]]
- **Vocabulaire et sac de mots** : le vocabulaire est l'ensemble des termes retenus ; un sac de mots représente un texte par des comptes ou poids de termes, sans conserver directement leur ordre. [[36 - Texte et langage]]

Reviens au [[00 - Parcours Python et ML|sommaire]] pour choisir ton prochain chapitre.
