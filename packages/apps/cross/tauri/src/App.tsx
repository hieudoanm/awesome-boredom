import { useEffect, useMemo, useState } from 'react';
import type { IconType } from 'react-icons';
import { PiBooks, PiBrain, PiHammer, PiMagnifyingGlass } from 'react-icons/pi';
import { BoredGame } from './components/BoredGame';
import { GAMES } from './games';
import type { GameId } from './types';

const GAME_ICONS: Record<GameId, IconType> = {
  build: PiHammer,
  develop: PiBrain,
  'weird-search': PiMagnifyingGlass,
  research: PiBooks,
};

const gameFromHash = (): GameId => {
  const hash = window.location.hash.replace('#', '');
  return GAMES.some((game) => game.id === hash) ? (hash as GameId) : 'build';
};

export const App = () => {
  const [activeGameId, setActiveGameId] = useState<GameId>(() => gameFromHash());
  const activeGame = useMemo(
    () => GAMES.find((game) => game.id === activeGameId) ?? GAMES[0],
    [activeGameId],
  );

  useEffect(() => {
    window.history.replaceState(null, '', `#${activeGameId}`);
  }, [activeGameId]);

  useEffect(() => {
    const onHashChange = () => setActiveGameId(gameFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="min-h-screen">
      <header className="border-base-content/10 bg-base-100/78 sticky top-0 z-40 border-b backdrop-blur-xl">
        <div className="container mx-auto flex flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center justify-center gap-3 lg:justify-start">
            <img src="/icon.svg" alt="" className="h-9 w-9" />
            <div>
              <p className="text-primary m-0 text-sm font-black tracking-[0.28em] uppercase">
                Awesome Boredom
              </p>
              <p className="text-base-content/50 m-0 text-xs">
                Four curiosity machines, one desktop app
              </p>
            </div>
          </div>
          <nav aria-label="Boredom games" className="flex flex-wrap justify-center gap-2">
            {GAMES.map((game) => {
              const active = game.id === activeGameId;
              const GameIcon = GAME_ICONS[game.id];
              return (
                <button
                  type="button"
                  key={game.id}
                  onClick={() => setActiveGameId(game.id)}
                  aria-pressed={active}
                  className={`btn btn-sm rounded-full border font-bold tracking-wide ${
                    active
                      ? 'border-primary bg-primary text-primary-content shadow-primary/20 shadow-lg'
                      : 'border-base-content/15 bg-base-content/5 text-base-content/70 hover:border-primary/40 hover:text-primary'
                  }`}
                >
                  <GameIcon className="h-4 w-4" aria-hidden="true" />
                  {game.navLabel}
                </button>
              );
            })}
          </nav>
        </div>
      </header>
      <main>
        <BoredGame key={activeGame.id} {...activeGame} />
      </main>
    </div>
  );
};
