# Neon Turbo Run 2.0: 3D Math Racer

Nieuw React + TypeScript + React Three Fiber / Three.js project. Een **3D vertical slice** van een synthwave arcade-rekenspel, ontworpen voor GitHub + Coolify.

## Inhoud
- Echte WebGL-3D-scène met perspectiefcamera, belichting, schaduwen, bloom, tropische palmbomen en een bewegende weg.
- Een eigen **proceduraal opgebouwd 3D-sportwagenprototype**, metallic lak, spoiler, draaiende wielen en turbo-effect. **Nog geen professioneel Blender/GLB-automodel**.
- NEW GAME / HIGH SCORES / SETUP.
- +, -, ×, ÷; maximum 10, 20, 30, 50, 100, 200, 500 of 1000.
- Drie antwoordpoorten: goed +250 en boost; fout verlies van snelheid en een leven. Top 10 lokaal opgeslagen.
- Originele synthwave-audio van eerdere versie.
- Besturing: W/↑ gas, S/↓ rem, A/D/←→ sturen, spatie turbo. Touchbediening op mobiele apparaten.

## Installatie via GitHub en Coolify
1. Pak deze ZIP uit en upload **alle bestanden en mappen** naar de root van een GitHub-repository. Upload niet alleen de ZIP.
2. Commit naar `main`.
3. In Coolify: **Projects > Add New Resource > Public Repository** (of je GitHub App voor private repositories). Selecteer je repository en `main`.
4. **Build Pack: Dockerfile**, **Dockerfile Location: `/Dockerfile`**, **Ports Exposes: `80`**.
5. Configureer eventueel je domein en klik **Deploy**. De Dockerfile installeert de npm-dependencies tijdens de build. De server moet daarvoor toegang tot npm hebben.
6. Open de Coolify-URL. Voor privégebruik kun je via je bestaande WireGuard-verbinding verbinden.

## Lokaal ontwikkelen
Vereist Node.js 22+ en npm.
```sh
npm install
npm run dev
```
Open de door Vite getoonde URL (meestal http://localhost:5173).

## Docker lokaal
```sh
docker build -t neon-turbo-run-2 .
docker run --rm -p 8080:80 neon-turbo-run-2
```
Open http://localhost:8080.

## Eerlijke status
Dit is een **eerste 3D-engine-upgrade**, niet de definitieve grafische kwaliteit van Hot Wheels Unleashed. Het automodel is een nieuw 3D-prototype uit geometrische onderdelen. Voor echt hoogwaardige auto's moeten we een artistiek gemodelleerd, gelicenseerd GLB/glTF-model gebruiken of in Blender maken. De weg is momenteel recht en oneindig; bochten, stuntbanen, tegenstanders en echte voertuigphysics zijn nog niet geïmplementeerd. High scores zijn per browser, niet online gedeeld.
