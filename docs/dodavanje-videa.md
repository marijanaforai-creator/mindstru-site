# Dodavanje video-prikaza proizvoda

Video je opcion. Ako proizvod ima `"video": null` ili nema polje `video`, kupci ne vide prazan video-blok. Video se pojavljuje na stranici proizvoda odmah ispod uvodnog dela, bez automatskog pokretanja.

## YouTube – preporučeni način za duže prikaze

1. Objavi video na svom YouTube kanalu kao javni ili kao video dostupan putem linka (ne kao privatni).
2. U `digitalni-proizvodi/catalog.json` pronađi proizvod prema polju `slug`. Zamenjuješ samo njegovo polje `video`.
3. Postavi `type` na `youtube`, `url` na stvarni YouTube link i `title` na naslov. Podržani su uobičajeni watch, youtu.be i Shorts linkovi.

Primer strukture (URL je mesto za tvoj stvarni link):

```json
"video": {
  "type": "youtube",
  "url": "https://www.youtube.com/watch?v=STVARNI_ID",
  "title": "Pogledaj kako izgleda vodič"
}
```

## Direktan MP4

Kratak video može biti javno dostupna HTTPS MP4 datoteka ili datoteka u `assets/video/`. Za veće video-datoteke koristi video hosting i javni HTTPS link; ne čuvaj velike snimke u Git repozitorijumu. Proveri da je video namenjen javnom prikazivanju. Video može imati opcioni WebVTT titl.

```json
"video": {
  "type": "mp4",
  "url": "/assets/video/vodic.mp4",
  "title": "Kratka prezentacija vodiča",
  "captions": "/assets/video/vodic-sr.vtt"
}
```

Iznad su primeri polja, ne postojeći snimci. Polje `captions` se izostavlja ako nema datoteke sa titlovima.

## Objava

Nakon izmene kataloga pokreni `node scripts/build-catalog.mjs` iz korena repozitorijuma. Proveri generisanu stranicu, komituj promenjene datoteke i objavi preko postojećeg Vercel projekta.

Ovo važi za stranice proizvoda koje generiše katalog. BASIC ima posebno oblikovanu stranicu (`pagePath`), a blogovi su zasebne stranice; njihov video može se dodati zasebno. Ne postavljaj kompletne plaćene lekcije ili poverljive snimke na javnu stranicu proizvoda.
