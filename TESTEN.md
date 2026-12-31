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

## v25 — Concert Black, tweede grafische iteratie

- De toonladdergegevens en de bestaande audio- en intonatieberekening zijn niet herschreven. Notenbalken gebruiken Noto Music-contouren voor sleutels en voortekens, met expliciete bronvermelding.
- De telanimatie volgt de bestaande audioqueue. De stemmeter verbergt verouderde metingen als er geen betrouwbare toon meer is.
- De routine toont de actuele onderdelenstatus (voltooid, overgeslagen, actief, nog te doen) en de werkelijk geoefende tijd; een overgeslagen onderdeel telt niet als voltooid.
- Gecontroleerd in de lokale browserpreview: onboarding, instrumentfoto, stemmeter in rust, metronoom starten/stoppen en actieve tel, toonladder en grepen, routine starten/overslaan/pauzeren/stoppen. Core-regressietest geslaagd. Testen op een fysiek instrument en op iOS/Android, inclusief microfoontoegang en PWA-installatie, staan nog open.

## Versie 26
- Handleiding herschreven, installatie per platform met native installatieprompt waar ondersteund, losse beeldverantwoording.
- Negen bestaande instrumentfoto's met transparante achtergrond als lossless WebP, bron en CC BY-SA 4.0 vermeld; geen nieuwe afbeelding voor Es-bas.
- Kerncontroles (node --check app.js en node tests/core.cjs): geslaagd.
- Installatie op fysieke iPhone, Android, Windows en Mac moet nog in de praktijk worden getest.

## Versie 27
- De oorspronkelijke negen instrumentfoto's zijn byte-identiek teruggezet. Geen transparante uitsnedes, geen modeltekst. Effen witte fotopanelen met afgeronde hoeken.
- Es-bas: Besson Sovereign, publiek domein, bron gecontroleerd; foto met originele houten achtergrond, alleen gedraaid/verkleind/omgezet.
- Kerncontroles en cacheversie bijgewerkt.

## Versie 28 — Muziektheorie
- 194 eigen definities in negen categorieën, met praktijkvoorbeelden, zoektermen en waar toepasselijk tekens/notatie/luistervoorbeelden.
- Theorie is beschikbaar in beide weergavemodi. Theoriegegevens worden offline gecachet.
- Kerncontroles en theorie-datatest geslaagd. Luistervoorbeelden zijn zuivere educatieve referentietonen, gelijkzwevend op A=440; geen bestaande melodieën.

## Versie 29 — Foto en terminologie
- Aangeleverde Es-basfoto ongewijzigd toegevoegd.
- Dubbele en drievoudige tongslag als hoofdtermen; eerdere namen blijven doorzoekbaar.
- Cacheversie verhoogd.

## Versie 30 — Beeldverantwoording
- Thomann vermeld als herkomst van de Es-basfoto; maker en gebruiksrechten niet vastgesteld.

## Versie 31
- Startscherm met hulpmiddelen, naslagwerk en uitklapbare oefeningen.
- Tekenzoeker en muziektheorie over de volle breedte.

## Versie 32
- Ritmehulp voor één maat met noten en rusten, voorbeelden, tel en herhaling.
- Stemapparaat met wijzer op de schaal en analyse van de laatste lange toon.
- Maatwisselingen, stille maten en gepunte kwarten bij de metronoom.
- Twaalf ritmische en articulatievoorbeelden. Tests met synthetische tonen en gesimuleerde klok.

## Versie 33
- Losse ritmehulp verwijderd. Luistervoorbeelden blijven in muziektheorie.
