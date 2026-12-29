# Zuvacka.eu — Astro Landing Page

Slovenský landing page pre **Zuvacka.eu** (Minecraft & FiveM hosting) postavený v **Astro** s originálnou pastelovo-dúhovou identitou vychádzajúcou z ružového pixel loga Zuvacky (`#FF4A9F` / `#E51A7A` / `#FFC3DF` / `#231B20`).

## Hlavné funkcie

- **Pay-as-you-play model hneď na prvej obrazovke:** *Zapneš = platíš, vypneš = len úložisko 0,02 €/GB/mes.*
- **Reálny cenník v EUR (bez kreditov):**
  - **Bubble** (2 GB RAM / 5 GB disk): `0,03 €/hod` · `1,09 €/víkend` · `1,49 €/14 dní`
  - **Puff** (4 GB RAM / 10 GB disk): `0,06 €/hod` · `2,49 €/víkend` · `3,59 €/14 dní`
  - **Stretch** (8 GB RAM / 40 GB disk): `0,09 €/hod` · `4,49 €/víkend` · `6,59 €/14 dní`
- **Platby:** Stripe (karta, Apple/Google Pay) + Paysafecard
- **Interaktívny prepínač Zapnutý / Vypnutý server** + **kalkulačka mesačnej ceny**
- **Hosting bez lagov:** 3 protismerne rolujúce rady ikon (Paper, Purpur, Fabric, Forge, NeoForge, ATM 10, Create, Cobblemon, FiveM…) s jemnou transparentnosťou za lietajúcim Stevom na elytre
- **Kompletná slovenčina** + formulár pre odstúpenie od zmluvy (§ 20a zákona č. 108/2024 Z. z.)

## Lokálny vývoj

```bash
npm install
npm run dev
```

## Build & Nasadenie

```bash
npm run build
```

Workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) automaticky buildne a nasadí Astro web na GitHub Pages po pushi na `main`.
