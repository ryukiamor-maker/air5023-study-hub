import * as React from 'react';
import { AppShell } from '@/src/components/AppShell';
import { StudyProvider, useStudy } from '@/src/context/StudyContext';
import { BlogIndexPage } from '@/src/pages/blog/BlogIndexPage';
import { Chapter1Blog } from '@/src/pages/blog/Chapter1Blog';
import { Chapter2Blog } from '@/src/pages/blog/Chapter2Blog';
import { Chapter3Blog } from '@/src/pages/blog/Chapter3Blog';
import { PlanDayPage, PlanOverviewPage } from '@/src/pages/StudyPlanPages';
import { VaultCatalogPage, VaultCheatSheetPage, VaultPdfsPage } from '@/src/pages/VaultPages';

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
        <ActivePage />
      </AppShell>
    </StudyProvider>
  );
}

export default App;
