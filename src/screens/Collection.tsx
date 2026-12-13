import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Egg, Heart, Hourglass, Plus, Search } from 'lucide-react';
import { useAppState } from '../state/AppContext';
import { petPhase } from '../services/store';
import { EggArt, PetImage, RARITY_COLORS, RARITY_LABELS } from '../components/art';
import { Card, Chip, EmptyState, Segmented } from '../components/ui';
import { RARITIES, type Pet } from '../types';
import { cn } from '../lib/cn';
import { formatEggCountdown } from '../lib/eggCountdown';

type Filter = 'eggs' | 'pets' | 'missing' | 'favorite';

const FILTERS: Array<{ value: Filter; label: string }> = [
  { value: 'eggs', label: 'Яйца' },
  { value: 'pets', label: 'Питомцы' },
  { value: 'missing', label: 'Не найдены' },
  { value: 'favorite', label: 'Избранное' },
];

const STATUS_LABELS = {
  unknown: 'Не найден',
  egg: 'Яйцо ждёт',
  owned: 'Есть у меня',
};

/** Яйцо существа: затемнённое, если существо ещё не найдено */
export function EggImage({ pet, size = 96, dark = false }: { pet: Pet; size?: number; dark?: boolean }) {
  return (
    <div style={dark ? { filter: 'brightness(0.32) saturate(0.45)' } : undefined}>
      <EggArt rarity={pet.rarity} seed={pet.artSeed} seasonalId={pet.id} size={size} />
    </div>
  );
}

/** Единый питомник: энциклопедические существа, вариации из яиц и свои питомцы */
export default function Collection() {
  const state = useAppState();
  const [filter, setFilter] = useState<Filter>('pets');
  const [query, setQuery] = useState('');
  const [, refreshClock] = useState(0);

  // Особые питомцы (Сова дяди Ярика) закреплены первыми, дальше — по редкости;
  // внутри одной редкости порядок появления
  const list = useMemo(() => {
    const sortKey = (p: Pet) => (p.special ? -1 : RARITIES.indexOf(p.rarity));
    return [...state.pets].sort((a, b) => sortKey(a) - sortKey(b));
  }, [state.pets]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter((p) => {
      const phase = petPhase(p, state.collection[p.id]);
      if (filter === 'pets' && phase !== 'owned') return false;
      if (filter === 'eggs' && phase !== 'egg' && phase !== 'growing') return false;
      if (filter === 'missing' && phase !== 'unknown') return false;
      if (filter === 'favorite' && !state.collection[p.id]?.favorite) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [list, state.collection, filter, query]);

  const hasGrowingEggs = filtered.some((pet) => petPhase(pet, state.collection[pet.id]) === 'growing');
  useEffect(() => {
    if (!hasGrowingEggs) return;
    const timer = window.setInterval(() => refreshClock((tick) => tick + 1), 1000);
    return () => window.clearInterval(timer);
  }, [hasGrowingEggs]);

  const now = Date.now();
  const ownedTotal = state.pets.filter((p) => petPhase(p, state.collection[p.id]) === 'owned').length;

  return (
    <div className="flex-1 overflow-y-auto bg-mist pb-4">
      <header className="rounded-b-[2rem] bg-gradient-to-b from-night to-[#35285E] px-4 pb-5 pt-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black">Питомцы</h1>
            <p className="mt-0.5 text-sm font-bold text-white/60">Питомник Сони: яйца и питомцы</p>
          </div>
          <Link
            to="/collection/new"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sun text-night shadow-card active:scale-95"
            aria-label="Добавить своего питомца"
          >
            <Plus size={20} />
          </Link>
        </div>

        <div className="mt-4 rounded-2xl bg-white/10 p-3 text-center backdrop-blur">
          <p className="text-2xl font-black text-sun">{ownedTotal}</p>
          <p className="text-[11px] font-bold uppercase tracking-wide text-white/60">
            {ownedTotal === 1 ? 'питомец' : ownedTotal >= 2 && ownedTotal <= 4 ? 'питомца' : 'питомцев'} у Сони
          </p>
        </div>

        <div className="relative mt-3">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Найти питомца по имени…"
            className="w-full rounded-2xl bg-white py-2.5 pl-10 pr-3 text-sm font-semibold text-ink outline-none placeholder:text-ink/40"
          />
        </div>
      </header>

      <main className="px-4">
        <Segmented className="mt-4" options={FILTERS} value={filter} onChange={setFilter} />

        {filtered.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              art={<Egg size={64} className="text-grape" />}
              title="Пока пусто"
              text={
                filter === 'eggs'
                  ? 'Купи яйцо в магазине — оно появится здесь!'
                  : filter === 'missing'
                    ? 'Все существа найдены! Новые скоро появятся.'
                    : filter === 'favorite'
                      ? 'Нажми на сердечко у питомца — и он попадёт сюда.'
                      : 'Вырасти яйцо или добавь своего питомца!'
              }
              action={
                filter === 'eggs' || filter === 'missing' ? (
                  <Link to="/shop" className="rounded-2xl bg-grape px-4 py-2 text-sm font-black text-white">
                    К магазину
                  </Link>
                ) : undefined
              }
            />
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {filtered.map((p) => (
              <PetCard key={p.id} pet={p} now={now} />
            ))}
            <Link
              to="/collection/new"
              className="flex min-h-[210px] flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-grape/40 bg-white/50 p-4 text-center transition active:scale-[0.97]"
              aria-hidden={filter !== 'pets'}
              style={filter !== 'pets' ? { display: 'none' } : undefined}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-grape/10 text-grape">
                <Plus size={30} />
              </span>
              <p className="text-sm font-black leading-tight text-grape">Завести своего питомца</p>
              <p className="text-[11px] font-semibold text-ink/40">Сфотографируй или придумай</p>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

function PetCard({ pet, now }: { pet: Pet; now: number }) {
  const state = useAppState();
  const entry = state.collection[pet.id];
  const phase = petPhase(pet, entry);
  const rc = RARITY_COLORS[pet.rarity];

  return (
    <Link to={`/collection/${pet.id}`} className="block transition active:scale-[0.97]">
      <Card className="overflow-hidden">
        <div
          className="relative flex h-[108px] items-center justify-center"
          style={{ background: `linear-gradient(180deg, ${rc.soft}, #fff)` }}
        >
          {entry?.favorite && <Heart size={16} className="absolute right-2.5 top-2.5 fill-rosa text-rosa" />}
          {phase === 'unknown' && <EggImage pet={pet} size={88} dark />}
          {(phase === 'egg' || phase === 'growing') && <EggImage pet={pet} size={88} />}
          {phase === 'owned' && <PetImage pet={pet} size={88} />}
        </div>
        <div className="p-3">
          <p className="truncate text-sm font-black text-ink">
            {phase === 'owned' ? pet.name : phase === 'unknown' ? 'Неизвестное существо' : 'Секретное яйцо'}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-1">
            <Chip className={cn('border', rc.soft, rc.text)} style={{ borderColor: rc.ring }}>
              {RARITY_LABELS[pet.rarity]}
            </Chip>
          </div>
          {phase === 'growing' ? (
            <div className="mt-2 rounded-xl bg-sky/15 px-2 py-1.5" role="timer" aria-label="До вылупления">
              <p className="flex items-center gap-1 text-[11px] font-bold text-ink/70">
                <Hourglass size={12} className="shrink-0" aria-hidden="true" /> До вылупления
              </p>
              <p className="mt-0.5 text-xs font-black tabular-nums text-grape">
                {formatEggCountdown(Date.parse(entry?.hatchAt ?? '') - now)}
              </p>
            </div>
          ) : (
            <p className={cn('mt-1.5 text-[11px] font-bold', phase === 'owned' ? 'text-green-600' : phase === 'unknown' ? 'text-ink/40' : 'text-sky')}>
              {STATUS_LABELS[phase]}
            </p>
          )}
        </div>
      </Card>
    </Link>
  );
}
