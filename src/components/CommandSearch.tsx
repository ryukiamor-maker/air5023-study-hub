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
  {
    route: 'blog-ch4',
    label: '第 4 章 · 矩阵分解全家桶与 SVD（Lecture 4 + A1 Q5 40 分）',
    description: 'LU / PA=LU、对称正定与 Cholesky LLᵀ、QR 分解、谱分解 QΛQᵀ、SVD 奇异值分解与 A1 Q5 全 5 问精解',
    keywords: ['ch4', 'lecture 4', 'lu', 'cholesky', 'qr', 'spectral', '谱分解', 'svd', '奇异值', '正定', 'spd', 'q5', 'a1', 'matrix decomposition'],
  },
  {
    route: 'blog-ch5',
    label: '第 5 章 · 刚体位姿、齐次变换与标准 DH 正运动学（Lecture 5）',
    description: '旋转矩阵 SO(3)、左右乘铁律、Z-Y-X 欧拉角与万向锁、轴角与四元数、齐次变换 SE(3) 求逆、标准 DH 四步法与 2R/RPP/SCARA 例题',
    keywords: ['ch5', 'lecture 5', '位姿', '旋转矩阵', 'so3', 'se3', '欧拉角', '万向锁', 'gimbal', '齐次变换', 'dh', 'sdh', '正运动学', 'forward kinematics'],
  },
  {
    route: 'blog-ch6',
    label: '第 6 章 · 解析逆运动学、Pieper 准则、雅可比与伪逆数值 IK（Lecture 6）',
    description: '2R/3R 解析逆解与 atan2、工作空间与多解性、Pieper 球形腕解耦、几何雅可比、奇异点 det(J)=0 与伪逆/DLS 数值迭代',
    keywords: ['ch6', 'lecture 6', '逆运动学', 'ik', 'inverse kinematics', 'atan2', 'pieper', '雅可比', 'jacobian', '奇异点', 'singularity', '伪逆', 'pseudoinverse', 'dls'],
  },
  {
    route: 'blog-ch7',
    label: '第 7 章 · 刚体动力学：虚功静力、牛顿–欧拉与欧拉–拉格朗日（Lecture 7）',
    description: '虚功原理 τ=JᵀF、动系求导与 L7P1·21 反对称矩阵勘误、惯性张量与平行轴定理、Newton-Euler 递推、2R 拉格朗日 5 步法与 Ṁ−2C 反对称证明',
    keywords: ['ch7', 'lecture 7', '动力学', 'dynamics', '虚功', 'virtual work', '惯性张量', 'inertia', '牛顿欧拉', 'newton-euler', '拉格朗日', 'lagrangian', '科氏力', '反对称'],
  },
  {
    route: 'blog-ch8',
    label: '第 8 章 · 机器人控制、阻尼 ODE、PID、计算力矩与 Lyapunov（Lecture 8）',
    description: '视觉伺服 IBVS/PBVS、三类阻尼 ODE 全手算（含 L8P1·22 相角勘误）、PD/PID 消静差、控制律划分、计算力矩（含 L8P2·13 勘误）与 Lyapunov/LaSalle',
    keywords: ['ch8', 'lecture 8', '控制', 'control', '视觉伺服', 'visual servoing', '阻尼', 'ode', 'pid', '稳态误差', '计算力矩', 'computed torque', 'lyapunov', '李雅普诺夫', 'lasalle'],
  },
  {
    route: 'blog-ch9',
    label: '第 9 章 · 可观测性、Luenberger 状态观测器与分离原理（Lecture 9）',
    description: '状态空间、双水箱不可观反例、可观测性矩阵 O、对偶与可检性、Luenberger 观测器极点配置与分离原理分块相似证明',
    keywords: ['ch9', 'lecture 9', '可观测性', 'observability', '观测器', 'observer', 'luenberger', '双水箱', '对偶', '可检性', '分离原理', 'separation principle', '极点配置'],
  },
  {
    route: 'blog-ch10',
    label: '第 10 章 · 全维状态观测器、贝叶斯高斯融合与随机估计（Lecture 10）',
    description: '全维观测器极点配置 (k₁=53, k₂=32)、汽轮机不可观诊断、含噪声状态空间、PDF/贝叶斯高斯融合、多元高斯协方差椭球与卡尔曼 5 公式衔接',
    keywords: ['ch10', 'lecture 10', '全维观测器', '汽轮机', '概率', '贝叶斯', 'bayes', '高斯', 'gaussian', '协方差', '椭球', '随机估计', '卡尔曼', 'kalman'],
  },
];

export function CommandSearch() {
  const { searchOpen, setSearchOpen, navigate, openVideoById } = useStudy();

  const { layers, targetMap } = React.useMemo(() => {
    const map = new Map<string, SearchTarget>();

    const blogItems: SearchItem[] = [
      {
        value: 'hw:1',
        label: 'Assignment 1 · Q1–Q5 零基础精解 · 15 小问',
        description: '换基矩阵、正交投影、标准正交基、2D 旋转换基与最小二乘、40 分 SVD 与谱分解',
        keywords: ['hw1', 'assignment 1', '作业1', 'q1', 'q2', 'q3', 'q4', 'q5', 'svd', '最小二乘', '换基', '投影', 'basis', 'orthonormal', 'projection', 'least squares', 'eigenvalues', '计算器', 'casio'],
      },
      {
        value: 'hw:2',
        label: 'Assignment 2 · Q1–Q3 零基础抽丝剥茧精解',
        description: 'D-H 存在唯一性证明、50 分 2R 雅可比/伪逆/奇异点、1-DOF 牛顿-欧拉与拉格朗日动力学',
        keywords: ['hw2', 'assignment 2', '作业2', 'dh', 'd-h', '雅可比', 'jacobian', '奇异点', '伪逆', '动力学', '拉格朗日', '牛顿欧拉'],
      },
      {
        value: 'hw:3',
        label: 'Assignment 3 · Q1–Q5 零基础抽丝剥茧精解',
        description: '直流电机建模与极点配置（已纠错）、能控能观、二次型 Sylvester、Lyapunov 与 LaSalle、高斯二阶矩',
        keywords: ['hw3', 'assignment 3', '作业3', '直流电机', '极点配置', '能控', '能观', '二次型', 'sylvester', 'lyapunov', 'lasalle', '高斯'],
      },
      {
        value: 'vault:playbook',
        label: '开卷实战剧本 PDF（HW1-HW3 全题型 + Casio fx-991CN X）',
        description: '8 页 A4 紧凑开卷手册：英文关键词雷达、13 类题型模板、英文证明照抄与已纠错解答',
        keywords: ['开卷', 'pdf', '剧本', 'cheat sheet', '计算器', '991', 'casio', 'fx-991cn x', 'playbook', 'hw1', 'hw2', 'hw3'],
      },
      ...BLOG_ENTRIES.map((b) => {
        const id = `blog:${b.route}`;
        map.set(id, { kind: 'route', route: b.route });
        return {
          value: id,
          label: b.label,
          description: b.description,
          keywords: b.keywords,
        };
      }),
    ];
    map.set('hw:1', { kind: 'route', route: 'hw-1' });
    map.set('hw:2', { kind: 'route', route: 'hw-2' });
    map.set('hw:3', { kind: 'route', route: 'hw-3' });
    map.set('vault:playbook', { kind: 'route', route: 'vault-playbook' });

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
