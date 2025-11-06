/*
  src/product.js
  Objet décrivant un produit cosmétique utilisé par les composants.

  Champs:
  - name: le nom du produit (string)
  - price: prix affiché (string, format libre)
  - description: description marketing du produit (string)
  - image: URL ou chemin vers l'image du produit (string)

  Remarque: si vous préférez une image locale, placez-la dans /public
  et remplacez la valeur de `image` par '/votre-fichier.jpg'.
*/

const product = {
  // Nom du produit affiché dans la carte
  name: 'Crème Éclat Radiant',

  // Prix (format simple string). On peut le convertir en nombre pour des calculs si besoin.
  price: '34.99',

  // Description en français adaptée au thème cosmétique
  description:
    "Soin hydratant visage enrichi en vitamines C et E pour un hâle lumineux et une peau visiblement repulpée. Texture légère, non grasse, convient à tous types de peau.",

  // Image publique (ici une image commerciale de démonstration).
  // Pour un prototype, une URL externe fonctionne; pour la production, préférez une image dans /public.
  image:
    'https://adelly.co/cdn/shop/products/LE1207839623_1242683305_2.jpg?v=1651218191&width=1445'
};

// Export par défaut pour faciliter l'importation: `import product from './product'`
export default product;
