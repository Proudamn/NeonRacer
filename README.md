# Neon Turbo Run v3: Rekenen & Racen

Speelbare browsergame met losse SVG-auto-assets en rekensommen tijdens het racen.

## Instellingen voor de start
- Kies één of meer bewerkingen: optellen (+), aftrekken (-), vermenigvuldigen (×), delen (÷).
- Kies het maximum: 10, 20, 30, 50, 100, 200, 500 of 1000.
- Bij optellen en aftrekken blijven alle getallen en uitkomsten tussen 0 en het maximum.
- Vermenigvuldigen heeft gehele factoren en een uitkomst tot het maximum.
- Delen is altijd exact met een geheel antwoord, zonder rest.

## Gameplay
- W/omhoog: gas; S/omlaag: rem; A/D of links/rechts: sturen; spatie: turbo.
- Stuur naar de rijstrook met het juiste antwoord wanneer de antwoordpoort de auto bereikt.
- Goed: 250 punten en snelheidsboost. Fout: snelheid neemt af.
- Verkeer ontwijken; drie levens. Mobiele knoppen zijn inbegrepen.

## GitHub en Coolify
1. Pak de ZIP uit en upload `index.html`, `Dockerfile`, `.dockerignore`, `README.md` en de **hele** map `assets/` naar de root van je GitHub-repository.
2. Commit naar `main`.
3. In Coolify: open je bestaande app, controleer Dockerfile build pack, locatie `/Dockerfile`, exposed port `80`.
4. Klik Redeploy. Bij cacheproblemen: force rebuild of browser hard refresh.

## Lokaal testen
`docker build -t neon-turbo-run .`
`docker run --rm -p 8080:80 neon-turbo-run`
Open http://localhost:8080.

## Status
Dit is pseudo-3D Canvas, geen volledige 3D-engine. Rekensommen en antwoorden worden dynamisch gegenereerd. Browsergameplay is niet interactief geverifieerd in deze buildomgeving.

## Retro arcade soundtrack
Originele instrumentale synthwave-loop (124 BPM, 16 maten) in `assets/arcade-synthwave.wav`. Start automatisch na Start Race, stopt bij Game Over en kan worden gedempt via Geluid. Geen externe muzieklicenties of netwerkverbinding nodig.
