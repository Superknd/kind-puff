import { Component } from '@angular/core';
import { CatalogueComponent } from './catalogue.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CatalogueComponent],
  template: `
    <header class="top">
      <a class="logo" href="#" aria-label="Kind Puff, accueil">Kind Puff<span>BF</span></a>
      <nav aria-label="Navigation principale">
        <a href="#catalogue">Catalogue</a>
        <a href="#demande">Demander un modèle</a>
        <a class="top-cta" href="https://wa.me/22674937654" target="_blank" rel="noopener">WhatsApp</a>
      </nav>
    </header>
    <section class="hero">
      <div class="hero-content">
        <span class="eyebrow">Sélection au Burkina Faso</span>
        <h1>Des modèles<br>à découvrir.</h1>
        <p>Parcours les modèles en images et contacte-nous pour connaître les références et coloris disponibles.</p>
        <a class="cta" href="#catalogue">Découvrir le catalogue <span aria-hidden="true">↓</span></a>
      </div>
      <div class="hero-stamp" aria-hidden="true"><span>BF</span><strong>KIND PUFF</strong><small>WhatsApp<br>+226 74 93 76 54</small></div>
    </section>
    <main id="catalogue">
      <div class="section-heading">
        <div><span class="eyebrow">Nos références</span><h2>Le catalogue</h2></div>
        <p>Modèles et coloris selon les arrivages.<br>Disponibilité à confirmer.</p>
      </div>
      <app-catalogue />
    </main>
    <footer>
      <div class="footer-top">
        <a class="logo" href="#">Kind Puff<span>BF</span></a>
        <a class="footer-contact" href="https://wa.me/22674937654" target="_blank" rel="noopener">Nous contacter sur WhatsApp <span>+226 74 93 76 54</span></a>
      </div>
      <p class="notice">Réservé aux adultes. Peut contenir de la nicotine, substance qui crée une dépendance. Produit déconseillé aux non-fumeurs et aux femmes enceintes.</p>
      <p class="fine-print">Modèles, parfums et stock à confirmer avant toute commande. Visuels illustratifs.</p>
    </footer>
  `
})
export class AppComponent {}
