import * as React from 'react';
import { AppShell } from '@/src/components/AppShell';
import { StudyProvider, useStudy } from '@/src/context/StudyContext';
import { BlogIndexPage } from '@/src/pages/blog/BlogIndexPage';
import { Chapter1Blog } from '@/src/pages/blog/Chapter1Blog';
import { Chapter2Blog } from '@/src/pages/blog/Chapter2Blog';
import { Chapter3Blog } from '@/src/pages/blog/Chapter3Blog';
import { PlanDayPage, PlanOverviewPage } from '@/src/pages/StudyPlanPages';
import { VaultCatalogPage, VaultCheatSheetPage, VaultPdfsPage, VaultPlaybookPage } from '@/src/pages/VaultPages';
import { HomeworkIndexPage } from '@/src/pages/homework/HomeworkIndexPage';

const Homework1Page = React.lazy(() =>
  import('@/src/pages/homework/Homework1Page').then((m) => ({ default: m.Homework1Page })),
);
const Homework2Page = React.lazy(() =>
  import('@/src/pages/homework/Homework2Page').then((m) => ({ default: m.Homework2Page })),
);
const Homework3Page = React.lazy(() =>
  import('@/src/pages/homework/Homework3Page').then((m) => ({ default: m.Homework3Page })),
);

const Chapter4Blog = React.lazy(() =>
  import('@/src/pages/blog/Chapter4Blog').then((m) => ({ default: m.Chapter4Blog })),
);
const Chapter5Blog = React.lazy(() =>
  import('@/src/pages/blog/Chapter5Blog').then((m) => ({ default: m.Chapter5Blog })),
);
const Chapter6Blog = React.lazy(() =>
  import('@/src/pages/blog/Chapter6Blog').then((m) => ({ default: m.Chapter6Blog })),
);
const Chapter7Blog = React.lazy(() =>
  import('@/src/pages/blog/Chapter7Blog').then((m) => ({ default: m.Chapter7Blog })),
);
const Chapter8Blog = React.lazy(() =>
  import('@/src/pages/blog/Chapter8Blog').then((m) => ({ default: m.Chapter8Blog })),
);
const Chapter9Blog = React.lazy(() =>
  import('@/src/pages/blog/Chapter9Blog').then((m) => ({ default: m.Chapter9Blog })),
);
const Chapter10Blog = React.lazy(() =>
  import('@/src/pages/blog/Chapter10Blog').then((m) => ({ default: m.Chapter10Blog })),
);

function ChapterFallback() {
  return (
    <div className="qi-blog-prose flex flex-col gap-4 py-12">
      <div className="h-6 w-40 animate-pulse rounded-full bg-(--qi-wash-strong)" />
      <div className="h-10 w-3/4 animate-pulse rounded-2xl bg-(--qi-wash-strong)" />
      <div className="h-24 w-full animate-pulse rounded-2xl bg-(--qi-wash)" />
    </div>
  );
}

function ActivePage() {
  const { route } = useStudy();
  switch (route) {
    case 'blog-index':
      return <BlogIndexPage />;
    case 'blog-ch1':
      return <Chapter1Blog />;
    case 'blog-ch2':
      return <Chapter2Blog />;
    case 'blog-ch3':
      return <Chapter3Blog />;
    case 'blog-ch4':
      return <Chapter4Blog />;
    case 'blog-ch5':
      return <Chapter5Blog />;
    case 'blog-ch6':
      return <Chapter6Blog />;
    case 'blog-ch7':
      return <Chapter7Blog />;
    case 'blog-ch8':
      return <Chapter8Blog />;
    case 'blog-ch9':
      return <Chapter9Blog />;
    case 'blog-ch10':
      return <Chapter10Blog />;
    case 'hw-index':
      return <HomeworkIndexPage />;
    case 'hw-1':
      return <Homework1Page />;
    case 'hw-2':
      return <Homework2Page />;
    case 'hw-3':
      return <Homework3Page />;
    case 'plan-overview':
      return <PlanOverviewPage />;
    case 'plan-day1':
      return <PlanDayPage dayId="day1" />;
    case 'plan-day2':
      return <PlanDayPage dayId="day2" />;
    case 'plan-day3':
      return <PlanDayPage dayId="day3" />;
    case 'plan-day4':
      return <PlanDayPage dayId="day4" />;
    case 'plan-day5':
      return <PlanDayPage dayId="day5" />;
    case 'vault-playbook':
      return <VaultPlaybookPage />;
    case 'vault-catalog':
      return <VaultCatalogPage />;
    case 'vault-pdfs':
      return <VaultPdfsPage />;
    case 'vault-cheatsheet':
      return <VaultCheatSheetPage />;
  }
}

export function App() {
  return (
    <StudyProvider>
      <AppShell>
        <React.Suspense fallback={<ChapterFallback />}>
          <ActivePage />
        </React.Suspense>
      </AppShell>
    </StudyProvider>
  );
}

export default App;
