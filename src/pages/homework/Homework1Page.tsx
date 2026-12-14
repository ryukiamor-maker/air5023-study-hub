import { useEffect, useState } from 'react';
import { BlogArticleShell, BlogSection } from '@/src/components/BlogPrimitives';
import { ArrowUp, ChevronDown } from '@/registry/qi/lib/icons';
import { Extra, Table, M, t } from './hw1/Lesson';
import { Q1, Q2, Q3 } from './hw1/VectorLessons';
import { Q4 } from './hw1/RobotLesson';
import { Q5 } from './hw1/SvdLesson';
import './hw1/lesson.css';

const topics = [
  {
    title: '线性映射与换基',
    pts: 10,
    focus: '从三个向量里选两个，再用 F 描述 G。',
    labels: ['选基', '换基'],
    Body: Q1,
  },
  {
    title: '正交、投影与单位化',
    pts: 15,
    focus: '用点积判断垂直，分清投影和长度。',
    labels: ['正交求参', '正交投影', '单位向量'],
    Body: Q2,
  },
  {
    title: '标准正交基与正交矩阵',
    pts: 15,
    focus: '算三个 1、三个 0，接着求坐标和逆。',
    labels: ['六项验证', '坐标展开', '正交矩阵'],
    Body: Q3,
  },
  {
    title: '机器人坐标与最小二乘',
    pts: 20,
    focus: '先看坐标从哪来，再选旋转或数据拟合。',
    labels: ['旋转与换基', '最小二乘'],
    Body: Q4,
  },
  {
    title: '特征向量与奇异值分解',
    pts: 40,
    focus: '先算小矩阵，最后练习用英语解释应用。',
    labels: ['特征对', '奇异值', '两种 SVD', '正定与谱分解', '应用简答'],
    Body: Q5,
  },
];
function jump(id: string, save = true) {
  if (save) history.replaceState(history.state, '', id === 'start' ? '#/hw-1' : `#/hw-1?q=${id}`);
  const target = document.getElementById('hw1-' + id);
  if (id === 'start') (document.querySelector('[data-slot="sidebar-inset"]') ?? window).scrollTo({ top: 0 });
  else target?.scrollIntoView({ block: 'start' });
  if (target) {
    const heading = target.querySelector<HTMLElement>('h2, h3, strong') ?? target;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}
function Navigator() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const inset = document.querySelector('[data-slot="sidebar-inset"]') ?? window;
    const sections = topics.map((_, i) => document.getElementById('hw1-q' + (i + 1)));
    function update() {
      setCurrent(sections.filter((node) => node && node.getBoundingClientRect().top <= 152).length);
    }
    // Deep links may land here before the lazy chapter or web fonts finish loading.
    let frame = 0;
    function locate() {
      cancelAnimationFrame(frame);
      const key = new URLSearchParams(window.location.hash.split('?')[1]).get('q');
      if (key) frame = requestAnimationFrame(() => jump(key, false));
    }
    locate();
    window.addEventListener('hashchange', locate);
    update();
    inset.addEventListener('scroll', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', locate);
      inset.removeEventListener('scroll', update);
    };
  }, []);
  return (
    <nav
      aria-label="作业一题号导航"
      className="qi-blog-prose sticky top-14 z-10 flex items-center gap-0.5 border-b border-border bg-background/95 py-2 backdrop-blur-md sm:gap-2"
    >
      {topics.map((item, i) => (
        <button
          key={item.title}
          type="button"
          title={item.title}
          aria-current={current === i + 1 ? 'location' : undefined}
          onClick={() => jump('q' + (i + 1))}
          className="rounded-lg px-2 py-2 font-mono text-xs font-medium text-muted-foreground hover:bg-(--qi-wash) aria-[current=location]:bg-(--qi-solid) aria-[current=location]:text-(--qi-solid-ink) sm:px-3"
        >
          Q{i + 1}
        </button>
      ))}
      <label className="relative ml-auto flex items-center gap-1 rounded-lg bg-(--qi-wash) px-2 py-2 text-xs font-medium">
        小问
        <ChevronDown aria-hidden className="size-3.5" />
        <select
          aria-label="跳到小问或复盘"
          className="absolute inset-0 w-full cursor-pointer opacity-0"
          value=""
          onChange={(e) => jump(e.target.value)}
        >
          <option value="" disabled>
            选择小问或复盘
          </option>
          {topics.map(({ title, labels }, i) => (
            <optgroup key={title} label={title}>
              {labels.map((label, j) => (
                <option key={label} value={`Q${i + 1}(${j + 1})`}>
                  Q{i + 1}({j + 1}) · {label}
                </option>
              ))}
              <option value={`review-${i + 1}`}>Q{i + 1} · 复盘与自检</option>
            </optgroup>
          ))}
        </select>
      </label>
      <button
        type="button"
        className="rounded-lg p-2 hover:bg-(--qi-wash)"
        aria-label="返回作业一导读"
        onClick={() => jump('start')}
      >
        <ArrowUp className="size-4" aria-hidden />
      </button>
    </nav>
  );
}

export function Homework1Page() {
  return (
    <BlogArticleShell
      chapterBadge="ASSIGNMENT 1 · 100 PTS"
      title="作业一 · 从向量到奇异值分解"
      subtitle="按 Q1 到 Q5 顺序学。每次只补一小问要用的概念，紧接着对照英文题干和中文翻译动手算。每道大题最后有复盘和可跳过的自检。"
      sourcePdfs={[{ id: 'Assignment 1', label: 'Assignment 1 原题 PDF' }]}
      prevChapter={{ route: 'hw-index', label: '返回作业总览' }}
      nextChapter={{ route: 'hw-2', label: 'Assignment 2 精解' }}
    >
      <div className="hw1 flex min-w-0 flex-col gap-8">
        <div id="hw1-start" className="qi-blog-prose">
          <div className="mb-3 flex items-center justify-between gap-3 text-sm">
            <strong>学习顺序</strong>
            <span className="text-xs text-muted-foreground">15 小问 · 点题目直达</span>
          </div>
          <div className="divide-y divide-border rounded-2xl bg-card px-4 shade-2 sm:px-5">
            {topics.map(({ title, pts, focus }, i) => (
              <button
                type="button"
                key={title}
                onClick={() => jump('q' + (i + 1))}
                className="group flex w-full items-baseline gap-3 py-3.5 text-left sm:gap-5"
              >
                <span className="font-mono text-xs text-muted-foreground">Q{i + 1}</span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="text-[15px] font-medium group-hover:underline">{title}</span>
                  <span className="text-small leading-relaxed text-muted-foreground">{focus}</span>
                </span>
                <span className="font-mono text-xs text-muted-foreground">{pts} pts</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-small leading-relaxed text-muted-foreground">
            考前用「小问」跳到题目或复盘。Lecture 页码看课件页脚，计算器用中文版 fx-999CN CW
            II。讲解图可点开放大。
          </p>
        </div>
        <Extra title="考前速查 · 英文关键词和第一步">
          <Table
            head={['题号', '看到什么', '先写什么']}
            rows={[
              ['Q1', 'with respect to F', <M>{t`[v_1\ v_2][g_i]_F=g_i`}</M>],
              ['Q2', 'projection onto v', <M>{t`\frac{u\cdot v}{v\cdot v}v`}</M>],
              ['Q3', 'orthonormal basis', <M>{t`\|u_i\|=1,\ u_i\perp u_j\ (i\ne j)`}</M>],
              ['Q4', 'robot to world', '将机器人两根轴的世界坐标按列放'],
              ['Q4', 'least squares', <M>{t`A^TA\hat x=A^Tb`}</M>],
              ['Q5', 'eigenvalues of S', <M>{t`\det(\lambda I-S)=0`}</M>],
              ['Q5', 'singular values', <M>{t`\sigma_i=\sqrt{\lambda_i(A^TA)}`}</M>],
            ]}
          />
          <p>
            Find / Compute 要算出结果。Show that 要写出成立的理由。Formulate and solve
            先写优化目标，再列方程求解。原题要求展示中间步骤，英文作答要和前面的推导一起写。
          </p>
        </Extra>
        <Navigator />
        {topics.map(({ Body, pts, title, labels }, i) => (
          <BlogSection key={title} id={`hw1-q${i + 1}`} num={`Q${i + 1}`} title={`${title}（${pts} 分）`}>
            <div className="qi-blog-prose flex flex-wrap gap-2">
              {labels.map((label, j) => (
                <button
                  type="button"
                  key={label}
                  className="rounded-lg bg-(--qi-wash) px-2.5 py-1.5 text-small hover:underline"
                  onClick={() => jump(`Q${i + 1}(${j + 1})`)}
                >
                  ({j + 1}) {label}
                </button>
              ))}
              <button
                type="button"
                className="px-2 text-small text-muted-foreground hover:underline"
                onClick={() => jump(`review-${i + 1}`)}
              >
                查看复盘
              </button>
            </div>
            <Body />
          </BlogSection>
        ))}
      </div>
    </BlogArticleShell>
  );
}
