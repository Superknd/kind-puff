import { useState, type FormEvent } from 'react';
import './styles.css';

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}

const PRODUCTS: Product[] = [
  {
    id: 'cloud-plus',
    name: 'Cloud Plus',
    category: 'Cloud Plus',
    description: 'Découvrez les différents parfums et coloris visibles sur la photo.',
    image: '/assets/puff-cloud-plus.jpg'
  },
  {
    id: 'uwell-viscore',
    name: 'Uwell Viscore',
    category: 'Uwell',
    description: 'Un modèle Uwell présenté en plusieurs coloris.',
    image: '/assets/puff-uwell-viscore.jpg'
  },
  {
    id: 'maxgo-pro',
    name: 'Maxgo Pro 22',
    category: 'Maxgo',
    description: 'Un modèle Maxgo Pro présenté en plusieurs coloris.',
    image: '/assets/puff-maxgo-pro.jpg'
  },
  {
    id: 'bang-legend',
    name: 'Bang Legend',
    category: 'Bang',
    description: 'Modèle Bang Legend présenté dans son emballage.',
    image: '/assets/puff-bang-legend.jpg'
  },
  {
    id: 'nexa',
    name: 'Nexa',
    category: 'Nexa',
    description: 'Un modèle Nexa présenté en plusieurs coloris.',
    image: '/assets/puff-nexa.jpg'
  }
];

const WHATSAPP_URL = 'https://wa.me/22674937654';

function availabilityLink(product: Product) {
  const message = `Bonjour Kind Puff, je souhaite connaître la disponibilité du modèle ${product.name}.`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

function ProductCatalogue() {
  const [category, setCategory] = useState('Tous');
  const categories = ['Tous', ...new Set(PRODUCTS.map((product) => product.category))];
  const products = category === 'Tous'
    ? PRODUCTS
    : PRODUCTS.filter((product) => product.category === category);

  return (
    <>
      <div className="filters" aria-label="Filtrer par modèle">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={item === category ? 'on' : ''}
            aria-pressed={item === category}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid">
        {products.length > 0 ? products.map((product) => (
          <article className="card" key={product.id}>
            <div className="image-wrap">
              <img src={product.image} alt={`Photo du modèle ${product.name}`} loading="lazy" />
            </div>
            <div className="body">
              <span className="category">{product.category}</span>
              <h3>{product.name}</h3>
              <p className="desc">{product.description}</p>
              <div className="row">
                <a className="wa" href={availabilityLink(product)} target="_blank" rel="noopener noreferrer">
                  Demander la disponibilité <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        )) : (
          <p className="state">Aucun modèle dans cette catégorie.</p>
        )}
      </div>

      <section className="request-section" id="demande" aria-labelledby="request-title">
        <div className="request-copy">
          <span className="eyebrow">Une autre envie ?</span>
          <h2 id="request-title">Demande un autre modèle</h2>
          <p>
            Indique le modèle que tu recherches. Ta demande sera préparée dans WhatsApp
            pour que tu puisses la vérifier avant de l’envoyer.
          </p>
        </div>
        <form
          className="request-form"
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            const name = String(formData.get('name') ?? '').trim();
            const contact = String(formData.get('contact') ?? '').trim();
            const model = String(formData.get('model') ?? '').trim();
            const details = String(formData.get('details') ?? '').trim();
            const message = [
              'Bonjour Kind Puff, je souhaite demander un autre modèle de puff.',
              `Nom : ${name}`,
              `Numéro WhatsApp : ${contact}`,
              `Modèle recherché : ${model}`,
              details ? `Précisions : ${details}` : ''
            ].filter(Boolean).join('\n');

            window.location.href = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
          }}
        >
          <label htmlFor="request-name">Ton nom</label>
          <input id="request-name" name="name" autoComplete="name" required />

          <label htmlFor="request-contact">Ton numéro WhatsApp</label>
          <input id="request-contact" name="contact" type="tel" autoComplete="tel" required />

          <label htmlFor="request-model">Modèle recherché</label>
          <input id="request-model" name="model" required />

          <label htmlFor="request-details">Précisions (facultatif)</label>
          <textarea
            id="request-details"
            name="details"
            rows={3}
            placeholder="Marque, coloris ou autre détail"
          />

          <button className="request-submit" type="submit">
            Continuer sur WhatsApp <span aria-hidden="true">↗</span>
          </button>
          <p className="form-note">La demande ne sera envoyée qu’après ta confirmation dans WhatsApp.</p>
        </form>
      </section>
    </>
  );
}

export default function App() {
  return (
    <>
      <header className="top">
        <a className="logo" href="#" aria-label="Kind Puff, accueil">
          Kind Puff<span>BF</span>
        </a>
        <nav aria-label="Navigation principale">
          <a href="#catalogue">Catalogue</a>
          <a href="#demande">Demander un modèle</a>
          <a className="top-cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">Sélection au Burkina Faso</span>
          <h1>Des modèles<br />à découvrir.</h1>
          <p>
            Parcours les modèles en images et contacte-nous pour connaître les références
            et coloris disponibles.
          </p>
          <a className="cta" href="#catalogue">
            Découvrir le catalogue <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-stamp" aria-hidden="true">
          <span>BF</span>
          <strong>KIND PUFF</strong>
          <small>WhatsApp<br />+226 74 93 76 54</small>
        </div>
      </section>

      <main id="catalogue">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Nos références</span>
            <h2>Le catalogue</h2>
          </div>
          <p>Modèles et coloris selon les arrivages.<br />Disponibilité à confirmer.</p>
        </div>
        <ProductCatalogue />
      </main>

      <footer>
        <div className="footer-top">
          <a className="logo" href="#">Kind Puff<span>BF</span></a>
          <a className="footer-contact" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Nous contacter sur WhatsApp <span>+226 74 93 76 54</span>
          </a>
        </div>
        <p className="notice">
          Réservé aux adultes. Peut contenir de la nicotine, substance qui crée une dépendance.
          Produit déconseillé aux non-fumeurs et aux femmes enceintes.
        </p>
        <p className="fine-print">
          Modèles, parfums et stock à confirmer avant toute commande. Visuels illustratifs.
        </p>
      </footer>
    </>
  );
}
