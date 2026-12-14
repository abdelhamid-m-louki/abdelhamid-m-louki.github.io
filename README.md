# Portfolio — Abdel-hamid Mahamat Louki

Portfolio statique orienté cybersécurité, infrastructures et Cloud. Le site présente quatre études de cas, le parcours, les compétences, le CV et un formulaire de contact.

## Lancer le site

Prérequis : Node.js 20 ou supérieur.

```bash
npm run dev
```

Ouvrir `http://localhost:3000`.

Aucune installation de dépendances, aucune base de données et aucun compte utilisateur ne sont nécessaires pour le site public.

## Vérifier le site

```bash
npm run check
```

La commande contrôle notamment les pages HTML, les liens locaux, les images des projets, le sitemap et les références aux anciens services supprimés.

## Modifier le contenu

- **Cartes des quatre projets :** `content/projets.js`
- **Textes des études de cas :** fichiers dans `projets/`
- **Profil et compétences :** `index.html` et `a-propos.html`
- **Coordonnées et formulaire :** `contact.html`
- **CV imprimable :** `cv.html` et `styles/cv.css`
- **Design global :** `styles/main.css`
- **Schémas :** `assets/projets/`

Les informations essentielles sont écrites directement dans le HTML. Seules les cartes de projets sont générées à partir du module local `content/projets.js` ; les quatre pages de détail restent accessibles sans JavaScript.

## CV en PDF

Le PDF téléchargeable se trouve dans `assets/cv-abdel-hamid-mahamat-louki.pdf`. La version HTML reste accessible dans `/cv.html` avec un bouton d’impression.

Après modification du CV, ouvrir `/cv.html`, choisir **Imprimer le CV**, sélectionner « Enregistrer au format PDF », puis remplacer le fichier PDF dans `assets/`. Le téléphone apparaît uniquement dans le CV, pas sur la page Contact.

## Formulaire de contact

La page statique est compatible avec GitHub Pages. La fonction `api/contact.js` est déployée séparément sur Vercel et utilise Resend.

Variables d’environnement Vercel :

- `RESEND_API_KEY`
- `CONTACT_EMAIL`
- `CONTACT_FROM`
- `SITE_NAME`
- `ALLOWED_ORIGINS` (origines séparées par des virgules)

L’adresse de l’API publique est définie dans `config.js`. En cas d’indisponibilité, le formulaire propose un email prérempli.

## Déploiement

1. Publier les fichiers statiques avec GitHub Pages à la racine du dépôt.
2. Déployer le même dépôt sur Vercel pour conserver `api/contact.js`.
3. Configurer les variables Resend et les origines autorisées sur Vercel.
4. Vérifier `amlouki.me` et les liens de contact après publication.
