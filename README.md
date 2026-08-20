# Site web ICT-Moonshot SAS

Site vitrine statique d'**ICT-Moonshot SAS** — conseil, technologies et télécommunications,
Djibouti et Afrique de l'Est.

La charte graphique, les contenus et les motifs de mise en page sont repris de la
présentation institutionnelle de la société (`ICTMoonshot_Presentation_FR`).

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : hero, partenaires, présentation, pôles d'expertise, ROI, projets, valeurs |
| `expertises.html` | Les 12 pôles d'expertise + télécoms, transformation numérique, identité/cyber, éducation |
| `projets.html` | Projets de référence (REATIC, AFRIFIBER, FIBRE-3D, D²-MAP, ANSIE, ONEAD) + sécurité & conformité |
| `a-propos.html` | Qui sommes-nous, vision, mission, méthode, relation client, valeurs, équipe, partenaires |
| `contact.html` | Coordonnées, formulaire de contact, questions fréquentes |
| `404.html` | Page d'erreur, servie automatiquement par GitHub Pages et Netlify |

## Charte graphique

| Rôle | Couleur |
|---|---|
| Prune (titres, aplats) | `#3C0F3A` |
| Orange (accent, boutons) | `#FE4A00` |
| Or (blocs chiffres) | `#FFC000` |
| Or pâle (numéros de cartes) | `#F0D9A8` |
| Crème (fonds alternés) | `#F7F2F1` |
| Gris chaud (texte courant) | `#6E6469` |
| Dégradé de marque | `#DA002F → #FE4A00 → #FFC000` |

**Typographie** : titres en Cambria, textes en Calibri — avec Caladea et Carlito
(Google Fonts) en substituts aux mêmes métriques pour les postes sans Office.

Toutes ces valeurs sont centralisées dans les variables CSS en haut de
`assets/css/styles.css` : modifier un token suffit à propager le changement.

## Structure

```
index.html, expertises.html, projets.html, a-propos.html, contact.html
assets/
  css/styles.css        # tokens, composants, responsive, thème sombre
  js/theme-init.js      # applique le thème mémorisé avant le premier rendu
  js/main.js            # menu mobile, thème, révélations, compteurs, formulaire
  img/                  # logo, favicon, logos partenaires
```

## Fonctionnement

- **Aucune dépendance ni étape de build** : ouvrir `index.html` dans un navigateur suffit.
- Pour un aperçu local avec un serveur : `npx http-server -p 8080 .`

## Mise en ligne

### GitHub Pages (automatique)

Le workflow `.github/workflows/deploy-pages.yml` publie le site à chaque push
sur la branche par défaut. **Une seule manipulation est nécessaire, la première fois :**

1. Ouvrir le dépôt sur GitHub → **Settings** → **Pages**
2. Dans **Build and deployment**, choisir **Source : GitHub Actions**
3. Relancer le workflow depuis l'onglet **Actions** (ou pousser un commit)

Le site est alors servi sur `https://sahalrachid1994.github.io/site-web/`.
L'URL exacte est aussi affichée à la fin de chaque exécution du workflow.

### Autre hébergement

Le site étant entièrement statique, le dossier se dépose tel quel sur Netlify,
Vercel, Cloudflare Pages ou un hébergement mutualisé classique (FTP) —
aucune commande de build à configurer.

### Après la mise en ligne

- **Nom de domaine** : pour un domaine propre (ex. `ict-moonshot.com`), l'ajouter dans
  Settings → Pages → Custom domain, puis créer l'enregistrement DNS indiqué par GitHub.
- **Partage sur les réseaux sociaux** : la balise `og:image` de chaque page utilise un
  chemin relatif. Une fois l'adresse définitive connue, la remplacer par une URL complète
  (`https://…/assets/img/logo-ict-moonshot.png`) pour que l'aperçu s'affiche correctement
  sur LinkedIn ou WhatsApp.
- **Page 404** : `404.html` est servie automatiquement par GitHub Pages et Netlify.

## Points d'attention

- **Formulaire de contact** : il valide les champs côté navigateur mais **n'envoie rien**.
  Pour l'activer, branchez-le sur un service d'envoi (Formspree, Netlify Forms, API interne)
  dans `assets/js/main.js`, à l'endroit signalé par le commentaire « Démo statique ».
- **Logos partenaires** : ils appartiennent à leurs propriétaires respectifs et sont repris
  de la présentation. Vérifiez vos autorisations d'usage avant mise en ligne publique.
- **Mentions légales** : aucune page légale n'est fournie (numéro d'immatriculation,
  hébergeur, politique de confidentialité) — à rédiger avant publication.

## Accessibilité

Navigation au clavier, lien d'évitement, contrastes conformes, libellés de formulaire
associés, `prefers-reduced-motion` et `prefers-color-scheme` respectés.
