// Point d'entrée de l'application React.
// Ici on importe la feuille de styles Bootstrap globalement pour pouvoir utiliser
// les composants de react-bootstrap sans ajouter d'import CSS dans chaque fichier.
import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'; // styles globaux spécifiques au projet
import App from './App';
import reportWebVitals from './reportWebVitals';

// Création du root React (API moderne depuis react-dom v18+)
const root = ReactDOM.createRoot(document.getElementById('root'));

// React.StrictMode active des vérifications et avertissements en mode développement.
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// reportWebVitals est une petite helper qui peut envoyer des métriques de perf
// vers un service d'analytics si vous fournissez une fonction de rappel.
// Par défaut elle est appelée sans paramètre (noop) pour éviter des erreurs.
reportWebVitals();
