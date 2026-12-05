import { Component, computed, signal } from '@angular/core';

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
    image: 'assets/puff-cloud-plus.jpg'
  },
  {
    id: 'uwell-viscore',
    name: 'Uwell Viscore',
    category: 'Uwell',
    description: 'Un modèle Uwell présenté en plusieurs coloris.',
    image: 'assets/puff-uwell-viscore.jpg'
  },
  {
    id: 'maxgo-pro',
    name: 'Maxgo Pro 22',
    category: 'Maxgo',
    description: 'Un modèle Maxgo Pro présenté en plusieurs coloris.',
    image: 'assets/puff-maxgo-pro.jpg'
  },
  {
    id: 'bang-legend',
    name: 'Bang Legend',
    category: 'Bang',
    description: 'Modèle Bang Legend présenté dans son emballage.',
    image: 'assets/puff-bang-legend.jpg'
  },
  {
    id: 'nexa',
    name: 'Nexa',
    category: 'Nexa',
    description: 'Un modèle Nexa présenté en plusieurs coloris.',
    image: 'assets/puff-nexa.jpg'
  }
];

@Component({
  selector: 'app-catalogue',
  standalone: true,
  template: `
    <div class="filters" aria-label="Filtrer par modèle">
      @for (c of categories(); track c) {
        <button type="button" [class.on]="c === category()" [attr.aria-pressed]="c === category()" (click)="category.set(c)">{{ c }}</button>
      }
    </div>

    <div class="grid">
      @for (p of filtered(); track p.id) {
        <article class="card">
          <div class="image-wrap">
            <img [src]="p.image" [alt]="'Photo du modèle ' + p.name" loading="lazy">
          </div>
          <div class="body">
            <span class="category">{{ p.category }}</span>
            <h3>{{ p.name }}</h3>
            <p class="desc">{{ p.description }}</p>
            <div class="row">
              <a class="wa" [href]="link(p)" target="_blank" rel="noopener">Demander la disponibilité <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </article>
      } @empty {
        <p class="state">Aucun modèle dans cette catégorie.</p>
      }
    </div>

    <section class="request-section" id="demande" aria-labelledby="request-title">
      <div class="request-copy">
        <span class="eyebrow">Une autre envie ?</span>
        <h2 id="request-title">Demande un autre modèle</h2>
        <p>Indique le modèle que tu recherches. Ta demande sera préparée dans WhatsApp pour que tu puisses la vérifier avant de l’envoyer.</p>
      </div>
      <form class="request-form" (submit)="submitRequest($event, requestName.value, requestContact.value, requestModel.value, requestDetails.value)">
        <label for="request-name">Ton nom</label>
        <input #requestName id="request-name" name="name" autocomplete="name" required>

        <label for="request-contact">Ton numéro WhatsApp</label>
        <input #requestContact id="request-contact" name="contact" type="tel" autocomplete="tel" required>

        <label for="request-model">Modèle recherché</label>
        <input #requestModel id="request-model" name="model" required>

        <label for="request-details">Précisions (facultatif)</label>
        <textarea #requestDetails id="request-details" name="details" rows="3" placeholder="Marque, coloris ou autre détail"></textarea>

        <button class="request-submit" type="submit">Continuer sur WhatsApp <span aria-hidden="true">↗</span></button>
        <p class="form-note">La demande ne sera envoyée qu’après ta confirmation dans WhatsApp.</p>
      </form>
    </section>
  `
})
export class CatalogueComponent {
  products = PRODUCTS;
  category = signal('Tous');

  categories = computed(() => ['Tous', ...new Set(this.products.map(p => p.category))]);
  filtered = computed(() => this.category() === 'Tous'
    ? this.products : this.products.filter(p => p.category === this.category()));

  link(product: Product) {
    const message = `Bonjour Kind Puff, je souhaite connaître la disponibilité du modèle ${product.name}.`;
    return `https://wa.me/22674937654?text=${encodeURIComponent(message)}`;
  }

  submitRequest(event: Event, name: string, contact: string, model: string, details: string) {
    event.preventDefault();
    const message = [
      'Bonjour Kind Puff, je souhaite demander un autre modèle de puff.',
      `Nom : ${name}`,
      `Numéro WhatsApp : ${contact}`,
      `Modèle recherché : ${model}`,
      details ? `Précisions : ${details}` : ''
    ].filter(Boolean).join('\n');

    window.location.href = `https://wa.me/22674937654?text=${encodeURIComponent(message)}`;
  }
}
