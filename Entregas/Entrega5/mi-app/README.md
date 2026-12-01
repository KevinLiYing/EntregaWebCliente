# Kanto Field Notes

Landing page para descubrir los Pokémon de Kanto, basada en la Pokédex de la
entrega 3. La colección carga datos reales de [PokéAPI](https://pokeapi.co/).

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
360, 768 y 1280 píxeles. Los commits los realiza manualmente.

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
