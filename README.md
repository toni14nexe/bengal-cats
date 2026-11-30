# House of Cheetah – thehouseofcheetah.com

Web stranica uzgajivačnice bengalskih mačaka House of Cheetah (Vrbovec).
Statički Nuxt 4 + Nuxt UI 4 export (bez servera), za običan shared hosting (Apache) ili Netlify.

## Razvoj

```sh
npm install
npm run dev        # lokalni razvoj
npm run lint
npm run typecheck
npm run generate   # statički export u .output/public
```

## Slike

- Originali su u `_izvorne-slike/` (ne mijenjaju se).
- `npm run images` iz njih radi `public/images/<ime>.webp` + `<ime>-800.webp`, favicone (iz `public/favicon.svg`) i `public/meta.jpg` (OG slika).

## Galerija

Fotografije idu u `public/gallery/`, a popis u `public/gallery/gallery.json`:

```json
{ "kittens": ["macic-1.jpg"], "females": ["zenka-1.jpg"], "males": ["muzjak-1.jpg"] }
```

JSON se čita u pregledniku, pa je za novu fotografiju dovoljno uploadati sliku i urediti JSON na serveru – bez novog builda.
Preporuka: slike prije uploada smanjiti na najviše ~1600 px širine.

## Deploy

Sadržaj `.output/public` kopirati u web root. `.htaccess` (Apache) radi https + non-www preusmjerenje,
zadržava stare URL-ove bez kose crte (`/about`, `/gallery`, `/contact`, `/policy`) i 404 stranicu.
Domena se mijenja preko `NUXT_PUBLIC_SITE_URL` (zadano `https://thehouseofcheetah.com`).
