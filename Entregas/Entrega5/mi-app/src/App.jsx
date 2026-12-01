import { useEffect, useState } from 'react'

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

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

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
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 md:grid-cols-2 lg:gap-16 lg:px-12 lg:pb-24 lg:pt-16">
          <div className="animate-enter">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-moss dark:border-white/15 dark:text-citrus">
              <span aria-hidden="true" className="size-2 rounded-full bg-clay" />
              Una guía de campo para Kanto
            </p>
            <h1 className="max-w-2xl text-[clamp(3.25rem,12vw,6.6rem)] font-black leading-[0.91] tracking-[-0.075em]">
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
          id="coleccion"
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
