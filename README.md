# Entraînement d'Anglais — Mini-Projet

Application web légère (HTML / CSS / JS pur) dédiée à la progression en anglais professionnel (A2 → B1/B2).

## Structure du projet

```
entrainement-anglais/
├── README.md
└── docs/
    ├── index.html   # Structure de la page
    ├── style.css    # Mise en page et design responsive
    └── app.js       # Logique (quiz, flashcards, audio, suivi localStorage, export)
```

> **Pourquoi le sous-dossier s'appelle `docs/` ?**
> GitHub Pages reconnaît nativement le dossier `/docs` comme source de publication. Cela permet de garder le projet bien rangé tout en publiant le site en un clic.

## Travailler en local dans VS Code

1. Ouvre le dossier `entrainement-anglais` dans **VS Code** (`Fichier → Ouvrir le dossier`).
2. Installe l'extension **Live Server** (optionnel mais très pratique).
3. Fais un clic droit sur `docs/index.html` → **Open with Live Server** pour voir tes modifications en direct.

## Publier et mettre à jour sur GitHub Pages

1. Pousse le dossier complet sur ton dépôt GitHub (branche `main`).
2. Va dans **Settings → Pages**.
3. Dans **Branch**, sélectionne `main` et le dossier **`/docs`**, puis clique sur **Save**.
4. À chaque future modification dans VS Code, il suffira de `commit` + `push` : le lien ne changera jamais et la progression enregistrée dans le navigateur sera conservée.
