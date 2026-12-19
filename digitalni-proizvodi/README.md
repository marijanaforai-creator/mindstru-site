# Digital Soul – Biblioteka digitalnih rešenja

Katalog je organizovan u deset kategorija. Svaka ima svoju statičku HTML stranicu.
`catalog.json` je centralni izvor podataka za sve kategorije i proizvode. Sajt ne zahteva bazu podataka ni dodatni servis.

## Dodavanje proizvoda

1. Dodaj javni optimizovani vizual u `assets/catalog/`.
2. U `digitalni-proizvodi/catalog.json`, u listu `products`, dodaj jedinstveni `slug`, naslov, opis, putanju do slike, alternativni tekst, format, cenu, valutu, listu ID-jeva kategorija i aktivan javni Ko-fi link. Opcionalno dodaj `features`.
3. Ako proizvod ima postojeću stranicu detalja, unesi i `pagePath` (BASIC ostaje na `/edukacija/basic/`). Ako nema, izostavi `pagePath`: generator automatski napravi novu stranicu proizvoda koristeći univerzalni predložak.
4. Pokreni `node scripts/build-catalog.mjs` iz korena repozitorijuma i sačuvaj generisane HTML stranice u GitHub.
5. Objavi preko postojećeg Vercel projekta i proveri links, cenu i kupovinu na Ko-fi.

Primer unosa (zameni sve vrednosti stvarnim podacima):

```json
{
  "slug": "naziv-proizvoda",
  "title": "Naziv proizvoda",
  "description": "Tačan opis proizvoda",
  "image": "/assets/catalog/stvarna-slika.webp",
  "alt": "Opis slike",
  "format": "PDF",
  "price": 0,
  "currency": "EUR",
  "categoryIds": ["vodici", "planeri"],
  "purchaseUrl": "https://ko-fi.com/s/STVARNI-LINK",
  "features": ["Konkretan sadržaj"]
}
```

Proizvod se prikazuje jednom na listi svih proizvoda i u svakoj kategoriji iz `categoryIds`.
Kategorije bez proizvoda jasno prikazuju status „U pripremi”; ne indeksiraju se dok generator ne dobije makar jedan proizvod u njima. Ne objavljuj plaćene PDF-ove ili privatne fajlove u javnom repozitorijumu.

## Tematske kolekcije

Opcionalna lista `collections` u catalog.json definiše stranice koje okupljaju više proizvoda. Kolekcija ima slug, naslov, opis, putanju do slike, ID-jeve kategorija i opcionalnu vezu ka blog tekstu. Proizvodi se povezuju preko polja `collectionIds`. Generator automatski deli kolekciju na plaćene proizvode i besplatne uzorke. Oznaka `priceMode: "pay-what-you-want"` predstavlja besplatni uzorak sa opcijom dobrovoljnog iznosa.
