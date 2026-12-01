import { useEffect, useState } from 'react'
import { getPokemonCollection } from './services/pokeApi'
import { filterPokemon, sortPokemon, transformPokemonData } from './utils/pokemon'

const bulbasaurArtwork =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png'

function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition hover:bg-ink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay dark:border-white/15 dark:text-paper dark:hover:bg-paper dark:hover:text-ink"
      onClick={onToggle}
      type="button"
    >
      {isDark ? (
        <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.7"
          />
        </svg>
      ) : (
        <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
          <path
            d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.4 8.4 0 1 0 20.2 15Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          />
        </svg>
      )}
    </button>
  )
}

export function App() {
  const [isDark, setIsDark] = useState(false)
  const [pokemon, setPokemon] = useState([])
  const [isLoadingPokemon, setIsLoadingPokemon] = useState(true)
  const [pokemonError, setPokemonError] = useState('')
  const [query, setQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [sortOrder, setSortOrder] = useState('original')

  const availableTypes = [...new Set(pokemon.flatMap((item) => item.types))].sort()
  const filteredPokemon = sortPokemon(
    filterPokemon(pokemon, query).filter(
      (item) => selectedType === 'all' || item.types.includes(selectedType),
    ),
    sortOrder,
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  useEffect(() => {
    let isMounted = true

    async function loadPokemon() {
      try {
        const result = await getPokemonCollection()

        if (isMounted) {
          setPokemon(transformPokemonData(result))
        }
      } catch (requestError) {
        if (isMounted) {
          setPokemonError(
            requestError instanceof Error
              ? requestError.message
              : 'No se pudo cargar la colección de Pokémon.',
          )
        }
      } finally {
        if (isMounted) {
          setIsLoadingPokemon(false)
        }
      }
    }

    loadPokemon()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-paper font-display text-ink transition-colors duration-300 dark:bg-ink dark:text-paper">
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
        <a aria-label="Kanto Field Notes, inicio" className="flex items-center gap-3" href="#">
          <span className="grid size-10 place-items-center rounded-full bg-citrus text-ink">
            <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
              <path d="M3.5 12h17" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="2.5" fill="currentColor" />
            </svg>
          </span>
          <span className="text-xs font-black uppercase leading-tight tracking-[0.16em] sm:text-sm">
            Kanto
            <br />
            Field Notes
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 text-sm text-muted md:flex dark:text-paper/65">
          <a className="transition hover:text-ink dark:hover:text-citrus" href="#coleccion">La colección</a>
          <a className="transition hover:text-ink dark:hover:text-citrus" href="#filosofia">Nuestra idea</a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            className="hidden rounded-full bg-ink px-5 py-3 text-sm font-bold text-paper transition hover:bg-moss sm:inline-flex dark:bg-citrus dark:text-ink dark:hover:bg-white"
            href="#coleccion"
          >
            Explorar Kanto <span aria-hidden="true" className="ml-2">↗</span>
          </a>
          <ThemeToggle isDark={isDark} onToggle={() => setIsDark((current) => !current)} />
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 md:grid-cols-2 md:gap-8 lg:gap-16 lg:px-12 lg:pb-24 lg:pt-16">
          <div className="animate-enter">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-moss dark:border-white/15 dark:text-citrus">
              <span aria-hidden="true" className="size-2 rounded-full bg-clay" />
              Una guía de campo para Kanto
            </p>
            <h1 className="max-w-2xl text-[clamp(3.25rem,8vw,6.6rem)] font-black leading-[0.91] tracking-[-0.075em]">
              Sal ahí
              <br />
              fuera. <span className="text-clay">Hay</span>
              <br />
              mucho por
              <br className="hidden sm:block" /> descubrir.
            </h1>
            <p className="mt-7 max-w-md text-base leading-7 text-muted sm:text-lg sm:leading-8 dark:text-paper/65">
              Una Pokédex hecha para mirar más de cerca. Conoce a los Pokémon de Kanto,
              sus tipos y todo lo que hace especial cada encuentro.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-clay px-7 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#d96345] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
                href="#coleccion"
              >
                Empieza a explorar <span aria-hidden="true" className="text-lg">↘</span>
              </a>
              <p className="flex items-center justify-center gap-2 px-2 text-xs font-medium text-muted sm:justify-start dark:text-paper/55">
                <span aria-hidden="true" className="text-citrus">✳</span>
                151 encuentros por descubrir
              </p>
            </div>
          </div>

          <div aria-label="Bulbasaur, Pokémon semilla número 001" className="animate-enter [animation-delay:120ms]">
            <article className="overflow-hidden rounded-[2rem] bg-moss p-5 text-paper shadow-xl shadow-moss/10 sm:rounded-[2.5rem] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-paper/60">Registro de campo</p>
                  <p className="mt-2 font-display text-2xl font-black tracking-tight sm:text-3xl">N.º 001</p>
                </div>
                <span className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold">Planta · Veneno</span>
              </div>
              <div className="my-4 grid aspect-[1.15] place-items-center overflow-hidden rounded-[1.5rem] bg-citrus/15 sm:my-6 sm:rounded-[2rem]">
                <img
                  alt="Ilustración de Bulbasaur"
                  className="h-full w-full object-contain p-4 drop-shadow-xl sm:p-6"
                  src={bulbasaurArtwork}
                />
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-paper/60">El Pokémon semilla</p>
                  <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">Bulbasaur</h2>
                </div>
                <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-citrus text-xl text-ink">↗</span>
              </div>
            </article>
            <p className="mt-4 text-center text-xs font-medium text-muted dark:text-paper/50">
              El primer paso de una aventura que no se olvida.
            </p>
          </div>
        </section>

        <section
          aria-label="Datos de la región de Kanto"
          className="border-y border-line dark:border-white/10"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-line px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12 dark:divide-white/10">
            <div className="flex items-center gap-4 py-5 sm:justify-center sm:py-7">
              <span className="text-3xl font-black tracking-tight text-clay">151</span>
              <span className="text-xs font-bold uppercase leading-5 tracking-[0.14em] text-muted dark:text-paper/60">Pokémon<br />por conocer</span>
            </div>
            <div className="flex items-center gap-4 py-5 sm:justify-center sm:py-7 sm:pl-6">
              <span className="text-3xl font-black tracking-tight text-clay">18</span>
              <span className="text-xs font-bold uppercase leading-5 tracking-[0.14em] text-muted dark:text-paper/60">Tipos<br />por descubrir</span>
            </div>
            <div className="flex items-center gap-4 py-5 sm:justify-center sm:py-7 sm:pl-6">
              <span className="text-3xl font-black tracking-tight text-clay">∞</span>
              <span className="text-xs font-bold uppercase leading-5 tracking-[0.14em] text-muted dark:text-paper/60">Historias<br />por vivir</span>
            </div>
          </div>
        </section>

        <section
          aria-busy={isLoadingPokemon}
          aria-labelledby="collection-title"
          className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
          id="coleccion"
        >
          <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-moss dark:text-citrus">
                Tu bitácora empieza aquí
              </p>
              <h2
                className="mt-3 max-w-xl text-3xl font-black leading-tight tracking-tight sm:text-4xl"
                id="collection-title"
              >
                Los 151 encuentros de Kanto.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted dark:text-paper/60">
              Explora los 151 Pokémon de Kanto por nombre, tipo y estadísticas base.
            </p>
          </div>

          <div className="mb-5 grid gap-4 md:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted dark:text-paper/60">
              <span>Buscar por nombre</span>
              <span className="flex min-h-12 items-center gap-3 rounded-xl border border-line bg-white px-4 transition focus-within:border-moss dark:border-white/15 dark:bg-white/[0.03] dark:focus-within:border-citrus">
                <svg aria-hidden="true" className="size-4 shrink-0" fill="none" viewBox="0 0 24 24">
                  <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m16 16 4.2 4.2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
                </svg>
                <input
                  className="w-full bg-transparent text-sm font-medium normal-case tracking-normal text-ink outline-none placeholder:text-muted/70 dark:text-paper dark:placeholder:text-paper/40"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Ej. Bulbasaur"
                  type="search"
                  value={query}
                />
              </span>
            </label>

            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted dark:text-paper/60">
              <span>Tipo</span>
              <select
                className="min-h-12 rounded-xl border border-line bg-white px-4 text-sm font-medium normal-case tracking-normal text-ink outline-none transition focus:border-moss dark:border-white/15 dark:bg-ink dark:text-paper dark:focus:border-citrus"
                onChange={(event) => setSelectedType(event.target.value)}
                value={selectedType}
              >
                <option value="all">Todos los tipos</option>
                {availableTypes.map((type) => (
                  <option className="capitalize" key={type} value={type}>{type}</option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted dark:text-paper/60">
              <span>Ordenar por</span>
              <select
                className="min-h-12 rounded-xl border border-line bg-white px-4 text-sm font-medium normal-case tracking-normal text-ink outline-none transition focus:border-moss dark:border-white/15 dark:bg-ink dark:text-paper dark:focus:border-citrus"
                onChange={(event) => setSortOrder(event.target.value)}
                value={sortOrder}
              >
                <option value="original">Número de Pokédex</option>
                <option value="stats-desc">Más puntos base</option>
                <option value="stats-asc">Menos puntos base</option>
              </select>
            </label>
          </div>

          {!isLoadingPokemon && !pokemonError && (
            <p aria-live="polite" className="mb-4 text-xs font-medium text-muted dark:text-paper/50">
              {filteredPokemon.length} {filteredPokemon.length === 1 ? 'resultado' : 'resultados'}
            </p>
          )}

          {isLoadingPokemon && (
            <div
              aria-label="Cargando la Pokédex de Kanto"
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              role="status"
            >
              {Array.from({ length: 6 }, (_, index) => (
                <div
                  aria-hidden="true"
                  className="animate-pulse rounded-3xl border border-line p-4 dark:border-white/10"
                  key={index}
                >
                  <div className="aspect-[4/3] rounded-2xl bg-line dark:bg-white/10" />
                  <div className="mt-5 h-5 w-2/5 rounded bg-line dark:bg-white/10" />
                  <div className="mt-3 h-3 w-1/3 rounded bg-line dark:bg-white/10" />
                </div>
              ))}
            </div>
          )}

          {pokemonError && (
            <p
              className="rounded-2xl border border-clay/40 bg-clay/10 p-5 text-sm leading-6 text-ink dark:text-paper"
              role="alert"
            >
              No se pudo cargar la colección. {pokemonError} Recarga la página para volver a intentarlo.
            </p>
          )}

          {!isLoadingPokemon && !pokemonError && filteredPokemon.length === 0 && (
            <div className="rounded-2xl border border-line p-6 text-center dark:border-white/10" role="status">
              <p className="mb-4 text-sm text-muted dark:text-paper/60">
                No hay Pokémon que coincidan con esta búsqueda y estos filtros.
              </p>
              <button
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-paper transition hover:bg-moss focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay dark:bg-citrus dark:text-ink dark:hover:bg-white"
                onClick={() => {
                  setQuery('')
                  setSelectedType('all')
                  setSortOrder('original')
                }}
                type="button"
              >
                Limpiar filtros
              </button>
            </div>
          )}

          {!isLoadingPokemon && !pokemonError && filteredPokemon.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPokemon.map((item) => (
                <article
                  className="group rounded-3xl border border-line bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:shadow-black/20"
                  key={item.id}
                >
                  <div className="flex items-center justify-between gap-3 text-xs font-bold text-muted dark:text-paper/55">
                    <span>N.º {String(item.id).padStart(3, '0')}</span>
                    <span>{item.statsTotal} puntos base</span>
                  </div>
                  <div className="mt-4 grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-paper transition-colors group-hover:bg-citrus/20 dark:bg-white/5 dark:group-hover:bg-citrus/10">
                    {item.image ? (
                      <img
                        alt={item.name}
                        className="h-full w-full object-contain p-5 transition duration-300 group-hover:scale-105"
                        loading="lazy"
                        src={item.image}
                      />
                    ) : (
                      <span className="text-sm text-muted dark:text-paper/50">Imagen no disponible</span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-end justify-between gap-3 px-1 pb-1 pt-5">
                    <h3 className="text-xl font-black capitalize tracking-tight">{item.name}</h3>
                    <div aria-label={`Tipos: ${item.types.join(', ')}`} className="flex flex-wrap gap-2">
                      {item.types.map((type) => (
                        <span
                          className="rounded-full bg-citrus/50 px-3 py-1 text-[0.68rem] font-bold capitalize text-ink dark:bg-citrus/15 dark:text-citrus"
                          key={type}
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12" id="filosofia">
          <p className="text-sm font-medium text-muted dark:text-paper/55">
            Datos de Pokémon servidos por PokéAPI.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
