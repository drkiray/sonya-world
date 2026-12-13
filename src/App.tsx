import { Suspense, lazy, type CSSProperties } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { OwlInbox } from './components/OwlInbox';
import { ErrorBoundary } from './components/ErrorBoundary';
import PetDetail from './screens/PetDetail';
import { useAppState } from './state/AppContext';
import './styles/winter-theme.css';

const Home = lazy(() => import('./screens/Home'));
const Collection = lazy(() => import('./screens/Collection'));
const AddPet = lazy(() => import('./screens/AddPet'));
const Quests = lazy(() => import('./screens/Quests'));
const Shop = lazy(() => import('./screens/Shop'));
const Profile = lazy(() => import('./screens/Profile'));
const Parent = lazy(() => import('./screens/parent/Parent'));

function Splash() {
  return (
    <div className="flex h-full items-center justify-center bg-night">
      <div className="animate-floaty text-center">
        <img src="./icons/icon.svg" alt="Мир Сонечки" className="mx-auto h-24 w-24" />
        <p className="mt-3 text-xl font-black text-white">Мир Сонечки</p>
        <p className="text-sm font-bold text-white/50">Открываем портал…</p>
      </div>
    </div>
  );
}

const snowflakes = Array.from({ length: 22 }, (_, index) => {
  const duration = 8 + (index * 7) % 12;
  return {
    left: `${(index * 31 + 4) % 98}%`,
    animationDuration: `${duration}s`,
    animationDelay: `-${(index * 2.37) % duration}s`,
    '--flake-size': `${3 + (index * 3) % 5}px`,
  } as CSSProperties;
});

function WinterSnow() {
  return (
    <div className="winter-snow" aria-hidden="true">
      {snowflakes.map((style, index) => <span key={index} style={style} />)}
    </div>
  );
}

export default function App() {
  const state = useAppState();
  const location = useLocation();
  if (!state.ready) return <div className="app-shell"><Splash /></div>;

  const isParent = location.pathname.startsWith('/parent');
  const winter = Boolean(state.profile.winterUnlockedAt);

  return (
    <div className={winter ? 'app-shell winter-theme' : 'app-shell'}>
      {winter && <WinterSnow />}
      <ErrorBoundary route={location.pathname}>
        <Suspense
          fallback={
            <div className="flex flex-1 items-center justify-center bg-mist">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-grape border-t-transparent" />
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/collection/new" element={<AddPet />} />
            <Route path="/collection/:id" element={<PetDetail />} />
            <Route path="/quests" element={<Quests />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/parent/*" element={<Parent />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
      {!isParent && <BottomNav />}
      {!isParent && <OwlInbox />}
    </div>
  );
}
