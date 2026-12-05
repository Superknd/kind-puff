# Kind Puff

Catalogue frontend React avec Vite pour une sélection indicative de puffs au Burkina Faso.

## Lancer le site

Depuis le dossier `frontend` :

```bash
npm ci
npm run dev
```

Le site est servi par Vite sur `http://localhost:5173`.

## Catalogue et demandes

Le point d’entrée HTML est `frontend/index.html`. Les modèles du catalogue et le formulaire de demande sont dans `frontend/src/App.tsx`.
Les photos locales se trouvent dans `frontend/public/assets/`. Les demandes de disponibilité et de modèles supplémentaires sont préparées dans WhatsApp au **+226 74 93 76 54**.

Pour générer le site :

```bash
cd frontend
npm run build
```

Le site généré se trouve dans `frontend/dist/`, le dossier publié par Netlify.
