# Neon Turbo Run v5 | Math Racer

Een zelfstandige retro-arcade browsergame, geschikt voor GitHub + Coolify. Geen externe JavaScript-libraries, API-sleutels of internetverbinding nodig om te spelen.

## Nieuw in v5
- Klassiek hoofdmenu: **NEW GAME**, **HIGH SCORES**, **SETUP**.
- Setup: meerdere bewerkingen (+, -, ×, ÷), maximum 10, 20, 30, 50, 100, 200, 500 of 1000. Instellingen worden in de browser bewaard.
- Top 10 high scores, lokaal opgeslagen per browser.
- Vijf verschillende low-poly 3D-geometrie-autovarianten, met carrosserie, banden, spoiler en glas. Parameters in **`models/cars.json`**. De game gebruikt een eigen lichtgewicht Canvas-softwareprojectie, geen Three.js-engine. Het is dus geen volwaardige vrij draaibare 3D-scene.
- Palmbomen langs de weg bewegen en schalen met snelheid en afstand.
- Originele, herhalende synthwave-soundtrack in `assets/arcade-synthwave.wav`.

## Spelen
- Sturen: ←/→ of A/D. Gas: ↑ of W. Rem: ↓ of S. Turbo: spatie.
- Mobiel: touchknoppen.
- Rij door het juiste van drie antwoordpoorten. Goed: +250 punten en boost; fout: snelheidsverlies.
- Ontwijk andere auto's; je hebt drie levens.
- Menu-knop tijdens de race beëindigt die race zonder score op te slaan.
- Bij delen zijn de uitkomsten gehele getallen, zonder rest.

## Deployen via GitHub en Coolify
1. Pak de ZIP uit. Upload **alle bestanden en mappen** naar de root van je GitHub-repository, inclusief `models/` en `assets/`.
2. Commit naar `main`.
3. Coolify > je bestaande app > controleer: **Build Pack: Dockerfile**, **Dockerfile location: `/Dockerfile`**, **Ports Exposes: `80`**.
4. Klik **Redeploy**. Als de oude versie zichtbaar blijft: force rebuild en browser hard refresh.
5. Open je app-domein via je gebruikelijke route, bijvoorbeeld je bestaande WireGuard-verbinding.

## Lokaal testen
```sh
docker build -t neon-turbo-run .
docker run --rm -p 8080:80 neon-turbo-run
```
Open http://localhost:8080.

## Beperkingen
Dit is een speelbaar prototype met eigen softwarematige 3D-projectie voor auto's en pseudo-3D voor de weg. Geen gelicentieerde Hot Wheels-merken of modellen. Geen online leaderboard. Browserinteractie moet op jouw apparaat worden geverifieerd.
