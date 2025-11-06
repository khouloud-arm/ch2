// Composant Description: affiche la description textuelle du produit.
// Le texte provient de `src/product.js` et est rendu tel quel.
import product from '../product';

export default function Description() {
  return (
    <p className="product-description">{product.description}</p>
  );
}
