# Kanto Field Notes

Landing page para descubrir los Pokémon de Kanto, basada en la Pokédex de la
entrega 3. La colección carga datos reales de [PokéAPI](https://pokeapi.co/).

## Tecnología y diseño

- React 19 y Vite.
- Tailwind CSS v4.3.5 con el plugin oficial de Vite.
- Configuración CSS-first en `src/index.css`: `@import`, `@theme`, tokens de
  color y tipografía, y la utilidad de animación `animate-enter`.
- No se utiliza `tailwind.config.js`.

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

Usé Copilot en VS Code para configurar Tailwind CSS v4, desarrollar la landing,
conectar PokéAPI y añadir búsqueda, filtros y orden. Estos son dos prompts que
utilicé:

- «Maqueta una landing page real (de un producto inventado o de tu proyecto) con
  Tailwind CSS v4: responsive de móvil a escritorio, modo oscuro y un sistema de
  diseño coherente con @theme.»
- «Haz que se vean los 151 pokemons no solo 6»

Escribí los requisitos y prompts, elegí basar la página en la entrega 3 y revisé
el resultado; Copilot generó el JSX y las clases Tailwind de esta landing.
Verifiqué la versión instalada, ejecuté `npm run lint` y `npm run build`, y
comprobé en el navegador la colección completa, los filtros y los anchos de
360, 768 y 1280 píxeles. Los commits los realicé manualmente.

## Autopsia

1. Guardo la búsqueda, el tipo seleccionado, el orden y el tema en el estado de
   React. Así la interfaz no necesita consultar el DOM para saber qué mostrar.
   Descarté buscar controles por sus clases CSS porque acoplaría la lógica al
   aspecto y al marcado.

2. Cargo la colección desde `services/pokeApi.js` y reutilizo las funciones de
   `utils/pokemon.js` para transformar, filtrar y ordenar los datos. Descarté
   hacer peticiones desde cada ficha: centralizar la carga evita duplicar
   llamadas y mantiene los componentes visuales centrados en representar los
   datos.
