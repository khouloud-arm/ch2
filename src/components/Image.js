// Composant Image: affiche l'image du produit.
// Utilise la classe `img-fluid` de Bootstrap pour un comportement responsive.
import product from '../product';

export default function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="product-image img-fluid"
    />
  );
}
