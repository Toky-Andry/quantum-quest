# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.





# ⚛️ QuantumQuest - Simulateur de Circuits Quantiques Interactif

Un simulateur de circuits quantiques éducatif et interactif pour débutants, construit avec React et la bibliothèque `quantum-circuit`.

![QuantumQuest](https://img.shields.io/badge/React-18.2-blue)
![Quantum](https://img.shields.io/badge/Quantum-Circuit-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Fonctionnalités

- ✨ **Interface Drag-and-Drop** : Placez facilement des portes quantiques sur vos qubits
- 🎮 **Simulation en Temps Réel** : Exécutez votre circuit et visualisez les résultats instantanément
- 📊 **Visualisation des Probabilités** : Graphiques interactifs avec Recharts
- 📚 **Mode Tutoriel** : 3 exemples guidés pour apprendre les concepts de base
- 💾 **Sauvegarde Locale** : Vos circuits sont sauvegardés automatiquement dans le navigateur
- 📤 **Export JSON** : Exportez vos circuits pour les partager ou les réutiliser
- 🎨 **Interface Moderne** : Thème sombre élégant et responsive

## 🚀 Installation Rapide

### Prérequis
- Node.js 16+ installé sur Windows
- Un terminal (PowerShell, CMD, ou Git Bash)

### Étape 1: Créer le projet

```bash
# Créer le projet avec Vite
npm create vite@latest quantum-quest -- --template react
cd quantum-quest
```

### Étape 2: Installer les dépendances

```bash
# Installer toutes les dépendances
npm install
npm install quantum-circuit react-dnd react-dnd-html5-backend recharts lucide-react
```

### Étape 3: Copier les fichiers

Copiez tous les fichiers fournis dans la structure suivante :

```
quantum-quest/
├── src/
│   ├── components/
│   │   ├── CircuitBuilder.jsx
│   │   ├── CircuitBuilder.css
│   │   ├── GateToolbox.jsx
│   │   ├── GateToolbox.css
│   │   ├── QubitRow.jsx
│   │   ├── QubitRow.css
│   │   ├── ProbabilityVisualization.jsx
│   │   ├── ProbabilityVisualization.css
│   │   ├── TutorialPanel.jsx
│   │   └── TutorialPanel.css
│   ├── utils/
│   │   ├── quantumSimulator.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

### Étape 4: Lancer le projet

```bash
# Démarrer le serveur de développement
npm run dev
```

Le projet s'ouvrira automatiquement dans votre navigateur à `http://localhost:3000`

## 🎮 Comment Utiliser

### 1. Construire un Circuit
- Sélectionnez le nombre de qubits (1-3) dans le menu déroulant
- Glissez-déposez des portes depuis la boîte à outils vers les lignes de qubits
- Cliquez sur une porte pour la supprimer

### 2. Portes Disponibles
- **H (Hadamard)** : Crée une superposition égale de |0⟩ et |1⟩
- **X (Pauli-X)** : Porte NOT quantique, inverse |0⟩↔|1⟩
- **Y (Pauli-Y)** : Rotation autour de l'axe Y
- **Z (Pauli-Z)** : Changement de phase
- **CNOT** : Porte contrôlée-NOT pour créer de l'intrication

### 3. Simuler le Circuit
- Cliquez sur le bouton **"Run"** pour exécuter la simulation
- Les résultats s'affichent sous forme de graphiques et de tableaux

### 4. Tutoriels
Cliquez sur le bouton **"Tutoriel"** pour accéder à 3 exemples guidés :
1. **Superposition Simple** : Hadamard sur 1 qubit
2. **État de Bell** : Intrication avec H + CNOT
3. **Porte NOT** : Inversion avec Pauli-X

## 📦 Déploiement

### Déployer sur Vercel

```bash
# 1. Installer Vercel CLI
npm install -g vercel

# 2. Build le projet
npm run build

# 3. Déployer
vercel
```

Suivez les instructions à l'écran. Votre projet sera en ligne en quelques secondes !

### Déployer sur Netlify

```bash
# 1. Build le projet
npm run build

# 2. Installer Netlify CLI
npm install -g netlify-cli

# 3. Déployer
netlify deploy --prod
```

Ou utilisez le drag-and-drop sur [netlify.com](https://app.netlify.com/) avec le dossier `dist/`

### Alternative : GitHub Pages

```bash
# 1. Modifier vite.config.js
# Ajouter : base: '/quantum-quest/'

# 2. Installer gh-pages
npm install -D gh-pages

# 3. Ajouter dans package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# 4. Déployer
npm run deploy
```

## 🧪 Exemples de Circuits

### Circuit 1: Superposition
```javascript
// 1 qubit avec Hadamard
[
  [{ type: 'H' }]
]
// Résultat: 50% |0⟩, 50% |1⟩
```

### Circuit 2: État de Bell
```javascript
// 2 qubits avec H + CNOT
[
  [{ type: 'H' }],
  [{ type: 'CNOT', control: 0, target: 1 }]
]
// Résultat: 50% |00⟩, 50% |11⟩
```

## 🔧 Technologies Utilisées

- **React 18.2** : Framework frontend
- **Vite** : Build tool ultra-rapide
- **quantum-circuit** : Bibliothèque de simulation quantique
- **react-dnd** : Drag-and-drop
- **Recharts** : Visualisation de données
- **Lucide React** : Icônes modernes

## 📚 Ressources d'Apprentissage

- [IBM Quantum Learning](https://quantum-computing.ibm.com/)
- [Qiskit Textbook](https://qiskit.org/textbook/)
- [Quantum Inspire](https://www.quantum-inspire.com/)
- [Microsoft Quantum Documentation](https://docs.microsoft.com/quantum/)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation

## 📝 License

MIT License - Voir le fichier LICENSE pour plus de détails

## 👨‍💻 Auteur

Créé avec ❤️ pour rendre l'informatique quantique accessible à tous

---

**Note**: Ce projet est à but éducatif. Pour des simulations quantiques professionnelles, utilisez des frameworks comme Qiskit, Cirq ou Q#.