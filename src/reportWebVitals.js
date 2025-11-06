/*
  reportWebVitals.js
  Petite fonction utilitaire (stub) pour collecter des métriques de performance.

  Dans une application CRA complète, vous pourriez importer `web-vitals` et
  appeler `onPerfEntry` avec les métriques (FID, LCP, CLS, ...).
  Ici nous fournissons une implémentation minimale pour éviter des erreurs
  si le fichier est importé sans configuration supplémentaire.
*/

const reportWebVitals = (onPerfEntry) => {
  // Vérifie si l'appelant a fourni une fonction de rappel.
  if (onPerfEntry && typeof onPerfEntry === 'function') {
    // Exemple: import('web-vitals').then(({getCLS, getFID, getLCP}) => { ... })
    // Nous n'envoyons rien dans ce projet didactique afin de garder la simplicité.
  }
};

export default reportWebVitals;
