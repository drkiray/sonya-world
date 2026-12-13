import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PawPrint, ScrollText, Sparkles } from 'lucide-react';
import { useAppState, useUi } from '../state/AppContext';
import { ChildAvatar, EggArt, IslandHero, PetImage } from '../components/art';
import { CoinChip } from '../components/StatusChips';
import { Button, Card, Chip, Modal, ProgressBar, SectionTitle } from '../components/ui';
import { activateWinter, EGG_XP, xpProgress } from '../services/store';

export default function Home() {
  const state = useAppState();
  const { toast } = useUi();
  const [showLevelHint, setShowLevelHint] = useState(false);
  const [winterAnnouncement, setWinterAnnouncement] = useState('');
  const welcomeHeading = useRef<HTMLHeadingElement>(null);
  const { profile, pets, collection, quests, submissions, achievements } = state;

  const catalogPets = pets.filter((p) => p.source === 'catalog');
  const owned = pets.filter((p) => collection[p.id]?.status === 'owned');
  const ownedCatalog = catalogPets.filter((p) => collection[p.id]?.status === 'owned');
  const progressPct = catalogPets.length ? Math.round((ownedCatalog.length / catalogPets.length) * 100) : 0;

  const activeQuest = quests.find((q) => q.enabled && !submissions.some((s) => s.questId === q.id && s.status === 'pending'));
  const pendingCount = submissions.filter((s) => s.status === 'pending').length;
  const lastAchievements = achievements.slice(-3).reverse();
  const xp = xpProgress(profile);
  const featuredPet = owned[0] ?? pets[0];

  async function wakeSnowman() {
    try {
      await activateWinter();
      const message = 'Зимний праздник начался! Загляни в задания и магазин.';
      setWinterAnnouncement(message);
      welcomeHeading.current?.focus();
      toast(message, 'success');
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Не получилось начать зимний праздник', 'error');
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-mist pb-4">
      <p className="sr-only" role="status">{winterAnnouncement}</p>
      {/* Шапка */}
      <header className="rounded-b-[2rem] bg-gradient-to-b from-night to-[#35285E] px-4 pb-6 pt-5 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ChildAvatar photo={profile.avatarPhoto} seed={profile.avatarSeed} size={48} />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-sun">Мир Сонечки</p>
              <h1 ref={welcomeHeading} tabIndex={-1} className="text-xl font-black leading-tight">Привет, {profile.childName}!</h1>
            </div>
          </div>
          <CoinChip />
        </div>

        {/* Игровой остров */}
        <div className="mt-4 overflow-hidden rounded-3xl shadow-pop">
          <IslandHero winter={Boolean(profile.winterUnlockedAt)} onWinterActivate={wakeSnowman} />
        </div>

        {/* Уровень и баланс */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button onClick={() => setShowLevelHint(true)} className="rounded-2xl bg-white/10 p-3 text-left backdrop-blur active:bg-white/20">
            <p className="text-[11px] font-bold uppercase tracking-wide text-white/60">Уровень коллекционера</p>
            <p className="text-2xl font-black text-sun">{profile.level}</p>
            <ProgressBar value={xp.intoLevel} max={xp.needed} className="mt-1.5 h-2 bg-white/15" gradient={false} />
            <p className="mt-1 text-[11px] font-bold text-white/60">{xp.intoLevel}/{xp.needed} опыта · нажми, чтобы узнать больше</p>
          </button>
          <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 backdrop-blur">
            {featuredPet &&
              (owned.length > 0 ? (
                <PetImage pet={featuredPet} size={56} className="animate-floaty shrink-0" />
              ) : (
                <div className="animate-floaty shrink-0" style={{ filter: 'brightness(0.35) saturate(0.5)' }}>
                  <EggArt rarity={featuredPet.rarity} seed={featuredPet.artSeed} seasonalId={featuredPet.id} size={56} />
                </div>
              ))}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-white/60">Питомцы</p>
              <p className="text-2xl font-black text-white">{owned.length}</p>
              <Chip className="mt-1 bg-sun/20 text-sun">у Сони</Chip>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4">
        {/* Прогресс питомника */}
        <SectionTitle
          action={
            <Link to="/collection" className="flex items-center gap-1 text-sm font-bold text-grape">
              Открыть <ArrowRight size={15} />
            </Link>
          }
        >
          Прогресс питомника
        </SectionTitle>
        <Card className="p-4">
          <p className="text-sm font-bold text-ink/70">
            У Сони уже <span className="font-black text-grape">{owned.length} {petWord(owned.length)}</span>!
          </p>
          <p className="mt-1 text-xs font-semibold text-ink/50">
            Купи яйцо в магазине, вырасти его — и питомцев станет больше. А ещё можно завести своего!
          </p>
        </Card>

        {/* Активное задание */}
        <SectionTitle
          action={
            <Link to="/quests" className="flex items-center gap-1 text-sm font-bold text-grape">
              Все задания <ArrowRight size={15} />
            </Link>
          }
        >
          Задание дня
        </SectionTitle>
        {activeQuest ? (
          <Card className="flex items-center gap-3 p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-grape/10">
              <ScrollText className="text-grape" size={24} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-black text-ink">{activeQuest.title}</p>
              <p className="truncate text-xs font-semibold text-ink/50">{activeQuest.description}</p>
            </div>
            <Chip className="bg-sun/25 text-[#8A6100]">+{activeQuest.rewardCoins}</Chip>
          </Card>
        ) : (
          <Card className="p-4 text-center text-sm font-bold text-ink/50">
            Все задания уже выполнены или ждут проверки у мамы. Загляни позже!
          </Card>
        )}
        {pendingCount > 0 && (
          <p className="mt-2 flex items-center gap-1.5 px-1 text-xs font-bold text-grape">
            <Sparkles size={14} /> {pendingCount === 1 ? 'Одно задание ждёт проверки у мамы' : `Заданий на проверке у мамы: ${pendingCount}`}
          </p>
        )}

        {/* Последние достижения */}
        <SectionTitle
          action={
            <Link to="/profile" className="flex items-center gap-1 text-sm font-bold text-grape">
              Все <ArrowRight size={15} />
            </Link>
          }
        >
          Достижения
        </SectionTitle>
        {lastAchievements.length === 0 ? (
          <Card className="p-4 text-sm font-semibold text-ink/50">
            Выполняй задания и собирай питомцев — достижения найдут тебя сами!
          </Card>
        ) : (
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {lastAchievements.map((a) => (
              <Card key={a.achievementId} className="flex shrink-0 items-center gap-2 px-3 py-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sun to-rosa">
                  <Sparkles size={15} className="text-white" />
                </span>
                <span className="text-xs font-black text-ink">{achievementsLabel(a.achievementId)}</span>
              </Card>
            ))}
          </div>
        )}

        <Link to="/collection" className="mt-6 block">
          <Button size="lg" className="w-full">
            <PawPrint size={20} /> Мои питомцы
          </Button>
        </Link>
      </main>

      <Modal open={showLevelHint} onClose={() => setShowLevelHint(false)} title="Как растёт уровень?">
        <p className="text-sm font-semibold text-ink/70">
          Соня получает опыт за каждое вылупившееся яйцо! Чем реже существо, тем больше опыта:
        </p>
        <div className="mt-3 grid grid-cols-2 gap-1.5 text-xs font-bold">
          {(['Обычная', 'Необычная', 'Редкая', 'Эпическая', 'Легендарная', 'Мифическая', 'Космическая', 'Секретная', 'Вечная', 'Божественная'] as const).map((r) => (
            <div key={r} className="flex items-center justify-between rounded-xl bg-mist px-2.5 py-1.5">
              <span className="text-ink/60">{r}</span>
              <span className="text-grape">+{EGG_XP[r]}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs font-semibold text-ink/50">
          Ещё опыт дают выполненные задания. Уровни растут бесконечно — каждый следующий требует чуть больше опыта!
        </p>
      </Modal>
    </div>
  );
}

function petWord(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'питомец';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'питомца';
  return 'питомцев';
}

function achievementsLabel(id: string): string {
  const map: Record<string, string> = {
    'first-egg': 'Первое яйцо',
    'first-pet': 'Первый питомец',
    'collector-10': 'Коллекционер 10',
    'collector-25': 'Коллекционер 25',
    'first-rare': 'Первый редкий',
    'first-quest': 'Первое задание',
    'quest-5': '5 заданий',
    'quest-10': '10 заданий',
    'streak-7': 'Серия 7 дней',
  };
  return map[id] ?? id;
}
