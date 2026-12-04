---
title: "Corrigés TDs Informatique 1A Agro"
type: "Course"
collection: teaching
author_profile: false
permalink: /teaching/1A_Info_Agro_2026
venue: "Informatique : programmation et bases de données (2026-2027)"
date: 2026-09-30
location: "Campus Agro Paris-Saclay"
---

Je mettrai ici, au fur et à mesure, les corrections des TD, comme alternative aux corrections d'E-campus et en suivant les consignes que je vous donne en cours.

Pensez à consulter régulièrement cette page !


## TD 1 à 4
### 9.1. Exercise Tranches d’âge

<details markdown="1">
<summary>Voir la correction</summary>

```python
# 1. Imports section
import random


# 2. Functions section
def age_evaluator_simplified(age):
    """
    This function prints a message depending on the age range
    """
    if 0 < age <= 10:
        return "Vous êtes un enfant"

    elif 17 >= age > 10:
        return "Vous êtes un adolescent"

    elif 64 >= age > 17:
        return "Vous êtes un adulte"

    elif 100 >= age > 64:
        return "Vous êtes un aı̂né"

    else:
        return "Vous avez un problème avec votre génerateur d'age"


# 3. Main routine section
if __name__ == "__main__":
    gerenated_age_1 = random.randint(1, 100)
    gerenated_age_2 = random.randint(1, 100)

    # This time, I save the age groups in variables because we'll use them multiple times.
    age_group_1 = age_evaluator_simplified(gerenated_age_1)
    age_group_2 = age_evaluator_simplified(gerenated_age_2)

    print(f"Vous avez {gerenated_age_1} ans, {age_group_1}")
    print(f"Vous avez {gerenated_age_2} ans, {age_group_2}")
    print(
        "c'est la meme tranche d'âge"
        if age_group_1 == age_group_2
        else "ce ne sont pas les mêmes tranches d'âge"
    )
```

</details>

### 9.2. Exercise Devine un nombre

<details markdown="1">
<summary>Voir la correction</summary>

```python
# 1. Imports section
import random

# 2. Functions section
# No functions in this excersise

# 3. Main routine section
if __name__ == "__main__":
    number = random.randint(1, 100)
    print("I have a number in mind. Would you be able to guess it !")
    continue_game = True
    counter = 0

    while continue_game and counter < 7:
        user_entry = input("Tap your guess \n")
        guess = int(user_entry)
        if guess == number:
            print(
                f"Congrats, you guessed the number, it was {number}\n you did it in {counter} tries"
            )
            continue_game = False
        else:
            if guess > number:
                print("Nice try, but that's not the number,")
                print(f"The number I'm thinking on is less than {guess}")
            else:
                print("Nice try, but that's not the number,")
                print(f"The number I'm thinking on is more than {guess}")
            counter += 1
            if counter == 7:
                print("Sorry, your tries are over :c")
```

</details>

### 9.3. Exercise Les stars

<details markdown="1">
<summary>Voir la correction</summary>

```python
# 1. Imports section
# It's empty as we don't need any external package on this script


# 2. Functions section
def make_triangle(n: int):
    """
    This function print a triangle of stars by simply printing
    a line of n stars and making n = n-1 for the next iteration.
    """
    for _ in range(n):
        line = n * "*"
        n -= 1
        print(line)


# 3. Main routine section
if __name__ == "__main__":
    base = int(input("Donnez la taille de la base de votre triangle d'étoiles : "))
    make_triangle(base)
```

</details>


### 9.4. Exercise Tri par insertion

<details markdown="1">
<summary>Voir la correction</summary>

```python
# 1. Imports section
# It's empty for now, as we don't need any external package on this script


# 2. Functions section
def insere(liste, elem):
    """
    Fonction qui inset un élement à sa bonne place dans une liste.
    """
    # First of all, we search the position for insering the element.
    i = 0
    while i < len(liste) and liste[i] < elem :
        i +=1
    # We insert elem in i position if it is not the last of the list
    if i < len(liste) :
        liste.insert(i,elem)
    # We insert elem at the end if it is the bigger element into the list
    else:
        liste.append(elem)

    return liste


def tri_par_insertion(liste):
    """
    Fonction qui trie une liste par insertion
    """
    liste_triee = []
    for el in liste :
        liste_triee = insere(liste_triee, el)
    return liste_triee

# 3. Main routine section
if __name__ == "__main__":
    print(insere([1,2,4,5,6,9,10], 11))
    print(tri_par_insertion([10,9,8,7,3,12,13,5,4,1,11,14,2]))
```

</details>


### 9.5. Exercise Listes enterlacées

<details markdown="1">
<summary>Voir la correction</summary>

```python
# 1. Imports section
# It's empty for now, as we don't need any external package on this script

# 2. Functions section
def entrelacer_insertion(liste_1, liste_2):
    """
    Fonction qui inset un élement à sa bonne place dans une liste.
    """
    if len(liste_1) == len(liste_2):
        # First of all, we search the position for insering the element.
        liste_entrelacee = []
        for i,j in zip(liste_1, liste_2):
            liste_entrelacee.extend([i,j])
        return liste_entrelacee

    return "List are not of the same length, provide to list of the same length."


# 3. Main routine section
if __name__ == "__main__":
    print(entrelacer_insertion([1,2,3],["A","B","C"]))
```

</details>

### 10.3. Exercise fichiers

<details markdown="1">
<summary>Voir la correction</summary>

```python
# 1. Imports section
# It's empty as we don't need any external package on this script


# 2. Functions section

def compte_nb_lignes(nom_fichier):
    """
    Read a file and print the number of lines it has
    """
    mon_fichier = open(nom_fichier, "r", encoding="utf-8")
    liste_lignes = mon_fichier.readlines()
    mon_fichier.close()
    print(len(liste_lignes))

def affiche_no_ligne(nom_fichier):
    """
    Read a file and print each line alongside its line number
    """
    mon_fichier = open(nom_fichier, "r", encoding="utf-8")
    liste_lignes = mon_fichier.readlines()
    mon_fichier.close()
    for i, ligne in enumerate(liste_lignes):
        print(f"{i} : {ligne[:-1]}")

def decoupe_split(nom_fichier):
    """
    Read a file and print a list for each line, where each list element is a word
    """
    mon_fichier = open(nom_fichier, "r", encoding="utf-8")
    liste_lignes = mon_fichier.readlines()
    mon_fichier.close()
    for ligne in liste_lignes:
        print(ligne.split())

def decoupe_algo(nom_fichier):
    """
    As `decoupe_algo` but without using the `.split()` method
    """
    mon_fichier = open(nom_fichier, "r", encoding="utf-8")
    liste_lignes = mon_fichier.readlines()
    mon_fichier.close()
    for ligne in liste_lignes:
        L=[]
        mot=""
        for caratere in ligne:
            if caratere != " ":
                mot += caratere
            else:
                L.append(mot)
                mot=""
        L.append(mot[:-1])
        print(L)

# 3. Main routine section
if __name__ == "__main__":
    compte_nb_lignes("fable.txt")
    affiche_no_ligne("fable.txt")
    decoupe_split("fable_copie.txt")
    decoupe_algo("fable.txt")
```

</details>

### 10.4. Exercice Données sur le maı̈s - DIY

<details markdown="1">
<summary>Voir la correction</summary>

```python
# 1. Imports section
# It's empty as we don't need any external package on this script


# 2. Functions section
def lire_csv2list(nom_fichier):
    """
    lit un fichier CSV et returne:
        1. une liste contenant l'entête (un element de la liste = un nom d'une colonne)
        2. une liste des listes contenant les données : un élement de la prémiere liste est une ligne
                                                        un élement de la déuxieme est un valeur 
    """
    fichier = open(nom_fichier,"r", encoding="utf-8") # ouverture du fichier
    entete = fichier.readline()     # lecture de la première ligne
    entete = entete.replace('\n', '') # suppression du saut de ligne
    entete = entete.split('\t')     # decoupe de la chaîne

    data = fichier.readlines()      # lecture du reste du fichier
    liste_data = []                 
    for ligne in data:
        ligne = ligne.replace('\n', '') # suppression du saut de ligne
        ligne = ligne.split('\t')       # decoupe de la chaîne
        liste_data.append(ligne)

    fichier.close()
    return entete, liste_data

def afficher_contenu_csv(nom_fichier):
    """
    Utilise la fonction `lire_csv2list` pour afficher les données en suivant le format:
        ligne <nombre de la ligne>:
            <nom_colonne> = <valeur_colonne>
            .
            .
            . 
    """
    entete, data = lire_csv2list(nom_fichier)
    for i, ligne in enumerate(data):
        print(f"ligne {i}:")
        for j, value in enumerate(ligne):
            print(f"\t{entete[j]} : {value}")

def extraire_colonne(nom_fichier, colonne):
    """
    Utilise la fonction `lire_csv2list`
    et retourner une chaine avec le nom d'une colonne et son contenu.
    """
    entete, data = lire_csv2list(nom_fichier)
    liste_col = [ligne[colonne] for ligne in data]
    nom_col = entete[colonne]
    return nom_col, liste_col


# 3. Main routine section
if __name__ == "__main__":
    # entete, data = lire_csv2list("donnees_mais.txt")
    # print(entete)
    # print(data)

    afficher_contenu_csv("donnees_mais.txt")

    nom_colonne, valeurs = extraire_colonne("donnees_mais.txt",2)
    print(nom_colonne)
    print(valeurs)
```

</details>

## TD 5(1) et 6(2) (Bases des données)

### Excercice 1b : requêtes simples sur la base de données `client_commande`

<details markdown="1">
<summary>Voir la correction</summary>

```sql
-- Q.1.5
SELECT DISTINCT LOCALITE 
FROM client
ORDER BY LOCALITE

-- Q.1.6
SELECT NCOM, DATECOM
FROM commande
WHERE DATECOM > "2008-12-21" AND DATECOM < "2009-01-01"

-- Q.1.7
SELECT LIBELLE, QSTOCK
FROM produit
WHERE LIBELLE LIKE "%SAPIN%"

-- Q.1.8
SELECT LIBELLE, PRIX, QSTOCK
FROM produit
WHERE PRIX < 200 AND QSTOCK > 150

-- Q.1.9
SELECT NCLI, NOM, LOCALITE
FROM client
WHERE CAT = "B1" AND LOCALITE <> "Paris"
```

</details>

### Excercice 2a : requêtes simples sur la base de données `client_commande`

<details markdown="1">
<summary>Voir la correction</summary>

```sql
-- La requête 2.3 est fausse, dans son état
-- il n'existe pas de liason entre les tables commande et detail,
-- le moteur SQL affiche donc le detail pour tous les produits
-- et pas seulement pour les associés à la commande "30188"

SELECT NOM, commande.NCOM, detail.NCOM, LIBELLE, PRIX, QCOM
FROM client, commande, detail, produit
WHERE client.NCLI = commande.NCLI
AND detail.NPRO = produit.NPRO
AND commande.NCOM = "30188"

-- La correction est simple, il suffit de lier ces deux tableaux:

SELECT NOM, commande.NCOM, detail.NCOM, LIBELLE, PRIX, QCOM
FROM client, commande, detail, produit
WHERE client.NCLI = commande.NCLI
AND commande.NCOM = detail.NCOM
AND detail.NPRO = produit.NPRO
AND commande.NCOM = "30188"
```

</details>

### Exercice 2b : requêtes sur la BD `client_commande`

<details markdown="1">
<summary>Voir la correction</summary>

```sql
-- Q.2.4.
SELECT produit.LIBELLE, produit.PRIX, detail.QCOM
FROM commande, detail, produit
WHERE commande.NCLI = "B512"
AND commande.NCOM = detail.NCOM
AND detail.NPRO = produit.NPRO

-- Q.2.5.
SELECT commande.NCOM, produit.LIBELLE, produit.PRIX, detail.QCOM
FROM commande, detail, produit, client
WHERE client.NOM = "FERARD"
AND client.NCLI = commande.NCLI
AND commande.NCOM = detail.NCOM
AND detail.NPRO = produit.NPRO
ORDER BY commande.NCOM ASC, produit.LIBELLE ASC

-- Q.2.6.
SELECT client.NOM
FROM client, commande
WHERE client.NCLI = commande.NCLI
AND commande.DATECOM > "2008-12-31"

-- Q.2.7.
SELECT produit.LIBELLE, commande.DATECOM
FROM commande, detail, produit
WHERE commande.NCOM = detail.NCOM
AND detail.NPRO = produit.NPRO
AND commande.DATECOM > "2008-12-21" AND commande.DATECOM < "2009-01-01"

-- Q.2.8.
SELECT client.LOCALITE
FROM commande, detail, produit, client
WHERE produit.NPRO = "CS464"
AND client.NCLI = commande.NCLI
AND commande.NCOM = detail.NCOM
AND detail.NPRO = produit.NPRO

-- Q.2.9.
SELECT DISTINCT produit.LIBELLE
FROM produit, detail
WHERE produit.NPRO = detail.NPRO
AND produit.LIBELLE LIKE "%SAPIN%"
```

</details>

### Exercice 3b : fonctions agrégatives sur la BD `client_commande`

<details markdown="1">
<summary>Voir la correction</summary>

```sql
-- Q.3.4. 
SELECT SUM(produit.PRIX * detail.QCOM)
FROM produit, detail
WHERE produit.NPRO = detail.NPRO
AND produit.LIBELLE LIKE "%SAPIN%"

-- Q.3.5.
SELECT COUNT(produit.NPRO)
FROM produit, detail
WHERE produit.NPRO = detail.NPRO
AND produit.LIBELLE LIKE "%SAPIN%"

--Q.3.6.
SELECT SUM(detail.QCOM)
FROM produit, detail
WHERE produit.NPRO = detail.NPRO
AND produit.LIBELLE LIKE "%SAPIN%"

--Q.3.7.
SELECT produit.LIBELLE, produit.QSTOCK as StockSansCompterCommandes
FROM produit
-- Une variante qui affiche le stock et les quantités commandés 
SELECT produit.LIBELLE, produit.QSTOCK AS StockSansCompterCommandes, COALESCE(SUM(detail.QCOM), 0) AS QteCommande
FROM produit
LEFT JOIN detail ON (produit.NPRO = detail.NPRO)
GROUP BY produit.NPRO, produit.QSTOCK
-- Une autre variente en affichant le stock "réel"
SELECT produit.LIBELLE, produit.QSTOCK - COALESCE(SUM(detail.QCOM), 0) AS StockNet
FROM produit
LEFT JOIN detail ON (produit.NPRO = detail.NPRO)
GROUP BY produit.NPRO, produit.QSTOCK

--Q.3.8.
SELECT COUNT(DISTINCT commande.NCOM)
FROM commande, detail, produit
WHERE detail.NCOM = commande.NCOM
AND detail.NPRO = produit.NPRO
AND produit.LIBELLE LIKE "%ACIER%"
```

</details>

### Exercice 4 : Sous-requêtes sur la BD `client_commande`

<details markdown="1">
<summary>Voir la correction</summary>

```sql
--Q.4.1
SELECT detail.NPRO
FROM detail, commande
WHERE detail.NCOM = commande.NCOM
AND commande.DATECOM = "2008-12-23"
AND detail.NPRO NOT IN 
	(
	SELECT NPRO
	FROM detail, commande
	WHERE detail.NCOM = commande.NCOM
	AND commande.DATECOM = "2009-01-02"
	)
	
--Q.4.2.
SELECT detail.NPRO
FROM detail, commande
WHERE detail.NCOM = commande.NCOM
AND commande.DATECOM = "2009-01-02"
AND detail.NPRO NOT IN
	(
	SELECT NPRO
	FROM detail, commande
	WHERE detail.NCOM = commande.NCOM
	AND commande.DATECOM = "2008-12-2008"
	)

--Q.4.3.
SELECT LIBELLE
FROM produit
WHERE produit.QSTOCK =
	(
	SELECT MIN(QSTOCK)
	FROM produit
	)
```

</details>

### Exercice 5 : Requêtes sur la BD `client_commande`

<details markdown="1">
<summary>Voir la correction</summary>

```sql
-- Q.5.1.
--1
SELECT CAT, SUM(COMPTE), AVG(COMPTE), COUNT(*)
FROM client
GROUP BY CAT

--2
SELECT LOCALITE, SUM(COMPTE), AVG(COMPTE), COUNT(*)
FROM client
GROUP BY LOCALITE

--3
SELECT LOCALITE, CAT, SUM(COMPTE), AVG(COMPTE), COUNT(*)
FROM client
GROUP BY LOCALITE, CAT

--Q.5.2.
SELECT LIBELLE, LOCALITE, SUM(QCOM)
FROM produit, detail, commande, client
WHERE  produit.NPRO = detail.NPRO
AND detail.NCOM = commande.NCOM
AND commande.NCLI = client.NCLI
GROUP BY LIBELLE, LOCALITE
HAVING QCOM > 100
```

</details>


## Pour les éleves avancés

Vous maîtrisez la programmation en Python. Vous avez réalisé au moins tous les exercices obligatoires des TDs 1,2,3 et 4. Je vous propose de programmer un petit « grep ».

<details markdown="1">
<summary>Voir l'exercise</summary>

# Build a Tiny `grep`

In this exercise, you will build a small text-search utility. 

The goal is not to reproduce the full Unix `grep` command ([https://man7.org/linux/man-pages/man1/grep.1.html](https://man7.org/linux/man-pages/man1/grep.1.html)), but to implement a few interesting features yourself.

Develop your tool in the same directory where you should place [the test file available here](http://julagu.github.io/files/test_tiny_grep.py). 

---

The actual task consist on implementing the following function :

```python
find_matches(filename, pattern)
```

It should search a text file and return every line matching a pattern.

For each match, return:

```python
(line_number, line)
```

For example, given the file:

```text
INFO: Starting server
INFO: Loading configuration
ERROR: connection timeout
INFO: Retrying...
ERROR: request timeout!
INFO: Server stopped
```

this call:

```python
find_matches("log.txt", "ERROR:*timeout?")
```

should find:

```python
[
    (3, "ERROR: connection timeout"),
    (5, "ERROR: request timeout!")
]
```

Your solution should **not repeatedly scan the pattern or text from the beginning unnecessarily**.

**Think about the algorithm before writing lots of code.**

---

## Pattern Syntax

You **must not use regular expressions**.

Instead, take the following special characters into account during implementation:

| Pattern | Meaning                         |
| ------- | ------------------------------- |
| `*`     | Matches zero or more characters |
| `?`     | Matches exactly one character   |

All other characters match themselves.

### Examples

```python
matches("hello", "hello")
# True

matches("hello", "h?llo")
# True

matches("hello", "h*")
# True

matches("hello", "*ell*")
# True

matches("hello world", "h*world")
# True

matches("hello", "h?ll")
# False

matches("hello", "bye*")
# False
```

---

## Requirements

Your implementation must:

1. Process the file line by line. Do **not** load the entire file into memory.

2. Implement the pattern matching yourself (`re`, `fnmatch` and `glob` or any other external library that performs the matching are not allowed).

3. Line numbers start at **1**.

---

## Test Cases

Your implementation should handle at least these cases:

```python
assert matches("hello", "hello")
assert matches("hello", "h?llo")
assert matches("hello", "h*")
assert matches("hello", "*")
assert matches("hello", "*ell*")
assert matches("hello world", "h*world")

assert not matches("hello", "h?ll")
assert not matches("hello", "bye*")
assert not matches("hello", "hello?")
assert not matches("", "?")
```

Also test:

```python
matches("", "")
matches("", "*")
matches("abc", "***")
matches("abc", "a*c")
matches("abc", "a**c")
```

---

## ⭐ Bonus — Add Case-Insensitive Matching

Add an optional parameter:

```python
find_matches(filename, pattern, ignore_case=False)
```

For example:

```python
find_matches("log.txt", "error:*", ignore_case=True)
```

should match:

```text
ERROR: connection timeout
Error: disk full
error: invalid request
```

</details>
