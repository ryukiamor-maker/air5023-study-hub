import * as React from 'react';
import { Button } from '@/registry/qi/ui/button';
import { Slider } from '@/registry/qi/ui/slider';
import { Tabs } from '@/registry/qi/ui/tabs';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Breakout } from '@/src/components/BlogPrimitives';
import { RotateCw, Layers } from '@/registry/qi/lib/icons';

type DecompKey = 'lu' | 'cholesky' | 'qr' | 'spectral' | 'svd';

interface DecompStage {
  badge: string;
  title: string;
  desc: string;
  matrixLines: string[];
  note: string;
}

interface DecompSpec {
  id: DecompKey;
  tabLabel: string;
  formula: string;
  shape: string;
  precondition: string;
  uniqueness: string;
  complexity: string;
  whenToUse: string;
  sourceTag: string;
  stages: DecompStage[];
}

const DECOMP_SPECS: Record<DecompKey, DecompSpec> = {
  lu: {
    id: 'lu',
    tabLabel: 'LU 分解',
    formula: 'A = LU  (带主元 PA = LU)',
    shape: '方阵 n × n',
    precondition: '消元主元非零（否则行交换得 PA = LU）',
    uniqueness: '固定 L 对角线全为 1 (Doolittle) 时唯一',
    complexity: '≈ (2/3)n³（后续换 b 仅需 O(n²)）',
    whenToUse: '同一系数矩阵 A 需要反复求解多个右端项 Ax = b₁, b₂, ... 时，拆一次反复用！',
    sourceTag: 'L4P1 P7–P13 原题',
    stages: [
      {
        badge: 'STEP 1 · 高斯消元记录乘子',
        title: '把第 1 列主元 6 下方的 12 和 3 消成 0',
        desc: '行 2 减去 2×行 1，行 3 减去 (1/2)×行 1；把乘子 2 与 1/2 原封不动记进 L 的第 1 列。',
        matrixLines: [
          'A = [  6  -2   2 ]     消第 1 列 →  [ 6  -2   2 ]',
          '    [ 12  -8   6 ]     乘子 l₂₁=2   [ 0  -4   2 ]',
          '    [  3 -13   2 ]     乘子 l₃₁=½   [ 0 -12   1 ]',
        ],
        note: '记住反号铁律：消元矩阵 E₁ 填 −2、−½，而 L = E₁⁻¹ 直接填正乘子 +2、+½！',
      },
      {
        badge: 'STEP 2 · 继续消第 2 列得 U 与 L',
        title: '用主元 −4 把下方的 −12 消成 0（乘子 3）',
        desc: '行 3 减去 3×行 2，立刻得到上三角 U；把乘子 l₃₂ = 3 填入单位下三角矩阵 L。',
        matrixLines: [
          'L = [  1   0   0 ]      U = [ 6  -2   2 ]',
          '    [  2   1   0 ]          [ 0  -4   2 ]',
          '    [  ½   3   1 ]          [ 0   0  -5 ]',
        ],
        note: '验算：L·U 逐元素乘回恰好等于原矩阵 A，零误差！',
      },
      {
        badge: 'STEP 3 · 两步三角代入秒解 Ax = b',
        title: '先正向代入 Ly = b，再回代 Ux = y',
        desc: '给定 b = [8, 14, −17]ᵀ，两步都只需 O(n²) 乘加，完全不用求 A⁻¹！',
        matrixLines: [
          '① Ly = b  ⇒  y₁ = 8,  y₂ = 14 − 2(8) = −2,  y₃ = −17 − ½(8) − 3(−2) = −15',
          '② Ux = y  ⇒  x₃ = (−15)/(−5) = 3,  x₂ = (−2 − 2·3)/(−4) = 2,  x₁ = 1',
          '最终解：x = [ 1, 2, 3 ]ᵀ  (验算 Ax = [8, 14, −17]ᵀ ✓)',
        ],
        note: '若某步主元为 0 或极小，先做行交换 P（部分主元选择）再分解 PA = LU。',
      },
    ],
  },
  cholesky: {
    id: 'cholesky',
    tabLabel: 'Cholesky',
    formula: 'A = L Lᵀ  (或 L₁ D L₁ᵀ)',
    shape: '对称方阵 n × n',
    precondition: '对称正定（SPD：Aᵀ = A 且特征值全 > 0）',
    uniqueness: '要求 L 对角元全 > 0 时严格唯一',
    complexity: '≈ (1/3)n³（比 LU 快一倍、省一半内存！）',
    whenToUse: '遇到对称正定矩阵（如正规方程 AᵀA、协方差矩阵、机器人质量矩阵 M(q)）时的首选加速分解！',
    sourceTag: 'L4P2 P9 & P13 原题',
    stages: [
      {
        badge: 'STEP 1 · 先验 SPD（顺序主子式）',
        title: '确认对称 + 全部顺序主子式 > 0',
        desc: '矩阵 A 显然对称；计算 1×1、2×2、3×3 左上角子矩阵行列式，全大于 0 才保证能开根号！',
        matrixLines: [
          'A = [  4   2  -2 ]    Δ₁ = 4 > 0',
          '    [  2  10   2 ]    Δ₂ = 4×10 − 2² = 36 > 0',
          '    [ -2   2   5 ]    Δ₃ = det(A) = 108 > 0  ⇒  SPD ✓',
        ],
        note: '如果开根号时里面出现 0 或负数，说明矩阵不是正定矩阵，Cholesky 立刻终止报错。',
      },
      {
        badge: 'STEP 2 · 按列递推手算 L',
        title: '对角元「减去左方平方和再开根」，非对角元「减去左方内积再除对角」',
        desc: '从左到右逐列填入下三角 L，每格只依赖已经算出来的左侧元素：',
        matrixLines: [
          '第 1 列：l₁₁ = √4 = 2，  l₂₁ = 2/2 = 1，  l₃₁ = −2/2 = −1',
          '第 2 列：l₂₂ = √(10 − 1²) = 3，  l₃₂ = (2 − (−1)(1))/3 = 1',
          '第 3 列：l₃₃ = √(5 − (−1)² − 1²) = √3',
        ],
        note: 'L = [[2,0,0], [1,3,0], [−1,1,√3]]，把 L 与 Lᵀ 相乘立刻还原 A！',
      },
      {
        badge: 'STEP 3 · 免开根号变体 A = L₁ D L₁ᵀ',
        title: '把对角线因子抽到 D 中，彻底告别 √ 根号',
        desc: '令 L = L₁√D，即可把 L 每列除以对角元得到单位下三角 L₁，对角元平方放进 D：',
        matrixLines: [
          'L₁ = [   1    0   0 ]      D = diag( 4,  9,  3 )',
          '     [  1/2   1   0 ]',
          '     [ -1/2  1/3  1 ]      验算：L₁ D L₁ᵀ = A ✓',
        ],
        note: '考试中若题目问 LDLᵀ（无平方根 Cholesky），只需先算 L 再抽对角线，或直接用递推！',
      },
    ],
  },
  qr: {
    id: 'qr',
    tabLabel: 'QR 分解',
    formula: 'A = Q R  (QᵀQ = I)',
    shape: '任意 m × n (m ≥ n)',
    precondition: '列满秩（各列线性无关）',
    uniqueness: '要求 R 对角元 rᵢᵢ > 0 时唯一',
    complexity: '≈ 2mn²（数值极其稳定，避免形成病态 AᵀA）',
    whenToUse: '高瘦矩阵最小二乘拟合 min‖Ax − b‖₂ 时，用 Rx̂ = Qᵀb 直接回代，比正规方程稳定得多！',
    sourceTag: 'L4P1 P19–P23 原题',
    stages: [
      {
        badge: 'STEP 1 · 把第 3 章 Gram–Schmidt 装进矩阵',
        title: '逐列正交归一化得到 Q，投影系数顺手填进 R',
        desc: '对 L4P1 的 4×3 矩阵 A 的 3 列依次做 Gram–Schmidt，每一步的投影系数正是 R 的上三角元素：',
        matrixLines: [
          'a₁ = [1, 1, 1, 0]ᵀ  ⇒  r₁₁ = √3,       q₁ = [1, 1, 1, 0]ᵀ / √3',
          'r₁₂ = q₁ᵀa₂ = −2/√3 ⇒  r₂₂ = √(2/3),   q₂ = [−1, 2, −1, 0]ᵀ / √6',
          'r₁₃ = −1/√3, r₂₃ = 1/√6 ⇒ r₃₃ = √6/2,  q₃ = [−1, 0, 1, −2]ᵀ / √6',
        ],
        note: 'R 的对角元 rᵢᵢ = ‖q̂ᵢ‖ 永远是正数，上三角元 rᵢⱼ = qᵢᵀaⱼ 就是投影坐标！',
      },
      {
        badge: 'STEP 2 · 拼出 Q (4×3) 与上三角 R (3×3)',
        title: 'Q 的列两两垂直且长度为 1，R 是上三角',
        desc: '列满秩保证 R 对角元全部非零，因此 R 必然可逆：',
        matrixLines: [
          'Q = [  1/√3  -1/√6  -1/√6 ]     R = [ √3   -2/√3   -1/√3 ]',
          '    [  1/√3   2/√6    0   ]         [  0   √(2/3)   1/√6 ]',
          '    [  1/√3  -1/√6   1/√6 ]         [  0      0     √6/2 ]',
          '    [   0      0    -2/√6 ]         验算：QᵀQ = I₃, QR = A ✓',
        ],
        note: '注意 Q 是 4×3（半正交：QᵀQ = I₃，但 QQᵀ ≠ I₄，QQᵀ 其实是列空间投影矩阵！）。',
      },
      {
        badge: 'STEP 3 · 秒解最小二乘 Rx̂ = Qᵀb',
        title: '把 A = QR 代入正规方程，Rᵀ 与 QᵀQ 瞬间消掉',
        desc: '例如取 b = [1, 2, 0, 1]ᵀ，先算 Qᵀb = [√3, 3/√6, −3/√6]ᵀ，再从下往上回代：',
        matrixLines: [
          '(√6/2) x₃ = −3/√6  ⇒  x₃ = −1',
          '(2/√6) x₂ + (1/√6)(−1) = 3/√6  ⇒  x₂ = 2',
          '√3 x₁ − (2/√3)(2) − (1/√3)(−1) = √3  ⇒  x₁ = 2   ⇒  x̂ = [2, 2, −1]ᵀ ✓',
        ],
        note: '无需算 AᵀA（条件数不会平方放大），工程代码（MATLAB/NumPy lstsq）底层全靠它和 SVD！',
      },
    ],
  },
  spectral: {
    id: 'spectral',
    tabLabel: '谱分解',
    formula: 'S = Q Λ Qᵀ = Σ λᵢ qᵢ qᵢᵀ',
    shape: '实对称方阵 n × n',
    precondition: '实对称矩阵（Sᵀ = S，所有特征值必为实数）',
    uniqueness: '特征值唯一；重特征值对应的正交基可旋转',
    complexity: '迭代算法 O(n³)',
    whenToUse: '分析二次型 xᵀSx、判断正定性、找能量椭球主轴，或求协方差/对称矩阵的幂 Sᵏ = QΛᵏQᵀ！',
    sourceTag: 'A1 Q5(4) 对称矩阵 AᵀA',
    stages: [
      {
        badge: 'STEP 1 · 求特征值（特征多项式）',
        title: '以作业 A1 Q5 中的对称矩阵 S = AᵀA 为例',
        desc: '令 det(S − λI) = 0，因对称矩阵必有全实数特征值，轻松解得 λ₁、λ₂：',
        matrixLines: [
          'S = AᵀA = [ 5  1 ]',
          '          [ 1  5 ]',
          'det(S − λI) = (5 − λ)² − 1 = (λ − 6)(λ − 4) = 0  ⇒  λ₁ = 6,  λ₂ = 4',
        ],
        note: '两特征值均 > 0，故 S 是对称正定矩阵（SPD）！',
      },
      {
        badge: 'STEP 2 · 求单位正交特征向量构成 Q',
        title: '不同特征值的特征向量自动 90° 正交！只需除以长度归一化',
        desc: '分别解 (S − 6I)v₁ = 0 和 (S − 4I)v₂ = 0，再归一化为单位向量：',
        matrixLines: [
          'λ₁ = 6  ⇒  v₁ = [1,  1]ᵀ / √2     (检查：v₁ᵀv₂ = 0 ✓)',
          'λ₂ = 4  ⇒  v₂ = [1, −1]ᵀ / √2     (检查：‖v₁‖ = ‖v₂‖ = 1 ✓)',
          'Q = [ v₁  v₂ ] = (1/√2) [ 1   1 ;  1  -1 ]  (正交矩阵 Q⁻¹ = Qᵀ)',
        ],
        note: '如果遇到重特征值（如 λ = 2 有 2 维特征空间），须在该子空间内做一次 Gram–Schmidt 保证正交！',
      },
      {
        badge: 'STEP 3 · 矩阵形式 & 秩 1 外积和形式',
        title: '把对称矩阵拆成「特征值 × 沿主轴的正交投影」叠加',
        desc: '谱分解既可以写成 QΛQᵀ，也能写成秩 1 矩阵之和（外积展开）：',
        matrixLines: [
          'S = Q Λ Qᵀ = 6 v₁v₁ᵀ + 4 v₂v₂ᵀ',
          '           = [ 3   3 ] + [  2  -2 ] = [ 5  1 ] ✓',
          '             [ 3   3 ]   [ -2   2 ]   [ 1  5 ]',
        ],
        note: '几何意义：对称矩阵作用任何向量，等价于「旋到主轴系 (Qᵀ) → 沿各轴拉伸 λᵢ → 旋回原系 (Q)」。',
      },
    ],
  },
  svd: {
    id: 'svd',
    tabLabel: 'SVD (终极武器)',
    formula: 'A = U Σ Vᵀ = Σ σᵢ uᵢ vᵢᵀ',
    shape: '任意矩阵 m × n（无任何限制！）',
    precondition: '无！任何实/复矩阵（长方、缺秩、奇异）都 100% 存在',
    uniqueness: '奇异值 σ₁ ≥ σ₂ ≥ … ≥ 0 唯一；奇异向量符号成对联动',
    complexity: 'O(min(mn², m²n))',
    whenToUse: '万能手术刀：非方阵降维压缩（PCA）、伪逆 A⁺ 解病态逆运动学、3D 点云配准 ICP、去噪！',
    sourceTag: 'A1 Q5 (40分压轴真题)',
    stages: [
      {
        badge: 'STEP 1 · 从小维对称阵 AᵀA 起步求 σᵢ 和 V',
        title: '对 A (3×2) 先算 2×2 的 AᵀA，省一半计算量！',
        desc: '特征值降序排列开根号得奇异值 σᵢ = √λᵢ，单位特征向量即右奇异向量 v₁, v₂：',
        matrixLines: [
          'A = [2, 0; 0, 2; 1, 1]  ⇒  AᵀA = [5, 1; 1, 5]',
          'λ₁ = 6 ⇒ σ₁ = √6,  v₁ = [1,  1]ᵀ / √2',
          'λ₂ = 4 ⇒ σ₂ = 2,   v₂ = [1, −1]ᵀ / √2',
        ],
        note: '铁律：永远按 σ₁ ≥ σ₂ ≥ … ≥ 0 降序排！先算维度更小的那一边（此处 AᵀA 是 2×2）。',
      },
      {
        badge: 'STEP 2 · 用 uᵢ = (1/σᵢ)Avᵢ 锁死符号！再补全 u₃',
        title: '千万别独立算 AAᵀ 特征向量乱选正负号！',
        desc: '直接用公式由 vᵢ 推出 u₁, u₂，再找与 u₁, u₂ 均垂直的单位向量 u₃ ∈ N(Aᵀ) 凑齐 3×3 正交阵 U：',
        matrixLines: [
          'u₁ = (1/√6) A v₁ = [ 1,  1,  1]ᵀ / √3',
          'u₂ = (1/2)  A v₂ = [ 1, −1,  0]ᵀ / √2',
          'u₃ ⊥ u₁, u₂      = [ 1,  1, −2]ᵀ / √6   (对应 AAᵀ 的 λ₃ = 0)',
        ],
        note: '为什么必须用 uᵢ = Avᵢ/σᵢ？因为若把 u₁ 取反，UΣVᵀ 会变成错符号矩阵！',
      },
      {
        badge: 'STEP 3 · 矩阵形式 & 秩 1 矩阵之和双验算',
        title: '根号全部消掉，精准还原出原矩阵 A！',
        desc: '同时写出 Full SVD（U:3×3, Σ:3×2, Vᵀ:2×2）与秩 1 外积和：',
        matrixLines: [
          'σ₁ u₁ v₁ᵀ = √6 · [1,1,1]ᵀ/√3 · [1,1]/√2  = [ 1   1 ;  1   1 ; 1  1 ]',
          'σ₂ u₂ v₂ᵀ =  2 · [1,-1,0]ᵀ/√2 · [1,-1]/√2 = [ 1  -1 ; -1   1 ; 0  0 ]',
          '相加还原  = [ 2  0 ; 0  2 ; 1  1 ] = A  ✓  (一分不丢！)',
        ],
        note: '主分量 σ₁u₁v₁ᵀ 占总能量 6/(6+4) = 60%，次分量 σ₂u₂v₂ᵀ 占 40%。',
      },
    ],
  },
};

function DecompBlockSvg({ kind }: { kind: DecompKey }) {
  // Compact architectural diagram showing matrix shapes and sparsity pattern
  return (
    <svg
      viewBox="0 0 360 112"
      className="h-auto w-full rounded-xl bg-card p-2 shade-1"
      role="img"
      aria-label={`${kind} 矩阵分解结构示意图`}
    >
      {/* Left matrix A */}
      {kind === 'qr' || kind === 'svd' ? (
        <g transform="translate(18, 16)">
          <rect width="46" height="68" rx="6" fill="var(--qi-wash)" stroke="var(--qi-ink)" strokeWidth="1.5" />
          <text x="23" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--qi-ink)">A</text>
          <text x="23" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">m × n</text>
        </g>
      ) : (
        <g transform="translate(18, 22)">
          <rect width="54" height="54" rx="6" fill="var(--qi-wash)" stroke="var(--qi-ink)" strokeWidth="1.5" />
          {kind === 'cholesky' || kind === 'spectral' ? (
            <line x1="6" y1="6" x2="48" y2="48" stroke="var(--qi-k-chat)" strokeWidth="1.2" strokeDasharray="3 2" />
          ) : null}
          <text x="27" y="32" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--qi-ink)">
            {kind === 'spectral' ? 'S' : 'A'}
          </text>
          <text x="27" y="74" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
            {kind === 'lu' ? 'n × n' : 'n×n 对称'}
          </text>
        </g>
      )}

      <text x="86" y="55" textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--qi-muted)">=</text>

      {kind === 'lu' && (
        <>
          <g transform="translate(106, 22)">
            <rect width="54" height="54" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.2" />
            <polygon points="4,4 4,50 50,50" fill="var(--qi-k-chat)" fillOpacity="0.2" stroke="var(--qi-k-chat)" strokeWidth="1.4" />
            <text x="20" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--qi-k-chat)">L</text>
            <text x="27" y="74" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">单位下三角</text>
          </g>
          <g transform="translate(174, 22)">
            <rect width="54" height="54" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.2" />
            <polygon points="4,4 50,4 50,50" fill="var(--qi-k-tools)" fillOpacity="0.22" stroke="var(--qi-k-tools)" strokeWidth="1.4" />
            <text x="34" y="25" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--qi-k-tools)">U</text>
            <text x="27" y="74" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">上三角</text>
          </g>
        </>
      )}

      {kind === 'cholesky' && (
        <>
          <g transform="translate(106, 22)">
            <rect width="54" height="54" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.2" />
            <polygon points="4,4 4,50 50,50" fill="var(--qi-k-chat)" fillOpacity="0.22" stroke="var(--qi-k-chat)" strokeWidth="1.5" />
            <text x="20" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--qi-k-chat)">L</text>
            <text x="27" y="74" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">下三角(lᵢᵢ&gt;0)</text>
          </g>
          <g transform="translate(176, 22)">
            <rect width="54" height="54" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.2" />
            <polygon points="4,4 50,4 50,50" fill="var(--qi-k-chat)" fillOpacity="0.14" stroke="var(--qi-k-chat)" strokeWidth="1.5" />
            <text x="34" y="25" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--qi-k-chat)">Lᵀ</text>
            <text x="27" y="74" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">镜像转置</text>
          </g>
        </>
      )}

      {kind === 'qr' && (
        <>
          <g transform="translate(106, 16)">
            <rect width="46" height="68" rx="6" fill="var(--qi-k-chat)" fillOpacity="0.16" stroke="var(--qi-k-chat)" strokeWidth="1.5" />
            <text x="23" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--qi-k-chat)">Q</text>
            <text x="23" y="84" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">正交列 m×n</text>
          </g>
          <g transform="translate(168, 26)">
            <rect width="46" height="46" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.2" />
            <polygon points="4,4 42,4 42,42" fill="var(--qi-k-tools)" fillOpacity="0.22" stroke="var(--qi-k-tools)" strokeWidth="1.4" />
            <text x="29" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--qi-k-tools)">R</text>
            <text x="23" y="64" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">上三角 n×n</text>
          </g>
        </>
      )}

      {kind === 'spectral' && (
        <>
          <g transform="translate(102, 22)">
            <rect width="50" height="50" rx="6" fill="var(--qi-k-chat)" fillOpacity="0.16" stroke="var(--qi-k-chat)" strokeWidth="1.5" />
            <text x="25" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--qi-k-chat)">Q</text>
            <text x="25" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">旋转回</text>
          </g>
          <g transform="translate(164, 22)">
            <rect width="50" height="50" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.2" />
            <line x1="8" y1="8" x2="42" y2="42" stroke="var(--qi-k-tools)" strokeWidth="3.5" strokeLinecap="round" />
            <text x="25" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-tools)">Λ 对角拉伸</text>
          </g>
          <g transform="translate(226, 22)">
            <rect width="50" height="50" rx="6" fill="var(--qi-k-chat)" fillOpacity="0.16" stroke="var(--qi-k-chat)" strokeWidth="1.5" />
            <text x="25" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--qi-k-chat)">Qᵀ</text>
            <text x="25" y="70" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">旋至主轴</text>
          </g>
        </>
      )}

      {kind === 'svd' && (
        <>
          <g transform="translate(100, 16)">
            <rect width="62" height="62" rx="6" fill="var(--qi-k-chat)" fillOpacity="0.16" stroke="var(--qi-k-chat)" strokeWidth="1.5" />
            <text x="31" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--qi-k-chat)">U</text>
            <text x="31" y="80" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">正交 m×m</text>
          </g>
          <g transform="translate(174, 16)">
            <rect width="46" height="62" rx="6" fill="var(--qi-wash)" stroke="var(--qi-line-strong)" strokeWidth="1.2" />
            <line x1="7" y1="7" x2="38" y2="38" stroke="var(--qi-k-tools)" strokeWidth="3.5" strokeLinecap="round" />
            <text x="23" y="54" textAnchor="middle" fontSize="9" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">0</text>
            <text x="23" y="80" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-k-tools)">Σ (m×n)</text>
          </g>
          <g transform="translate(232, 24)">
            <rect width="46" height="46" rx="6" fill="var(--qi-success)" fillOpacity="0.15" stroke="var(--qi-success)" strokeWidth="1.5" />
            <text x="23" y="28" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--qi-success)">Vᵀ</text>
            <text x="23" y="72" textAnchor="middle" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">正交 n×n</text>
          </g>
        </>
      )}

      {/* Right badge note */}
      <text x="348" y="22" textAnchor="end" fontSize="9.5" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
        SHAPE PATTERN
      </text>
    </svg>
  );
}

/**
 * Interactive Matrix Decomposition Explorer (Chapter 4 — Demo 1)
 */
export function DecompositionSelectorDemo() {
  const [kind, setKind] = React.useState<DecompKey>('lu');
  const [stageIdx, setStageIdx] = React.useState(0);

  const spec = DECOMP_SPECS[kind];
  const stage = spec.stages[stageIdx] ?? spec.stages[0];

  const handleSelectKind = (next: DecompKey) => {
    setKind(next);
    setStageIdx(0);
  };

  return (
    <Breakout
      title="交互实验 · 五大矩阵分解决策沙盒（含课件 & 作业原题逐步拆解）"
      subtitle="切换 LU / Cholesky / QR / Spectral / SVD，查看适用前提、矩阵形状与逐步手算过程"
    >
      <div className="flex flex-col gap-4">
        <Tabs<DecompKey>
          aria-label="选择矩阵分解方法"
          size="sm"
          value={kind}
          onValueChange={handleSelectKind}
          options={[
            { value: 'lu', label: 'LU 分解' },
            { value: 'cholesky', label: 'Cholesky' },
            { value: 'qr', label: 'QR 分解' },
            { value: 'spectral', label: '谱分解' },
            { value: 'svd', label: 'SVD (万能)' },
          ]}
        />

        <div className="grid gap-5 md:grid-cols-[310px_1fr]">
          {/* Left: Spec & Structure */}
          <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold text-foreground">
                {spec.formula}
              </span>
              <StatusBadge variant="accent" className="font-mono text-[10px]">
                {spec.sourceTag}
              </StatusBadge>
            </div>

            <DecompBlockSvg kind={kind} />

            <div className="flex flex-col gap-1.5 rounded-xl bg-card p-3 text-xs leading-relaxed text-(--qi-ink-2) shade-1">
              <div>
                <strong className="text-foreground">矩阵形状：</strong>
                {spec.shape}
              </div>
              <div>
                <strong className="text-foreground">适用前提：</strong>
                {spec.precondition}
              </div>
              <div>
                <strong className="text-foreground">唯一性：</strong>
                {spec.uniqueness}
              </div>
              <div>
                <strong className="text-foreground">计算量：</strong>
                <span className="font-mono text-[11px]">{spec.complexity}</span>
              </div>
            </div>

            <div className="rounded-xl bg-card/80 p-3 text-xs leading-relaxed text-(--qi-ink-2) ring-1 ring-inset ring-border">
              <strong className="text-foreground">考场选型口诀：</strong>
              {spec.whenToUse}
            </div>
          </div>

          {/* Right: Step-by-step interactive walkthrough on real course matrix */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl bg-card p-5 shade-1 ring-1 ring-inset ring-border">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StatusBadge variant="outline" className="font-mono text-[11px]">
                  {stage.badge}
                </StatusBadge>
                <div className="flex gap-2">
                  {spec.stages.map((s, idx) => (
                    <Button
                      key={s.badge}
                      size="sm"
                      material={idx === stageIdx ? 'tinted' : 'clear'}
                      className={idx === stageIdx ? 'bg-(--qi-accent) text-(--qi-on-accent)' : undefined}
                      onClick={() => setStageIdx(idx)}
                    >
                      步骤 {idx + 1}
                    </Button>
                  ))}
                </div>
              </div>

              <h4 className="text-[15px] font-semibold text-foreground">{stage.title}</h4>
              <p className="text-small leading-relaxed text-(--qi-ink-2)">{stage.desc}</p>

              <pre className="overflow-x-auto rounded-xl bg-(--qi-wash) p-3.5 font-mono text-[12px] leading-[1.7] text-foreground ring-1 ring-inset ring-border tabular-nums">
                {stage.matrixLines.join('\n')}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <p className="max-w-[460px] text-xs leading-relaxed text-muted-foreground">
                <strong className="text-foreground">要点提醒：</strong>
                {stage.note}
              </p>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  material="clear"
                  disabled={stageIdx === 0}
                  onClick={() => setStageIdx((i) => Math.max(0, i - 1))}
                >
                  ← 上一步
                </Button>
                <Button
                  size="sm"
                  material="tinted"
                  className="bg-(--qi-accent) text-(--qi-on-accent)"
                  disabled={stageIdx === spec.stages.length - 1}
                  onClick={() => setStageIdx((i) => Math.min(spec.stages.length - 1, i + 1))}
                >
                  下一步 →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Breakout>
  );
}

type SvdStage = '0' | '1' | '2' | '3';

/**
 * Interactive 2D SVD Geometric Pipeline Visualizer (Chapter 4 — Demo 2)
 * Unit Circle -> V^T Rotate -> Sigma Stretch -> U Rotate (+ Rank-1 approximation overlay)
 */
export function SvdGeometryDemo() {
  const [stage, setStage] = React.useState<SvdStage>('3');
  const [thetaVDeg, setThetaVDeg] = React.useState(30);
  const [sigma1, setSigma1] = React.useState(2.0);
  const [sigma2, setSigma2] = React.useState(0.7);
  const [thetaUDeg, setThetaUDeg] = React.useState(40);
  const [showRank1, setShowRank1] = React.useState(true);

  const thV = (thetaVDeg * Math.PI) / 180;
  const thU = (thetaUDeg * Math.PI) / 180;

  // V = [[cos thV, -sin thV], [sin thV, cos thV]] => v1 = [cos thV, sin thV], v2 = [-sin thV, cos thV]
  const cV = Math.cos(thV);
  const sV = Math.sin(thV);
  const cU = Math.cos(thU);
  const sU = Math.sin(thU);

  // V^T = [[cV, sV], [-sV, cV]]
  // Sigma * V^T = [[s1*cV, s1*sV], [-s2*sV, s2*cV]]
  // A = U * Sigma * V^T
  const a11 = cU * sigma1 * cV + sU * sigma2 * sV;
  const a12 = cU * sigma1 * sV - sU * sigma2 * cV;
  const a21 = sU * sigma1 * cV - cU * sigma2 * sV;
  const a22 = sU * sigma1 * sV + cU * sigma2 * cV;

  // Map a point (x, y) according to the active stage
  const transformPt = (x: number, y: number): [number, number] => {
    if (stage === '0') return [x, y];
    // Stage 1: V^T * p
    const x1 = cV * x + sV * y;
    const y1 = -sV * x + cV * y;
    if (stage === '1') return [x1, y1];
    // Stage 2: Sigma * V^T * p
    const x2 = sigma1 * x1;
    const y2 = sigma2 * y1;
    if (stage === '2') return [x2, y2];
    // Stage 3: U * Sigma * V^T * p
    return [cU * x2 - sU * y2, sU * x2 + cU * y2];
  };

  // Sample 96 points on the unit circle
  const cx = 215;
  const cy = 170;
  const sc = 52;
  const toSvg = (x: number, y: number) => ({ sx: cx + x * sc, sy: cy - y * sc });

  const circlePath = React.useMemo(() => {
    const pts: string[] = [];
    const N = 96;
    for (let i = 0; i <= N; i++) {
      const ang = (2 * Math.PI * i) / N;
      const [tx, ty] = transformPt(Math.cos(ang), Math.sin(ang));
      const { sx, sy } = toSvg(tx, ty);
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
    return pts.join(' ') + ' Z';
  }, [stage, thetaVDeg, sigma1, sigma2, thetaUDeg]);

  // Basis vectors v1, v2 and their images under current stage
  const [b1x, b1y] = transformPt(cV, sV);
  const [b2x, b2y] = transformPt(-sV, cV);
  const pB1 = toSvg(b1x, b1y);
  const pB2 = toSvg(b2x, b2y);

  // Also track standard e1=(1,0) and e2=(0,1) faintly
  const [e1x, e1y] = transformPt(1, 0);
  const [e2x, e2y] = transformPt(0, 1);
  const pE1 = toSvg(e1x, e1y);
  const pE2 = toSvg(e2x, e2y);

  // Rank-1 approximation segment: [-sigma1 * u1, +sigma1 * u1]
  const r1Pos = toSvg(sigma1 * cU, sigma1 * sU);
  const r1Neg = toSvg(-sigma1 * cU, -sigma1 * sU);

  const energy1 =
    sigma1 * sigma1 + sigma2 * sigma2 > 1e-9
      ? (sigma1 * sigma1) / (sigma1 * sigma1 + sigma2 * sigma2)
      : 1;
  const condNum = sigma2 > 1e-4 ? (sigma1 / sigma2).toFixed(2) : '∞ (降秩奇异)';

  const stageCaption: Record<SvdStage, string> = {
    '0': '起点：输入空间单位圆，以及我们挑好的两个垂直单位基 v₁ (蓝)、v₂ (橙)。',
    '1': '第 ① 步 Vᵀ（旋转）：把 v₁、v₂ 刚体旋转对齐到标准坐标轴 e₁、e₂，圆的大小形状丝毫不变！',
    '2': '第 ② 步 Σ（拉伸）：沿 x 轴拉伸 σ₁ 倍、沿 y 轴拉伸 σ₂ 倍——单位圆变成标准正放椭圆！',
    '3': '第 ③ 步 U（再旋转）：把椭圆刚体旋转 θ_U 角，半轴指向左奇异向量 u₁、u₂，这正是 A = UΣVᵀ！',
  };

  return (
    <Breakout
      title="交互实验 · SVD 几何三步曲：任何矩阵 = 旋转 (Vᵀ) → 拉伸 (Σ) → 再旋转 (U)"
      subtitle="拖动滑块调整旋转角与奇异值 σ₁, σ₂，点击四阶段观察「单位圆变椭圆」与「秩 1 压缩逼近」"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Tabs<SvdStage>
            aria-label="SVD 几何流水线阶段"
            size="sm"
            value={stage}
            onValueChange={setStage}
            options={[
              { value: '0', label: '0. 原始单位圆' },
              { value: '1', label: '① Vᵀ 旋转' },
              { value: '2', label: '② Σ 拉伸' },
              { value: '3', label: '③ U 旋转 = A' },
            ]}
          />

          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              material="clear"
              onClick={() => {
                setThetaVDeg(30);
                setSigma1(2.0);
                setSigma2(0.7);
                setThetaUDeg(40);
                setStage('3');
              }}
            >
              默认斜椭圆
            </Button>
            <Button
              size="sm"
              material="clear"
              onClick={() => {
                setThetaVDeg(25);
                setSigma1(2.3);
                setSigma2(0.2);
                setThetaUDeg(35);
                setStage('3');
                setShowRank1(true);
              }}
            >
              近奇异压缩
            </Button>
            <Button
              size="sm"
              material="clear"
              onClick={() => {
                setThetaVDeg(45);
                setSigma1(2.2);
                setSigma2(0.0);
                setThetaUDeg(30);
                setStage('3');
              }}
            >
              秩 1 压扁 (σ₂=0)
            </Button>
            <Button
              size="sm"
              material="clear"
              icon={<RotateCw className="size-3.5" aria-hidden="true" />}
              iconPosition="start"
              onClick={() => {
                setThetaVDeg(0);
                setSigma1(1.0);
                setSigma2(1.0);
                setThetaUDeg(45);
                setStage('3');
              }}
            >
              纯旋转 (σ=1)
            </Button>
          </div>
        </div>

        <div className="grid items-center gap-6 md:grid-cols-[310px_1fr]">
          {/* Controls + Live Matrices */}
          <div className="flex flex-col gap-3 rounded-2xl bg-(--qi-wash) p-4 ring-1 ring-inset ring-border">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-muted-foreground">
                SVD PARAMETERS
              </span>
              <StatusBadge variant="accent" className="font-mono text-[11px] tabular-nums">
                κ(A) = {condNum}
              </StatusBadge>
            </div>

            <Slider
              label={`输入旋角 θ_V = ${thetaVDeg}°`}
              showValue={false}
              min={-90}
              max={90}
              step={5}
              size="sm"
              value={thetaVDeg}
              onChange={(v) => setThetaVDeg(Math.round(v))}
            />
            <Slider
              label={`主奇异值 σ₁ = ${sigma1.toFixed(1)}`}
              showValue={false}
              min={0.4}
              max={2.6}
              step={0.1}
              size="sm"
              value={sigma1}
              onChange={(v) => setSigma1(Math.round(v * 10) / 10)}
            />
            <Slider
              label={`次奇异值 σ₂ = ${sigma2.toFixed(1)}`}
              showValue={false}
              min={0.0}
              max={2.4}
              step={0.1}
              size="sm"
              value={sigma2}
              onChange={(v) => setSigma2(Math.round(v * 10) / 10)}
            />
            <Slider
              label={`输出旋角 θ_U = ${thetaUDeg}°`}
              showValue={false}
              min={-90}
              max={90}
              step={5}
              size="sm"
              value={thetaUDeg}
              onChange={(v) => setThetaUDeg(Math.round(v))}
            />

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <Button
                size="sm"
                material={showRank1 ? 'tinted' : 'clear'}
                className={showRank1 ? 'bg-(--qi-accent) text-(--qi-on-accent)' : undefined}
                icon={<Layers className="size-3.5" aria-hidden="true" />}
                iconPosition="start"
                onClick={() => setShowRank1((s) => !s)}
              >
                {showRank1 ? '隐藏秩 1 逼近线' : '叠加秩 1 逼近 σ₁u₁v₁ᵀ'}
              </Button>
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                主能量 {(energy1 * 100).toFixed(1)}%
              </span>
            </div>

            <div className="rounded-xl bg-card p-3 font-mono text-[11.5px] leading-[1.65] shade-1 tabular-nums">
              <div className="text-muted-foreground">A = U Σ Vᵀ 实时矩阵：</div>
              <div className="text-foreground">
                [{a11.toFixed(2).padStart(6)}, {a12.toFixed(2).padStart(6)}]
              </div>
              <div className="text-foreground">
                [{a21.toFixed(2).padStart(6)}, {a22.toFixed(2).padStart(6)}]
              </div>
              <div className="mt-1 text-[11px] text-(--qi-k-tools)">
                截断秩 1 误差 ‖A − A₁‖_F = σ₂ = {sigma2.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Right: SVG Canvas */}
          <div className="flex flex-col gap-2.5">
            <svg
              viewBox="0 0 430 340"
              className="h-auto w-full rounded-2xl bg-card ring-1 ring-inset ring-border"
              role="img"
              aria-label="二维 SVD 几何流水线可视化"
            >
              {/* Grid */}
              {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
                <g key={k}>
                  <line
                    x1={cx + k * sc}
                    y1={14}
                    x2={cx + k * sc}
                    y2={326}
                    stroke={k === 0 ? 'var(--qi-line-strong)' : 'var(--qi-wash)'}
                    strokeWidth={k === 0 ? 1.4 : 1}
                  />
                  <line
                    x1={14}
                    y1={cy - k * sc}
                    x2={416}
                    y2={cy - k * sc}
                    stroke={k === 0 ? 'var(--qi-line-strong)' : 'var(--qi-wash)'}
                    strokeWidth={k === 0 ? 1.4 : 1}
                  />
                </g>
              ))}

              {/* Reference dashed unit circle */}
              <circle
                cx={cx}
                cy={cy}
                r={sc}
                fill="none"
                stroke="var(--qi-muted)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity="0.55"
              />

              {/* Transformed shape */}
              <path
                d={circlePath}
                fill="var(--qi-k-chat)"
                fillOpacity="0.11"
                stroke="var(--qi-k-chat)"
                strokeWidth="2.4"
              />

              {/* Rank-1 approximation line when in stage 3 and enabled */}
              {stage === '3' && showRank1 && (
                <line
                  x1={r1Neg.sx}
                  y1={r1Neg.sy}
                  x2={r1Pos.sx}
                  y2={r1Pos.sy}
                  stroke="var(--qi-success)"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
              )}

              {/* Faint images of e1, e2 */}
              <line
                x1={cx}
                y1={cy}
                x2={pE1.sx}
                y2={pE1.sy}
                stroke="var(--qi-muted)"
                strokeWidth="1.2"
                strokeDasharray="2 3"
              />
              <line
                x1={cx}
                y1={cy}
                x2={pE2.sx}
                y2={pE2.sy}
                stroke="var(--qi-muted)"
                strokeWidth="1.2"
                strokeDasharray="2 3"
              />

              {/* Primary singular axis vector */}
              <line
                x1={cx}
                y1={cy}
                x2={pB1.sx}
                y2={pB1.sy}
                stroke="var(--qi-k-chat)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx={pB1.sx} cy={pB1.sy} r="4.5" fill="var(--qi-k-chat)" />
              <text
                x={pB1.sx + (b1x >= 0 ? 8 : -8)}
                y={pB1.sy + (b1y >= 0 ? -8 : 14)}
                textAnchor={b1x >= 0 ? 'start' : 'end'}
                fontSize="12"
                fontWeight="700"
                fill="var(--qi-k-chat)"
              >
                {stage === '0'
                  ? 'v₁'
                  : stage === '1'
                    ? 'Vᵀv₁ = e₁'
                    : stage === '2'
                      ? 'σ₁e₁'
                      : 'σ₁u₁'}
              </text>

              {/* Secondary singular axis vector */}
              <line
                x1={cx}
                y1={cy}
                x2={pB2.sx}
                y2={pB2.sy}
                stroke="var(--qi-k-tools)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <circle cx={pB2.sx} cy={pB2.sy} r="4.2" fill="var(--qi-k-tools)" />
              <text
                x={pB2.sx + (b2x >= 0 ? 8 : -8)}
                y={pB2.sy + (b2y >= 0 ? -8 : 14)}
                textAnchor={b2x >= 0 ? 'start' : 'end'}
                fontSize="12"
                fontWeight="700"
                fill="var(--qi-k-tools)"
              >
                {stage === '0'
                  ? 'v₂'
                  : stage === '1'
                    ? 'Vᵀv₂ = e₂'
                    : stage === '2'
                      ? 'σ₂e₂'
                      : 'σ₂u₂'}
              </text>

              {/* Origin dot */}
              <circle cx={cx} cy={cy} r="3.5" fill="var(--qi-ink)" />

              {/* Top-left legend */}
              <text x="16" y="24" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-muted)">
                虚线圆 = 单位圆 ‖x‖=1
              </text>
              {stage === '3' && showRank1 && (
                <text x="16" y="42" fontSize="11" fontFamily="var(--qi-font-mono)" fill="var(--qi-success)">
                  绿虚线 = 秩 1 最佳逼近 σ₁u₁v₁ᵀ
                </text>
              )}
              <text x="414" y="24" textAnchor="end" fontSize="11" fontWeight="600" fill="var(--qi-ink)">
                v₁ ⊥ v₂ ⇒ Av₁ ⊥ Av₂ (90°!)
              </text>
            </svg>

            <div className="rounded-xl bg-(--qi-wash) px-3.5 py-2.5 text-small leading-relaxed text-(--qi-ink-2) ring-1 ring-inset ring-border">
              <strong className="text-foreground">当前阶段解读：</strong>
              {stageCaption[stage]}
            </div>
          </div>
        </div>
      </div>
    </Breakout>
  );
}
