# 🏋️ HealthSphere Mobile

### 📱 Fondations, UI & Navigation (React Native v1)

> 🚀 MVP mobile développé avec **React Native & Expo**
> 🎯 Application Health & Fitness – Gestion des séances sportives

---

## 📖 Description

HealthSphere Mobile est une application mobile développée avec **Expo (Managed Workflow)** permettant aux utilisateurs de :

* 🏃 Enregistrer leurs séances sportives
* 📋 Consulter leur historique
* 📊 Suivre leur progression
* 🗑 Supprimer une séance

Ce projet constitue la **V1 (MVP)** d’un produit évolutif.

---

## 🎯 Objectifs du projet

| Objectif               | Description                               |
| ---------------------- | ----------------------------------------- |
| 📦 Architecture propre | Organisation modulaire et professionnelle |
| 🧭 Navigation          | Implémentation de Stack Navigator         |
| 💾 Persistance         | Sauvegarde des données avec AsyncStorage  |
| 📱 UI Mobile-first     | Interface claire avec composants natifs   |
| 🔁 Réutilisabilité     | Séparation components / screens           |

---

## 🏗 Architecture du projet

```bash
src/
 ├── screens/
 ├── components/
 ├── context/
 ├── storage/
 └── navigation/
```

### 📂 Structure détaillée

| Dossier    | Rôle                               |
| ---------- | ---------------------------------- |
| screens    | Écrans principaux de l’application |
| components | Composants réutilisables           |
| context    | Gestion globale de l’état          |
| storage    | Logique AsyncStorage               |
| navigation | Configuration React Navigation     |

---

## 🧭 Navigation

Navigation implémentée avec **React Navigation (Stack)**.

### 📱 Écrans

| Écran                   | Description                  |
| ----------------------- | ---------------------------- |
| 🏠 HomeScreen           | Liste des séances (FlatList) |
| ➕ AddWorkoutScreen      | Formulaire d’ajout           |
| 📄 WorkoutDetailsScreen | Détails d’une séance         |

✔ Passage de paramètres
✔ Gestion du retour arrière
✔ Navigation structurée

---

## 🏋️ Modèle de données

Une séance contient :

| Champ     | Type   | Description                |
| --------- | ------ | -------------------------- |
| id        | string | Identifiant unique         |
| type      | string | Course, musculation, vélo… |
| duration  | number | Durée en minutes           |
| intensity | string | Faible / Moyenne / Élevée  |
| date      | string | Date ISO                   |
| notes     | string | Notes optionnelles         |

---

## 💾 Gestion de l’état & persistance

### 🔄 State Management

* useState / useReducer
* Context API

### 💽 Stockage

* AsyncStorage
* Chargement au démarrage
* Gestion des erreurs
* Aucune perte de données après redémarrage

---

## 🎨 Interface & UX

✔ Composants React Native standards
✔ StyleSheet
✔ FlatList optimisée
✔ Design mobile-first
✔ Composants réutilisables

---

## 🔧 Contraintes techniques

| Technologie      | Utilisation          |
| ---------------- | -------------------- |
| Expo             | Environnement mobile |
| React Native     | UI mobile            |
| React Navigation | Stack Navigation     |
| AsyncStorage     | Persistance locale   |

---

## 🧩 Organisation Git

### 🌿 Branches

* main
* develop
* feature/*

### 📝 Convention de commits

| Type     | Exemple                      |
| -------- | ---------------------------- |
| feat     | feat: add workout form       |
| fix      | fix: storage bug             |
| refactor | refactor: improve navigation |
| chore    | chore: clean imports         |

---

## 💡 Bonus (optionnel)

* 🌙 Mode sombre
* ✅ Validation avancée du formulaire
* ✨ Animation lors de l’ajout
* 🔍 Filtrage par type d’activité

---

## ⏳ Durée du projet

📅 1 semaine
🗓 23/02/2026 → 27/02/2026
👤 Travail individuel

---

## 🎓 Modalités d’évaluation

### ⏱ Durée : 20–25 minutes

### 🔎 Déroulé :

1️⃣ Présentation de l’architecture
2️⃣ Démonstration fonctionnelle :

* Ajout d’une séance
* Affichage liste + détails
* Persistance après redémarrage
* Suppression

3️⃣ Analyse technique :

* Gestion de l’état
* Qualité du code
* Réutilisabilité
* Gestion des erreurs

4️⃣ Questions & feedback

---

## 🚀 Installation

```bash
git clone https://github.com/your-username/healthsphere-mobile.git
cd healthsphere-mobile
npm install
npx expo start
```

---

## 📌 Auteur

👨‍💻 Mehdi Laraibi
📘 Projet pédagogique – Concepteur Développeur d’Applications

---

