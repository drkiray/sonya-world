import { Component, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
  route: string;
}

interface State {
  error: Error | null;
  refreshing: boolean;
}

function retryMissingScreen(error: Error, route: string): boolean {
  if (!/dynamically imported module|importing a module script failed|unable to preload css|loading chunk .* failed/i.test(error.message)) return false;
  try {
    const key = 'sonya-screen-auto-refresh';
    const attempt = `${import.meta.url}:${route}`;
    if (sessionStorage.getItem(key) === attempt) return false;
    sessionStorage.setItem(key, attempt);
    return true;
  } catch {
    return false;
  }
}

/** Give an installed app time to switch to the new build before reloading. */
async function checkForUpdate(): Promise<void> {
  const workers = navigator.serviceWorker;
  if (!workers || !navigator.onLine) return;

  let finish!: () => void;
  const changed = new Promise<void>((resolve) => { finish = resolve; });
  workers.addEventListener('controllerchange', finish, { once: true });
  const timeout = window.setTimeout(finish, 4000);

  try {
    await Promise.race([changed, (async () => {
      const registration = await workers.getRegistration();
      if (!registration) return;
      if (!registration.waiting && !registration.installing) await registration.update();
      registration.waiting?.postMessage({ type: 'SKIP_WAITING' });
      if (registration.waiting || registration.installing) await changed;
    })()]);
  } catch {
    // The cached app may still be usable when the update check fails.
  } finally {
    window.clearTimeout(timeout);
    workers.removeEventListener('controllerchange', finish);
  }
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null, refreshing: false };
  private refreshAttempt = 0;

  static getDerivedStateFromError(error: Error): Pick<State, 'error'> {
    return { error };
  }

  componentDidCatch(error: Error): void {
    console.error('Ошибка приложения:', error);
    if (retryMissingScreen(error, this.props.route)) void this.refresh();
  }

  componentDidUpdate(previous: Props, previousState: State): void {
    if (previous.route !== this.props.route) {
      if (previousState.error) {
        this.refreshAttempt += 1;
        this.setState({ error: null, refreshing: false });
      }
    }
  }

  componentWillUnmount(): void {
    this.refreshAttempt += 1;
  }

  private get returnPath() {
    const { route } = this.props;
    return route === '/' || route.startsWith('/collection/') ? '/collection' : '/';
  }

  private async refresh(returnToSafety = false) {
    const attempt = ++this.refreshAttempt;
    const returnPath = this.returnPath;
    this.setState({ refreshing: true });
    await checkForUpdate();
    if (attempt !== this.refreshAttempt) return;
    if (returnToSafety) {
      const url = new URL(window.location.href);
      url.hash = returnPath;
      window.history.replaceState(window.history.state, '', url);
    }
    window.location.reload();
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-night p-8 text-center text-white">
        <img src="./icons/icon.svg" alt="Мир Сонечки" className="h-20 w-20 animate-floaty" />
        <p className="text-lg font-black" role="alert">Ой, что-то пошло не так</p>
        <p className="text-sm font-semibold text-white/60">
          Этот экран не открылся. Можно вернуться в игру или проверить обновление.
        </p>
        <button
          type="button"
          onClick={() => void this.refresh(true)}
          disabled={this.state.refreshing}
          className="rounded-2xl bg-sun px-6 py-3 font-black text-night active:scale-95 disabled:opacity-70"
        >
          {this.state.refreshing ? 'Проверяем обновление…' : 'Обновить'}
        </button>
        <Link replace to={this.returnPath} className="rounded-2xl bg-white/15 px-6 py-3 font-black text-white active:scale-95">
          {this.returnPath === '/collection' ? 'В питомник' : 'На главную'}
        </Link>
      </div>
    );
  }
}
