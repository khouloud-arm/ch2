// Composant Price: affiche le prix du produit.
// On pourrait formater la monnaie ici; pour la simplicité, le prix est stocké en string.
import product from '../product';

export default function Price() {
  // Préfixe le prix avec le symbole euro; changez si nécessaire.
  return (
    <p className="product-price">€{product.price}</p>
  );
}
