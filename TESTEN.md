# Oefenmaatje v23 – technische onderhoudsversie

De bestaande vormgeving en oefeningen zijn behouden. De oefenlimieten zijn per instrument instelbaar, binnen het bestaande standaardbereik. Bij een te beperkt bereik wordt een oefening die niet past niet geregistreerd. De intonatiehulpmiddelen blijven los van het persoonlijke bereik.

- HTML, CSS en JavaScript staan in afzonderlijke bestanden. Publiceer deze bestanden samen, naast de bestaande iconen en manifest.
- De service worker verwijdert alleen oude Oefenmaatje-caches, ondersteunt de gesplitste bestanden offline en cachet geen HTTP-foutpagina's.
- Routines onderscheiden voltooide en overgeslagen onderdelen. De timer pauzeert bij het verlaten van de routine. Tempo groeit pas na een volledig voltooide routine én expliciete bevestiging. De editor is tijdens een routine vergrendeld.
- Temporecords houden de oefenvariant bij; oude en handmatig ingevoerde records blijven bewaard zonder achteraf een instrument te raden.
- De logboektimer heeft een unieke HTML-ID; hij kan niet langer de beginnoot van de techniekoefening beïnvloeden.
- Een lopend microfoonverzoek kan worden geannuleerd, ook bij navigatie.
- Back-upherstel controleert logboek- en routinegegevens en probeert bij schrijffouten de oude gegevens terug te zetten.

## Tests

`node tests/core.cjs` – geen externe dependencies. Controleert de feiten uit de bestaande instrumententabel, geselecteerde grepen, trekstanden, frequenties, 2.090 gegenereerde toonladders (bereik/spelling/begin-einde), routine- en cachelogica. Dit is geen volledige muziektheoretische audit.

`npm install --no-save playwright && npx playwright install chromium` gevolgd door `node tests/smoke.cjs` – browsertest met lokale testserver, geen internet nodig tijdens de test. De browserinstallatie was niet aanwezig in de ontwikkelomgeving; deze test is opgesteld maar nog niet uitgevoerd met een werkende Chromium.

Voor publicatie: test ook een update vanaf v22 én een verse installatie op iOS Safari en Android Chrome; test microfoonrechten, werkelijke instrumenttoon, geluid, PWA-offline, logboekback-up en de oefenroutine. Controleer daarnaast alle functies in desktop Chromium.
