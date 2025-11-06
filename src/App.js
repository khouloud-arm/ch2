// App.js
// Composant racine de l'application React.
// Utilise react-bootstrap pour la mise en page et assemble les composants produit.

import './App.css';
import { Container, Row, Col, Card, Button, Navbar, Nav } from 'react-bootstrap';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import product from './product';

// Fournissez votre prénom ici pour personnaliser la salutation.
// Si la variable est vide ou ne contient que des espaces, l'application affichera "there !".
const firstName = 'Khouloud';

export default function App() {
  // Détermine si l'on doit afficher l'image liée à la salutation.
  const showPersonalImage = Boolean(firstName && firstName.trim());

  return (
    <div className="App app-bg">
      {/* Navigation principale en haut de page. Sticky pour rester visible lors du scroll. */}
      <Navbar expand="lg" className="site-navbar" sticky="top">
        <Container>
          {/* Nom de la marque dans la navbar */}
          <Navbar.Brand className="brand">Éclat Beauty</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            {/* Liens de navigation (peuvent être reliés à des ancres ou à React Router) */}
            <Nav className="ms-auto">
              <Nav.Link href="#" className="nav-link">Accueil</Nav.Link>
              <Nav.Link href="#" className="nav-link">Produits</Nav.Link>
              <Nav.Link href="#" className="nav-link">À propos</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Contenu principal centré */}
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col xs={12} md={8} lg={6}>
            {/* Carte produit : image + informations */}
            <Card className="shadow-lg product-card">
              {/* Utilise l'image définie dans src/product.js */}
              <Card.Img
                variant="top"
                src={product.image}
                alt={product.name}
                className="card-top-image"
              />
              <Card.Body>
                {/* Composants atomiques affichant les détails du produit */}
                <Name />
                <Price />
                <Description />

                {/* Actions rapide / CTA */}
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <Button variant="primary">Buy now</Button>
                  <small className="text-muted">Limited stock</small>
                </div>
              </Card.Body>
            </Card>

            {/* Salutation personnalisée sous la carte. */}
            <div className="greeting mt-4 text-center">
              <h3>
                {/* Affiche "Hello, <prénom>" ou "Hello, there !" selon la présence du prénom */}
                Hello{showPersonalImage ? `, ${firstName}` : ', there !'}
              </h3>

              {/* Affiche une image si le prénom est fourni (décorative) */}
              {showPersonalImage && (
                <img
                  src={product.image}
                  alt="profile-like"
                  className="greeting-image mt-3"
                />
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
