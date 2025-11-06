// Composant Name: affiche le nom du produit.
// Ce composant importe l'objet `product` et retourne une balise H4 styled.
import product from '../product';

export default function Name() {
  // Retourne simplement le nom. On n'utilise pas de props ici pour rester simple.
  return (
    // Utiliser une classe CSS dédiée permet de styler le nom dans `App.css`.
    <h4 className="product-name">{product.name}</h4>
  );
}
