# Concessionnaire — Front Angular / PrimeNG

Squelette minimal : topbar (logo + titre), menu hamburger latéral, page d'accueil.
Prêt à consommer le back Spring **stock** (`http://localhost:8080`).

## Démarrage

```bash
npm install
npm start          # → http://localhost:4200
```

Le back doit tourner sur le port 8080 (PostgreSQL `stock` démarré).
Le badge en haut à droite indique si le back répond.

## Structure

```
src/app/
├── app.ts / app.config.ts / app.routes.ts   # racine, providers, routes
├── layout/
│   ├── topbar/      # barre du haut (hamburger, logo, titre, statut back)
│   └── menu/        # drawer latéral → ajouter les entrées dans menu.ts
├── pages/home/      # "Ici est votre page d'accueil"
├── models/          # interfaces TS = entités Java (Voiture, Modele, Marque, Proprietaire)
└── services/        # VoitureService : getAll, getById, save, softDelete, delete
```

## Connexion au back (pas de CORS)

Les appels partent sur `/api/...` ; `proxy.conf.json` les redirige vers
`http://localhost:8080/...` en retirant le préfixe `/api`.
Ex. : `/api/voiture/all` → `http://localhost:8080/voiture/all`.

## Ajouter une page

1. `ng g c pages/voitures`
2. Route dans `app.routes.ts` : `{ path: 'voitures', component: Voitures }`
3. Entrée dans `layout/menu/menu.ts` : `{ label: 'Voitures', icon: 'pi pi-car', route: '/voitures' }`

Stack : Angular 20 · PrimeNG 20 (thème Aura) · PrimeIcons.
