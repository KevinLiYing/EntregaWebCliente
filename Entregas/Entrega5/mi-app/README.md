# Kanto Field Notes

Landing page para descubrir los Pokémon de Kanto, basada en la Pokédex de la
entrega 3. La colección carga datos reales de [PokéAPI](https://pokeapi.co/).

## Tecnología

- React 19 y Vite
- Tailwind CSS v4.3.5 con el plugin oficial de Vite
- Configuración CSS-first en `src/index.css` mediante `@import`, `@theme` y
  tokens de color, tipografía y animación
- Sin `tailwind.config.js`

## Funcionalidades

- Diseño responsive mobile-first con tema claro y oscuro.
- Fichas de Pokémon con imagen, tipos y estadísticas base.
- Búsqueda por nombre, filtro por tipo y orden por número o estadísticas.
- Estados de carga, error y resultados vacíos.

## Cómo probarlo

Desde esta carpeta:

```bash
npm install
npm run dev
```

Para validar la entrega:

```bash
npm run lint
npm run build
```

## Uso de IA

Se usó Copilot como apoyo para configurar Tailwind CSS v4 y desarrollar la
landing, sus estilos responsive y la integración de PokéAPI con búsqueda,
filtros y orden. Revisé los cambios, comprobé la versión instalada de Tailwind
y validé build, lint, carga de la colección, interacciones y diseño en anchos de
360, 768 y 1280 píxeles. Los commits los realiza manualmente el autor.

## Estructura

- `src/App.jsx`: landing, tema y controles de la colección.
- `src/services/pokeApi.js`: peticiones a PokéAPI.
- `src/utils/pokemon.js`: transformación, búsqueda y orden de datos.
- `src/index.css`: importación de Tailwind, tokens y animación.
