import * as React from 'react';
import { BookOpen, Calendar, FileText, Play } from '@/registry/qi/lib/icons';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/registry/qi/ui/dialog';
import { Search, type SearchItem, type SearchLayer } from '@/registry/qi/ui/search';
import { ALL_VIDEOS, COURSE_PDFS, IS_LOCAL_HOST } from '@/src/data/courseData';
import { DAY_PLANS } from '@/src/data/studyPlanData';
import { useStudy, type RouteId } from '@/src/context/StudyContext';

type SearchTarget =
  | { kind: 'route'; route: RouteId }
  | { kind: 'video'; videoId: string }
  | { kind: 'pdf'; url: string };

const BLOG_ENTRIES: { route: RouteId; label: string; description: string; keywords: string[] }[] = [
  {
    route: 'blog-ch1',
    label: '第 1 章 · 数学语言与五大证明法（Lecture 1）',
    description: '逻辑量词、直接证明、穷举法、逆否命题、数学归纳法、反证法 √2 无理数与英文模板',
    keywords: ['ch1', 'lecture 1', '证明', '归纳法', '反证法', '逆否', '穷举', 'sqrt2', 'proof', 'induction'],
  },
  {
    route: 'blog-ch2',
    label: '第 2 章 · 向量空间、基变换、线性算子与特征值（Lecture 2 + A1 Q1, Q4(1)）',
    description: '域、子空间、线性无关、基、换基矩阵 P、算子矩阵表示、复特征值、Assignment 1 Q1 与 Q4(1) 精解',
    keywords: ['ch2', 'lecture 2', '向量空间', '子空间', '基变换', '线性映射', '特征值', '特征向量', 'a1', 'q1', 'q4', 'basis', 'eigenvalue'],
  },
  {
    route: 'blog-ch3',
    label: '第 3 章 · 内积空间、正交投影、Gram–Schmidt 与最小二乘（Lecture 3 + A1 Q2, Q3, Q4(2)）',
    description: '范数、柯西不等式、内积公理、正交投影、单位正交基、Gram-Schmidt、正规方程与 A1 Q2/Q3/Q4(2) 精解',
    keywords: ['ch3', 'lecture 3', '内积', '范数', '投影', '正交', 'gram-schmidt', '最小二乘', '正规方程', 'a1', 'q2', 'q3', 'q4', 'least squares'],
  },
];

export function CommandSearch() {
  const { searchOpen, setSearchOpen, navigate, openVideoById } = useStudy();

  const { layers, targetMap } = React.useMemo(() => {
    const map = new Map<string, SearchTarget>();

    const blogItems: SearchItem[] = BLOG_ENTRIES.map((b) => {
      const id = `blog:${b.route}`;
      map.set(id, { kind: 'route', route: b.route });
      return {
        value: id,
        label: b.label,
        description: b.description,
        keywords: b.keywords,
      };
    });

    const videoItems: SearchItem[] = ALL_VIDEOS.map((v) => {
      const id = `vid:${v.id}`;
      map.set(id, { kind: 'video', videoId: v.id });
      return {
        value: id,
        label: `${v.code} · ${v.shortTitle}${v.clipped ? ' [精剪]' : ''}`,
        description: `${v.day} · ${v.durationStr} · ${v.note}`,
        keywords: [v.code, v.shortTitle, v.fullTitle, v.day, v.note, v.clipped ? '精剪' : ''],
      };
    });

    const pdfItems: SearchItem[] = COURSE_PDFS.map((p) => {
      const id = `pdf:${p.id}`;
      map.set(id, { kind: 'pdf', url: p.url });
      return {
        value: id,
        label: p.title,
        description: `${p.category} · ${p.relPath}`,
        keywords: [p.title, p.category, 'pdf', '课件', '作业'],
      };
    });

    const planItems: SearchItem[] = DAY_PLANS.map((d) => {
      const r = `plan-${d.id}` as RouteId;
      const id = `plan:${r}`;
      map.set(id, { kind: 'route', route: r });
      return {
        value: id,
        label: `${d.shortTitle} — ${d.title}`,
        description: `${d.coverage} · ${d.videoSummary}`,
        keywords: [d.shortTitle, d.title, d.coverage, d.dayFolder],
      };
    });

    const allLayers: SearchLayer[] = [
      { value: 'blog', label: '精讲博客', icon: <BookOpen className="size-4" />, items: blogItems },
      { value: 'videos', label: '视频索引', icon: <Play className="size-4" />, items: videoItems },
      ...(IS_LOCAL_HOST
        ? [{ value: 'pdfs', label: '课件 PDF', icon: <FileText className="size-4" />, items: pdfItems }]
        : []),
      { value: 'plan', label: '五天计划', icon: <Calendar className="size-4" />, items: planItems },
    ];

    return { layers: allLayers, targetMap: map };
  }, []);

  return (
    <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
      <DialogContent className="w-[min(36rem,calc(100%-2rem))] gap-3 p-4">
        <DialogTitle className="sr-only">搜索精讲博客、视频与课件</DialogTitle>
        <DialogDescription className="sr-only">
          输入关键词过滤精讲章节、76 部本地视频、21 份 PDF 与五天复习计划。
        </DialogDescription>
        <Search
          arrive
          tempo="quick"
          layersAfter={400}
          label="全局搜索"
          placeholder="搜索考点、例题、视频或课件（如：SVD、基变换、Gram-Schmidt、Q4）"
          empty="未找到匹配内容"
          layers={layers}
          className="w-full"
          onAction={(item) => {
            const target = targetMap.get(item.value);
            if (!target) return;
            setSearchOpen(false);
            if (target.kind === 'route') navigate(target.route);
            else if (target.kind === 'video') openVideoById(target.videoId);
            else if (target.kind === 'pdf') window.open(target.url, '_blank', 'noopener,noreferrer');
          }}
        />
        <p className="px-1 text-[11px] opacity-60">
          输入关键词实时过滤，按 Tab 自动补全，点击右侧液滴切换分类；Esc 关闭。
        </p>
      </DialogContent>
    </Dialog>
  );
}
