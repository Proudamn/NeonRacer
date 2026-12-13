# Neon Turbo Run 🏎️

Speelbare, zelfstandige browsergame in OutRun/synthwave + speelgoedraceauto-stijl. Geen externe libraries, accounts of API-sleutels nodig.

## Spelen
Open `index.html` in een browser, of start via Docker.
- Pijltjes links/rechts of A/D: sturen
- Pijltje omhoog of W: gas
- Pijltje omlaag of S: rem
- Spatie: turbo en gas
- Mobiel: schermknoppen
- Ontwijk auto's, verdien punten, 3 levens. Record wordt lokaal in je browser opgeslagen.

## Deploy in GitHub en Coolify
1. Maak op GitHub een nieuwe repository, bijvoorbeeld `neon-turbo-run`.
2. Upload **de drie bestanden** `index.html`, `Dockerfile` en `.dockerignore` plus deze README naar de root van de repository (niet de ZIP zelf). Commit.
3. Open Coolify > Projects > kies of maak een project > Add New Resource > Public Repository (of Private Repository via gekoppelde GitHub App).
4. Vul de GitHub-repository-URL in en kies branch `main`.
5. Kies **Dockerfile** als build pack. Dockerfile location: `/Dockerfile`.
6. Stel de **poort in op 80** (container port / Ports Exposes, afhankelijk van je Coolify-versie).
7. Stel bij Domains je domein in, bijvoorbeeld `https://race.jouwdomein.nl`. Zorg dat de DNS A/AAAA-records naar de juiste server verwijzen en dat Coolify via zijn proxy bereikbaar is. Voor alleen VPN-toegang kun je een interne hostnaam gebruiken.
8. Klik Deploy. Open het domein en klik Start Race.

## Lokaal met Docker testen
`docker build -t neon-turbo-run .`
`docker run --rm -p 8080:80 neon-turbo-run`
Open `http://localhost:8080`.

## Status en beperkingen
Dit is een **eerste speelbare arcadeprototype**, met Canvas 2D-perspectief (pseudo-3D), niet een volledige 3D-engine. Geen online multiplayer, echte Hot Wheels-licenties, loopings of level-editor. Audio wordt pas na interactie gestart.

## Versie 2
Vijf losse SVG-auto-assets in `assets/`, inclusief spelersauto en vier tegenstanders. Deze worden als sprites geladen, zonder externe afhankelijkheden. De weg wordt nu van ver naar dichtbij getekend. Bij deployment moet de volledige `assets/` map mee naar GitHub.
