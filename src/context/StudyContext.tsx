import * as React from 'react';
import { ALL_VIDEOS, VIDEO_BY_CODE, VIDEO_BY_ID, type LocalVideo } from '@/src/data/courseData';
import { DAY_PLANS } from '@/src/data/studyPlanData';

export type ThemePreference = 'light' | 'dark' | 'system';
export type WorkspaceSpace = 'blog' | 'hw' | 'plan' | 'vault';

export type RouteId =
  | 'blog-index'
  | 'blog-ch1'
  | 'blog-ch2'
  | 'blog-ch3'
  | 'blog-ch4'
  | 'blog-ch5'
  | 'blog-ch6'
  | 'blog-ch7'
  | 'blog-ch8'
  | 'blog-ch9'
  | 'blog-ch10'
  | 'hw-index'
  | 'hw-1'
  | 'hw-2'
  | 'hw-3'
  | 'plan-overview'
  | 'plan-day1'
  | 'plan-day2'
  | 'plan-day3'
  | 'plan-day4'
  | 'plan-day5'
  | 'vault-playbook'
  | 'vault-catalog'
  | 'vault-pdfs'
  | 'vault-cheatsheet';

export function spaceOfRoute(route: RouteId): WorkspaceSpace {
  if (route.startsWith('blog-')) return 'blog';
  if (route.startsWith('hw-')) return 'hw';
  if (route.startsWith('plan-')) return 'plan';
  return 'vault';
}

export const SPACE_DEFAULT_ROUTE: Record<WorkspaceSpace, RouteId> = {
  blog: 'blog-index',
  hw: 'hw-index',
  plan: 'plan-overview',
  vault: 'vault-playbook',
};

const VALID_ROUTES = new Set<RouteId>([
  'blog-index',
  'blog-ch1',
  'blog-ch2',
  'blog-ch3',
  'blog-ch4',
  'blog-ch5',
  'blog-ch6',
  'blog-ch7',
  'blog-ch8',
  'blog-ch9',
  'blog-ch10',
  'hw-index',
  'hw-1',
  'hw-2',
  'hw-3',
  'plan-overview',
  'plan-day1',
  'plan-day2',
  'plan-day3',
  'plan-day4',
  'plan-day5',
  'vault-playbook',
  'vault-catalog',
  'vault-pdfs',
  'vault-cheatsheet',
]);

function readHashRoute(): RouteId {
  if (typeof window === 'undefined') return 'blog-index';
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0] as RouteId;
  return VALID_ROUTES.has(raw) ? raw : 'blog-index';
}

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota / private mode errors
  }
}

interface StudyContextValue {
  theme: ThemePreference;
  resolvedTheme: 'light' | 'dark';
  setTheme: (next: ThemePreference) => void;
  route: RouteId;
  space: WorkspaceSpace;
  navigate: (next: RouteId) => void;
  switchSpace: (space: WorkspaceSpace) => void;
  watchedIds: Set<string>;
  checkedIds: Set<string>;
  toggleCheck: (id: string) => void;
  markWatched: (videoId: string) => void;
  resetProgress: () => void;
  activeVideo: LocalVideo | null;
  playbackSpeed: number;
  setPlaybackSpeed: (rate: number) => void;
  openVideoById: (idOrCode: string) => void;
  closeVideo: () => void;
  stepVideo: (delta: -1 | 1) => void;
  canStepPrev: boolean;
  canStepNext: boolean;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  totalChecks: number;
}

const StudyContext = React.createContext<StudyContextValue | null>(null);

const TOTAL_CHECKS = DAY_PLANS.reduce((acc, d) => acc + d.checklist.length, 0);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<ThemePreference>(() =>
    loadJSON<ThemePreference>('air5023_qi_app_theme', 'light'),
  );
  const [systemDark, setSystemDark] = React.useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches,
  );
  const [route, setRoute] = React.useState<RouteId>(readHashRoute);
  const [watchedArr, setWatchedArr] = React.useState<string[]>(() =>
    loadJSON<string[]>('air5023_qi_app_watched', []),
  );
  const [checkedArr, setCheckedArr] = React.useState<string[]>(() =>
    loadJSON<string[]>('air5023_qi_app_checked', []),
  );
  const [playbackSpeed, setPlaybackSpeedState] = React.useState<number>(() =>
    loadJSON<number>('air5023_qi_app_speed', 1.5),
  );
  const [activeVideoId, setActiveVideoId] = React.useState<string | null>(null);
  const [searchOpen, setSearchOpen] = React.useState(false);

  const resolvedTheme: 'light' | 'dark' =
    theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  React.useLayoutEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-resolved-theme', resolvedTheme);
    saveJSON('air5023_qi_app_theme', theme);
  }, [theme, resolvedTheme]);

  React.useEffect(() => {
    const onHash = () => setRoute(readHashRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  React.useEffect(() => {
    const inset = document.querySelector('[data-slot="sidebar-inset"]');
    if (inset) inset.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = React.useCallback((next: RouteId) => {
    setRoute(next);
    if (window.location.hash !== `#/${next}`) {
      window.location.hash = `#/${next}`;
    }
    const inset = document.querySelector('[data-slot="sidebar-inset"]');
    if (inset) inset.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const switchSpace = React.useCallback(
    (sp: WorkspaceSpace) => {
      navigate(SPACE_DEFAULT_ROUTE[sp]);
    },
    [navigate],
  );

  const watchedIds = React.useMemo(() => new Set(watchedArr), [watchedArr]);
  const checkedIds = React.useMemo(() => new Set(checkedArr), [checkedArr]);

  const markWatched = React.useCallback((videoId: string) => {
    setWatchedArr((prev) => {
      if (prev.includes(videoId)) return prev;
      const next = [...prev, videoId];
      saveJSON('air5023_qi_app_watched', next);
      return next;
    });
  }, []);

  const toggleCheck = React.useCallback((id: string) => {
    setCheckedArr((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveJSON('air5023_qi_app_checked', next);
      return next;
    });
  }, []);

  const resetProgress = React.useCallback(() => {
    setWatchedArr([]);
    setCheckedArr([]);
    saveJSON('air5023_qi_app_watched', []);
    saveJSON('air5023_qi_app_checked', []);
  }, []);

  const setPlaybackSpeed = React.useCallback((rate: number) => {
    setPlaybackSpeedState(rate);
    saveJSON('air5023_qi_app_speed', rate);
  }, []);

  const openVideoById = React.useCallback(
    (idOrCode: string) => {
      const vid = VIDEO_BY_ID[idOrCode] ?? VIDEO_BY_CODE[idOrCode];
      if (!vid) return;
      setActiveVideoId(vid.id);
      markWatched(vid.id);
    },
    [markWatched],
  );

  const closeVideo = React.useCallback(() => setActiveVideoId(null), []);

  const activeIndex = activeVideoId ? ALL_VIDEOS.findIndex((v) => v.id === activeVideoId) : -1;
  const activeVideo = activeIndex >= 0 ? ALL_VIDEOS[activeIndex] : null;

  const stepVideo = React.useCallback(
    (delta: -1 | 1) => {
      if (activeIndex < 0) return;
      const nextIdx = activeIndex + delta;
      if (nextIdx >= 0 && nextIdx < ALL_VIDEOS.length) {
        const nextVid = ALL_VIDEOS[nextIdx];
        setActiveVideoId(nextVid.id);
        markWatched(nextVid.id);
      }
    },
    [activeIndex, markWatched],
  );

  const value = React.useMemo<StudyContextValue>(
    () => ({
      theme,
      resolvedTheme,
      setTheme: setThemeState,
      route,
      space: spaceOfRoute(route),
      navigate,
      switchSpace,
      watchedIds,
      checkedIds,
      toggleCheck,
      markWatched,
      resetProgress,
      activeVideo,
      playbackSpeed,
      setPlaybackSpeed,
      openVideoById,
      closeVideo,
      stepVideo,
      canStepPrev: activeIndex > 0,
      canStepNext: activeIndex >= 0 && activeIndex < ALL_VIDEOS.length - 1,
      searchOpen,
      setSearchOpen,
      totalChecks: TOTAL_CHECKS,
    }),
    [
      theme,
      resolvedTheme,
      route,
      navigate,
      switchSpace,
      watchedIds,
      checkedIds,
      toggleCheck,
      markWatched,
      resetProgress,
      activeVideo,
      playbackSpeed,
      setPlaybackSpeed,
      openVideoById,
      closeVideo,
      stepVideo,
      activeIndex,
      searchOpen,
    ],
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const ctx = React.useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used inside StudyProvider');
  return ctx;
}
