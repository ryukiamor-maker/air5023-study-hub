export interface ScheduleSlot {
  period: '上午' | '下午' | '晚上';
  timeRange: string;
  duration: string;
  topic: string;
  pdfs: { id: string; label: string }[];
  videoGroups: {
    tag?: string;
    tagTone?: 'core' | 'drill' | 'muted' | 'warn';
    codes: string[];
    note?: string;
  }[];
  drills: string[];
}

export interface DayPlan {
  id: 'day1' | 'day2' | 'day3' | 'day4' | 'day5';
  dayFolder: 'Day1' | 'Day2' | 'Day3' | 'Day4' | 'Day5';
  num: string;
  dotColor: string;
  shortTitle: string;
  tag: string;
  title: string;
  coverage: string;
  videoSummary: string;
  cheatSheetGoal: string;
  calculatorDrill: string;
  blogRoute?: 'blog-ch1' | 'blog-ch2' | 'blog-ch3';
  slots: ScheduleSlot[];
  checklist: { id: string; text: string }[];
}

export interface FormulaCardItem {
  id: string;
  title: string;
  latex: string;
  note: string;
}

export const DAY_PLANS: DayPlan[] = [
  {
    id: 'day1',
    dayFolder: 'Day1',
    num: '01',
    dotColor: 'var(--qi-k-chat)',
    shortTitle: 'Day 1 · 证明与线代',
    tag: 'DAY 1 · 线代底层直觉 + 开卷手册 P1–P2',
    title: '数学证明 + 向量空间、基变换、特征值与正交最小二乘',
    coverage: 'Lecture 1 – 3 + Assignment 1 (Q1–Q4)',
    videoSummary: '16 部本地视频 (1.5x 约 4.0h) + 实战 3.5h',
    cheatSheetGoal:
      '(1) 5 种证明英文句式模板；(2) 基变换列规则 [x]_W = P[x]_R 与算子矩阵列公式 [L(u_i)]_v；(3) 内积 4 公理检查表；(4) Gram–Schmidt 递推式 + 最小二乘正规方程步骤卡。',
    calculatorDrill:
      '用计算器 Matrix / Vector 模式实操：向量点积与模长、2×2 / 3×3 矩阵乘法与求逆（专治最小二乘 (AᵀA)⁻¹Aᵀb 一步出数）、复数模角运算。',
    blogRoute: 'blog-ch1',
    slots: [
      {
        period: '上午',
        timeRange: '09:00 – 09:50',
        duration: '50 分钟',
        topic: 'L1：数学符号与 5 大证明方法',
        pdfs: [{ id: 'Lecture 1 part 2', label: 'L1P2' }],
        videoGroups: [
          { codes: ['D1_01', 'D1_02', 'D1_03', 'D1_04', 'D1_05'] },
          { tag: '原课导学', tagTone: 'muted', codes: ['L1'] },
        ],
        drills: [
          '将 L1P2 P24–34 的 5 类证明「开头固定句式 + 关键步骤」摘录成半页英文模板放进开卷册，无需死背。',
          '结合精讲博客第 1 章，把 √2 无理数与奇数和归纳法走一遍。',
        ],
      },
      {
        period: '上午',
        timeRange: '10:00 – 12:10',
        duration: '130 分钟',
        topic: 'L2：向量空间、基变换、线性映射矩阵表示、特征值',
        pdfs: [
          { id: 'Lecture 2 part 1', label: 'L2P1' },
          { id: 'Lecture 2 part 2', label: 'L2P2' },
        ],
        videoGroups: [
          { tag: '3B1B 直觉', tagTone: 'core', codes: ['D1_06', 'D1_07', 'D1_09', 'D1_10'] },
          { tag: 'MIT 精讲', tagTone: 'core', codes: ['D1_11', 'D1_15'] },
          { tag: '原课导学', tagTone: 'muted', codes: ['L2'] },
        ],
        drills: [
          '对照 L2P2 P7–8 & P15–17，写通「求换基矩阵 P」和「求算子矩阵表示 A」的 3 步固定流程。',
          '用 L2P2 P23–24 练一遍复特征值求解（计算器核对二次方程复根）。',
        ],
      },
      {
        period: '下午',
        timeRange: '14:00 – 16:40',
        duration: '160 分钟',
        topic: 'L3：内积、正交投影、Gram–Schmidt 与最小二乘',
        pdfs: [
          { id: 'Lecture 3 part 1-Inner Product Space', label: 'L3P1' },
          { id: 'Lecture 3 part 2-Orthogonal and Least Squares', label: 'L3P2' },
        ],
        videoGroups: [
          { tag: '直觉', tagTone: 'muted', codes: ['D1_08'] },
          { tag: 'MIT 投影三连', tagTone: 'core', codes: ['D1_12', 'D1_13', 'D1_14'] },
          { tag: '精剪例题', tagTone: 'drill', codes: ['D1_16'] },
          { tag: '原课导学', tagTone: 'muted', codes: ['L3'] },
        ],
        drills: [
          '手算 L3P2 P31–32 三维向量 Gram–Schmidt 与 P41–43 最小二乘，并用计算器直接求 (AᵀA)⁻¹Aᵀb 对答案。',
        ],
      },
      {
        period: '晚上',
        timeRange: '19:30 – 22:00',
        duration: '150 分钟',
        topic: '真题实战：独立拿下 Assignment 1 Q1–Q4 (60 分)',
        pdfs: [{ id: 'Assignment 1', label: 'Assignment 1' }],
        videoGroups: [
          {
            tag: '作业母题',
            tagTone: 'drill',
            codes: [],
            note: '闭卷查自己的手册 P1–P2，卡壳即对照精讲博客第 2、3 章的逐步拆解。',
          },
        ],
        drills: [
          '独立完成 Q1 (线性映射换基)、Q2 (正交投影)、Q3 (单位正交基与 Q⁻¹=Qᵀ)、Q4 (移动机器人旋转换基 + 2D 最小二乘)。',
        ],
      },
    ],
    checklist: [
      { id: 'd1_c1', text: '不靠记忆、仅看自制手册 P1–P2，独立写出 A1 Q1–Q4 完整步骤' },
      { id: 'd1_c2', text: '能熟练用计算器在 60 秒内算出 2×2 最小二乘解 (AᵀA)⁻¹Aᵀb' },
      { id: 'd1_c3', text: '熟练使用正交基系数捷径 w = Σ⟨w, uᵢ⟩uᵢ，不再硬解线性方程组' },
      { id: 'd1_c4', text: '理解矩阵表示 A 的每一列都是基向量映射后的新坐标 [L(uᵢ)]_v' },
    ],
  },
  {
    id: 'day2',
    dayFolder: 'Day2',
    num: '02',
    dotColor: 'var(--qi-k-files)',
    shortTitle: 'Day 2 · 分解与位姿',
    tag: 'DAY 2 · 矩阵分解 40 分大题 + 空间位姿变换',
    title: 'LU / QR / Cholesky / 谱分解 / SVD + 旋转与齐次变换',
    coverage: 'Lecture 4 + Lecture 5 Part 1 + Assignment 1 Q5 (40 分)',
    videoSummary: '14 部本地视频 (含 LU/QR 精剪，1.5x 约 3.2h) + 实战 3.5h',
    cheatSheetGoal:
      '(1) 五大矩阵分解适用条件与步骤速查表；(2) SVD 求 U、Σ、V 符号防坑步骤卡；(3) 正定矩阵 4 大等价判定；(4) 3D 基本旋转矩阵 Rx/Ry/Rz 与齐次逆矩阵公式。',
    calculatorDrill:
      '用计算器求 2×2/3×3 特征根，并用矩阵乘法一键验算 L·U = A、Q·R = A 与 U·Σ·Vᵀ = A，零符号错误！',
    slots: [
      {
        period: '上午',
        timeRange: '09:00 – 10:45',
        duration: '105 分钟',
        topic: 'L4P1：LU、Cholesky、QR 分解手算与验算',
        pdfs: [{ id: 'Lecture 4 part 1-Matrix Decomposition', label: 'L4P1' }],
        videoGroups: [
          { tag: '精剪直达', tagTone: 'core', codes: ['D2_01', 'D2_02', 'D2_03'] },
          { tag: '原课导学', tagTone: 'muted', codes: ['L4'] },
        ],
        drills: [
          '将 LU / Cholesky / QR 各自 3 行操作口诀整理进手册 P3；用计算器把 L·U 与 Q·R 乘回原矩阵验算。',
        ],
      },
      {
        period: '上午',
        timeRange: '11:00 – 12:30',
        duration: '90 分钟',
        topic: 'L4P2：对称矩阵、正定性、二次型与谱分解',
        pdfs: [{ id: 'Lecture 4 part 2-Spectral and SVD', label: 'L4P2' }],
        videoGroups: [
          { tag: 'MIT 核心', tagTone: 'core', codes: ['D2_04', 'D2_05', 'D2_06'] },
        ],
        drills: [
          '背熟正定 4 判据：特征值全正 / 顺序主子式全正 / xᵀAx > 0 / Cholesky 存在。',
        ],
      },
      {
        period: '下午',
        timeRange: '14:00 – 16:30',
        duration: '150 分钟',
        topic: 'L4P2：奇异值分解 SVD + 伪逆 + A1 Q5 (40 分压轴)',
        pdfs: [
          { id: 'Lecture 4 part 2-Spectral and SVD', label: 'L4P2' },
          { id: 'Assignment 1', label: 'A1 Q5' },
        ],
        videoGroups: [
          { tag: 'SVD 必看', tagTone: 'core', codes: ['D2_07', 'D2_08', 'D2_09', 'D2_10'] },
        ],
        drills: [
          '核心防坑：务必由 uᵢ = (1/σᵢ)Avᵢ 生成左奇异向量，绝不分别独立求 AᵀA 与 AAᵀ 后乱配符号！',
          '独立打通 A1 Q5 全部 5 小问并乘回 UΣVᵀ = A 验算。',
        ],
      },
      {
        period: '晚上',
        timeRange: '19:30 – 21:30',
        duration: '120 分钟',
        topic: 'L5P1：机器人空间旋转矩阵、欧拉角与齐次变换',
        pdfs: [{ id: 'Lecture 5 part 1-Robot Kinematics(1)', label: 'L5P1' }],
        videoGroups: [
          { tag: '林沛群精讲', tagTone: 'core', codes: ['D2_11', 'D2_12', 'D2_13', 'D2_14'] },
        ],
        drills: [
          '记死铁律：绕固定坐标系旋转 = 左乘，绕当前动坐标系旋转 = 右乘；写熟 T⁻¹ = [Rᵀ, -Rᵀd; 0, 1]。',
        ],
      },
    ],
    checklist: [
      { id: 'd2_c1', text: '完整攻克 Assignment 1 Q5 (40 分) 且 UΣVᵀ 乘回验算 100% 吻合' },
      { id: 'd2_c2', text: '分清谱分解 (仅方阵/对称阵) 与 SVD (任意 m×n 矩阵) 的异同' },
      { id: 'd2_c3', text: '1 分钟内写出 3D 绕 X/Y/Z 旋转矩阵与 4×4 齐次变换矩阵的逆' },
      { id: 'd2_c4', text: '整理好开卷手册 P3–P4（矩阵分解总表 + 位姿变换公式卡）' },
    ],
  },
  {
    id: 'day3',
    dayFolder: 'Day3',
    num: '03',
    dotColor: 'var(--qi-k-mem)',
    shortTitle: 'Day 3 · DH 与运动学',
    tag: 'DAY 3 · 标准 SDH 避坑 + 解析/数值逆运动学',
    title: '标准 DH (SDH) 正运动学、解析 IK、雅可比与伪逆数值 IK',
    coverage: 'Lecture 5 Part 2 + Lecture 6 Part 1 & 2',
    videoSummary: '9 部本地视频 (含 2 部精剪，1.5x 约 1.5h) + 手推演练 3.5h',
    cheatSheetGoal:
      '(1) 标准 DH 建系 6 步图解与 4×4 变换通式；(2) 平面 2R/3R 几何法解析 IK 完整模板（含肘上/肘下双解）；(3) 几何雅可比列公式与伪逆数值 IK 迭代步骤。',
    calculatorDrill:
      '切换 DEG/RAD 模式防坑；用计算器核算 atan2 象限角、余弦定理求 θ₂ 与 2×3 雅可比右伪逆 J⁺ = Jᵀ(JJᵀ)⁻¹。',
    slots: [
      {
        period: '上午',
        timeRange: '09:00 – 11:30',
        duration: '150 分钟',
        topic: 'L5P2：标准 DH (SDH) 建系规则与 2R / 3R 正运动学',
        pdfs: [{ id: 'Lecture 5 part 2-More Forward Kinematics', label: 'L5P2' }],
        videoGroups: [
          { tag: 'SDH 专治', tagTone: 'warn', codes: ['D3_01', 'D3_02'] },
          { tag: '原课导学', tagTone: 'muted', codes: ['L5'] },
        ],
        drills: [
          '严格对齐 L5P2 P22–29（Spong 标准 DH）：zᵢ 沿关节 i+1 轴，ⁱ⁻¹Tᵢ = Rot(z,θᵢ)Trans(z,dᵢ)Trans(x,aᵢ)Rot(x,αᵢ)，绝不混用改良 DH！',
        ],
      },
      {
        period: '下午',
        timeRange: '14:00 – 16:30',
        duration: '150 分钟',
        topic: 'L6P1：解析逆运动学 (IK) 几何法与代数解耦',
        pdfs: [{ id: 'Lecture 6 part 1-Inverse Kinematics', label: 'L6P1' }],
        videoGroups: [
          { tag: '林沛群 IK', tagTone: 'core', codes: ['D3_03', 'D3_04', 'D3_05', 'D3_06'] },
          { tag: '原课导学', tagTone: 'muted', codes: ['L6'] },
        ],
        drills: [
          '手推 L6P1 平面 2R/3R 余弦定理求解 θ₂（注意 ± 双解与工作空间可达条件）及 Pieper 准则腕部解耦。',
        ],
      },
      {
        period: '晚上',
        timeRange: '19:30 – 21:30',
        duration: '120 分钟',
        topic: 'L6P2：雅可比矩阵、奇异点与伪逆数值 IK 迭代',
        pdfs: [{ id: 'Lecture 6 part 2-Numerical IK using Inverse Jacobian', label: 'L6P2' }],
        videoGroups: [
          { tag: '精剪直达', tagTone: 'core', codes: ['D3_07', 'D3_08', 'D3_09'] },
        ],
        drills: [
          '亲手走一遍数值 IK 单步迭代：算 f(q₀) → 算误差 e = x_d - f(q₀) → 算 J(q₀) 与伪逆 J⁺ → 更新 q₁ = q₀ + J⁺e。',
        ],
      },
    ],
    checklist: [
      { id: 'd3_c1', text: '能独立给平面 2R/3R 与 Stanford 臂建立标准 SDH 坐标系并填表' },
      { id: 'd3_c2', text: '掌握 2R 解析 IK 双解计算，明确 atan2 与 cos⁻¹ 象限取法' },
      { id: 'd3_c3', text: '能由末端位置偏导与几何列公式两种方法写出 2R 雅可比并找奇异点' },
      { id: 'd3_c4', text: '能手算 1 步伪逆数值 IK 迭代并用计算器验证误差下降' },
    ],
  },
  {
    id: 'day4',
    dayFolder: 'Day4',
    num: '04',
    dotColor: 'var(--qi-k-tools)',
    shortTitle: 'Day 4 · 动力学控制',
    tag: 'DAY 4 · 刚体/2R 拉格朗日动力学 + 二阶控制/PID/李雅普诺夫',
    title: '惯性张量、欧拉-拉格朗日方程 + 阻尼 ODE、PID 与李雅普诺夫',
    coverage: 'Lecture 7 Part 1 & 2 + Lecture 8 Part 1 & 2',
    videoSummary: '16 部本地视频 (含 PID 精剪，1.5x 约 1.9h) + 手推 3.5h',
    cheatSheetGoal:
      '(1) 虚功原理 τ = JᵀF、长方体惯性张量模板；(2) 平面 2R 拉格朗日 5 步完整模板与 M, V, G 拆解；(3) 二阶 ODE 三阻尼通解表、PID 消静差证明与 Lyapunov 能量函数模板。',
    calculatorDrill:
      '用计算器 Equation 解 mr² + br + k = 0（实根/重根/复根一键出 α ± βi）；联立初值解 C₁, C₂，核算阻尼比与静差。',
    slots: [
      {
        period: '上午',
        timeRange: '08:45 – 12:00',
        duration: '195 分钟',
        topic: 'L7：刚体运动、惯性张量、牛顿-欧拉与拉格朗日动力学',
        pdfs: [
          { id: 'Lecture 7 part 1-Dynamics', label: 'L7P1' },
          { id: 'Lecture 7 part 2-Dynamics Newton-Eular and Lagrangian', label: 'L7P2' },
        ],
        videoGroups: [
          { tag: '林沛群动力学', tagTone: 'core', codes: ['D4_01', 'D4_02', 'D4_03', 'D4_04'] },
          { tag: '递推 & 2R 手推', tagTone: 'drill', codes: ['D4_05', 'D4_06'] },
          { tag: '原课导学 (含订正)', tagTone: 'warn', codes: ['L7'], note: '已标出 L7P1·21 小笔误订正' },
        ],
        drills: [
          '必练母题：亲手用拉格朗日 5 步走完 L7P2 P36–41 平面 2R（质心 → 求导算 v² → K, P → L = K - P → 整理 M(θ)θ̈ + V + G = τ）。',
        ],
      },
      {
        period: '下午',
        timeRange: '14:00 – 16:45',
        duration: '165 分钟',
        topic: 'L8P1：二阶系统阻尼、视觉伺服、开闭环与 PID 控制',
        pdfs: [{ id: 'Lecture 8 part 1-Robot Control', label: 'L8P1' }],
        videoGroups: [
          { tag: 'DR_CAN 自控', tagTone: 'core', codes: ['D4_07', 'D4_08', 'D4_09', 'D4_10'] },
          { tag: 'PID 实战', tagTone: 'drill', codes: ['D4_11', 'D4_12', 'D4_13'] },
        ],
        drills: [
          '将 L8P2 P2 ODE Cheatsheet + L8P1 P19–21 三种阻尼通解印入开卷册 P8；整理 PID 消常值扰动静差 4 行证明。',
        ],
      },
      {
        period: '晚上',
        timeRange: '19:30 – 21:45',
        duration: '135 分钟',
        topic: 'L8P2：机械臂计算力矩控制 + 李雅普诺夫第二法稳定性',
        pdfs: [{ id: 'Lecture 8 part 2-Control Case Study', label: 'L8P2' }],
        videoGroups: [
          { tag: '核心控制', tagTone: 'core', codes: ['D4_14', 'D4_15', 'D4_16'] },
          { tag: '原课导学 (含订正)', tagTone: 'warn', codes: ['L8'], note: '已标出 L8P1·22 & L8P2·13 订正' },
        ],
        drills: [
          '收录计算力矩法 τ = M(θ̈_d + K_v ė + K_p e) + V + G + F，以及构造 V > 0 证 V̇ ≤ 0 的 Lyapunov 标准四步。',
        ],
      },
    ],
    checklist: [
      { id: 'd4_c1', text: '能按 5 步模板无错推导出平面 2R 机械臂的 M(θ)、V(θ,θ̇) 与 G(θ)' },
      { id: 'd4_c2', text: '1 分钟内查手册+用计算器判定欠/临界/过阻尼并写出闭式解' },
      { id: 'd4_c3', text: '会证明加积分项 I 后能彻底消除常值扰动下的稳态误差' },
      { id: 'd4_c4', text: '已用红笔在打印课件上订正 L7P1·21、L8P1·22、L8P2·13 三处小笔误' },
    ],
  },
  {
    id: 'day5',
    dayFolder: 'Day5',
    num: '05',
    dotColor: 'var(--qi-k-sys)',
    shortTitle: 'Day 5 · 观测与卡尔曼',
    tag: 'DAY 5 · 状态观测器 + 概率高斯/卡尔曼 + 开卷装订全真模考',
    title: '可观测性、Luenberger 观测器、多元高斯与卡尔曼滤波',
    coverage: 'Lecture 9 + Lecture 10 Part 1 & 2 + 全真模考',
    videoSummary: '11 部本地视频 (含观测器精剪，1.5x 约 1.5h) + 装订模考 4h',
    cheatSheetGoal:
      '(1) 可观测性矩阵 Q_o 判秩与极点配置求 L 模板；(2) 分离原理框图；(3) 贝叶斯、均值/协方差矩阵、多元高斯 PDF 与卡尔曼滤波 5 公式卡片。',
    calculatorDrill:
      '用计算器求 3×3 可观测性矩阵行列式 det(Q_o) 判满秩，展开特征多项式核对观测器增益 L 与卡尔曼增益 K 数值。',
    slots: [
      {
        period: '上午',
        timeRange: '09:00 – 11:30',
        duration: '150 分钟',
        topic: 'L9 + L10P1：可观测性、全维状态观测器与分离原理',
        pdfs: [
          { id: 'Lecture 9 Observers', label: 'L9' },
          { id: 'Lecture 10 part 1-State Observer', label: 'L10P1' },
        ],
        videoGroups: [
          { tag: 'DR_CAN 观测器', tagTone: 'core', codes: ['D5_01', 'D5_02', 'D5_03', 'D5_04'] },
          { tag: '原课导学', tagTone: 'muted', codes: ['L9', 'L10'] },
        ],
        drills: [
          '必会大题模板：写 Q_o = [C; CA; ...] 判满秩 → 令 det(sI - (A - LC)) 等于期望极点多项式 → 对比同次幂系数解出增益矩阵 L。',
        ],
      },
      {
        period: '下午',
        timeRange: '13:30 – 16:00',
        duration: '150 分钟',
        topic: 'L10P2：贝叶斯推断、协方差、多元高斯与卡尔曼滤波',
        pdfs: [{ id: 'Lecture 10 part 2-Probability for Stochastic Estimation', label: 'L10P2' }],
        videoGroups: [
          { tag: '概率与卡尔曼 6 讲', tagTone: 'core', codes: ['D5_05', 'D5_06', 'D5_07', 'D5_08', 'D5_09', 'D5_10', 'D5_11'] },
        ],
        drills: [
          '整理 1D → 多维卡尔曼滤波预测 (Prediction) 与更新 (Update) 5 步闭环公式入开卷册 P10。',
        ],
      },
      {
        period: '晚上',
        timeRange: '19:00 – 21:30',
        duration: '150 分钟',
        topic: '终极开卷资料装订贴标 + 120 分钟计时模考',
        pdfs: [{ id: 'Assignment 1', label: 'Assignment 1' }],
        videoGroups: [
          {
            tag: '考前演练',
            tagTone: 'drill',
            codes: [],
            note: '仅带打印装订好的开卷册 + 考试同款计算器，严禁电子设备，限时 120 分钟模拟。',
          },
        ],
        drills: [
          '给开卷手册贴彩色章节索引贴（L1–L10 + A1–A3），做到读题 10 秒内翻到对应公式与步骤模板。',
          '检查随身物品：校园卡 Student ID、科学计算器（核对电池与模式）、全套纸质开卷册。',
        ],
      },
    ],
    checklist: [
      { id: 'd5_c1', text: '能独立完成可观测性判秩 + 极点配置求解观测器增益 L 的完整计算' },
      { id: 'd5_c2', text: '理解分离原理：状态反馈 K 与观测器增益 L 的极点可分别独立配置' },
      { id: 'd5_c3', text: '理清贝叶斯后验、多元高斯协方差与卡尔曼滤波「预测-融合-更新」直觉' },
      { id: 'd5_c4', text: '完成开卷手册最终装订贴标并通过 120 分钟纯纸质+计算器演练' },
    ],
  },
];

export const FORMULA_CARDS: FormulaCardItem[] = [
  {
    id: 'f1',
    title: '1. 正交投影与最小二乘 (L3 / A1 Q2, Q4)',
    latex: String.raw`\operatorname{proj}_{\mathbf{v}}(\mathbf{u}) = \frac{\langle \mathbf{u}, \mathbf{v}\rangle}{\langle \mathbf{v}, \mathbf{v}\rangle}\mathbf{v}, \qquad \mathbf{A}^T\mathbf{A}\hat{\mathbf{x}} = \mathbf{A}^T\mathbf{b} \implies \hat{\mathbf{x}} = (\mathbf{A}^T\mathbf{A})^{-1}\mathbf{A}^T\mathbf{b}`,
    note: '用 QR 分解解最小二乘：R x̂ = Qᵀb；考试用计算器直接一步求 (AᵀA)⁻¹Aᵀb。',
  },
  {
    id: 'f2',
    title: '2. 奇异值分解 SVD 与伪逆 (L4, L6 / A1 Q5)',
    latex: String.raw`\mathbf{A} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^T = \sum_{i} \sigma_i \mathbf{u}_i \mathbf{v}_i^T, \qquad \mathbf{u}_i = \frac{1}{\sigma_i}\mathbf{A}\mathbf{v}_i, \qquad \mathbf{J}^+ = \mathbf{V}\boldsymbol{\Sigma}^+\mathbf{U}^T`,
    note: '满列秩 J⁺ = (JᵀJ)⁻¹Jᵀ；满行秩 J⁺ = Jᵀ(JJᵀ)⁻¹；算完务必乘回验算 UΣVᵀ = A！',
  },
  {
    id: 'f3',
    title: '3. 标准 DH (SDH) 变换与齐次逆 (L5)',
    latex: String.raw`{}^{i-1}\mathbf{T}_i = \operatorname{Rot}(z,\theta_i)\operatorname{Trans}(z,d_i)\operatorname{Trans}(x,a_i)\operatorname{Rot}(x,\alpha_i), \qquad \mathbf{T}^{-1} = \begin{bmatrix}\mathbf{R}^T & -\mathbf{R}^T\mathbf{d}\\ \mathbf{0} & 1\end{bmatrix}`,
    note: '绕固定系 = 左乘，绕动系 = 右乘；本课严格采用 Spong 标准 DH。',
  },
  {
    id: 'f4',
    title: '4. 几何雅可比列公式与数值 IK (L6–L7)',
    latex: String.raw`\mathbf{J}_i^{\text{rev}} = \begin{bmatrix}\mathbf{z}_{i-1}\times(\mathbf{p}_e - \mathbf{p}_{i-1})\\ \mathbf{z}_{i-1}\end{bmatrix}, \quad \boldsymbol{\tau} = \mathbf{J}^T\mathbf{F}, \quad \mathbf{q}_{k+1} = \mathbf{q}_k + \mathbf{J}^+(\mathbf{x}_d - \mathbf{f}(\mathbf{q}_k))`,
    note: '移动关节列向量为 [z_{i-1}; 0]；速度映射 [v; ω] = J(q)q̇。',
  },
  {
    id: 'f5',
    title: '5. 欧拉–拉格朗日动力学方程 (L7)',
    latex: String.raw`\mathcal{L} = K - P, \qquad \frac{d}{dt}\!\left(\frac{\partial \mathcal{L}}{\partial \dot{q}_i}\right) - \frac{\partial \mathcal{L}}{\partial q_i} = \tau_i \implies \mathbf{M}(\mathbf{q})\ddot{\mathbf{q}} + \mathbf{V}(\mathbf{q},\dot{\mathbf{q}}) + \mathbf{G}(\mathbf{q}) = \boldsymbol{\tau}`,
    note: '5 步铁律：写质心坐标 (xᵢ, yᵢ) → 对 t 求导算 vᵢ² → 写 K, P → 求偏导 → 按 q̈ 归类整理矩阵。',
  },
  {
    id: 'f6',
    title: '6. 二阶阻尼、计算力矩与李雅普诺夫 (L8)',
    latex: String.raw`m\ddot{x} + b\dot{x} + kx = f, \qquad \boldsymbol{\tau} = \mathbf{M}(\ddot{\boldsymbol{\theta}}_d + \mathbf{K}_v\dot{\mathbf{e}} + \mathbf{K}_p\mathbf{e}) + \mathbf{V} + \mathbf{G} + \mathbf{F}`,
    note: '过阻尼 b² > 4mk，欠阻尼 b² < 4mk，临界 b² = 4mk；Lyapunov：构造 V > 0 证 V̇ ≤ 0。',
  },
  {
    id: 'f7',
    title: '7. 可观测性矩阵与全维状态观测器 (L9–L10P1)',
    latex: String.raw`\mathcal{Q}_o = \begin{bmatrix}\mathbf{C}\\ \mathbf{C}\mathbf{A}\\ \vdots\\ \mathbf{C}\mathbf{A}^{n-1}\end{bmatrix}, \qquad \dot{\hat{\mathbf{x}}} = \mathbf{A}\hat{\mathbf{x}} + \mathbf{B}\mathbf{u} + \mathbf{L}(\mathbf{y} - \mathbf{C}\hat{\mathbf{x}}), \qquad \dot{\mathbf{e}} = (\mathbf{A} - \mathbf{L}\mathbf{C})\mathbf{e}`,
    note: '求增益 L：令 det(sI - (A - LC)) = (s - λ₁)···(s - λₙ) 对比同次幂系数即可。',
  },
  {
    id: 'f8',
    title: '8. 贝叶斯推断与多元高斯分布 (L10P2)',
    latex: String.raw`p(\mathbf{x}\mid\mathbf{y}) = \frac{p(\mathbf{y}\mid\mathbf{x})p(\mathbf{x})}{p(\mathbf{y})}, \qquad p(\mathbf{x}\mid\boldsymbol{\mu},\boldsymbol{\Sigma}) = \frac{1}{\sqrt{(2\pi)^N\det\boldsymbol{\Sigma}}}\exp\!\left(-\tfrac{1}{2}(\mathbf{x}-\boldsymbol{\mu})^T\boldsymbol{\Sigma}^{-1}(\mathbf{x}-\boldsymbol{\mu})\right)`,
    note: '均值 μ = E[x]，协方差 Σ = E[(x - μ)(x - μ)ᵀ]；离散含噪状态：x_k = F_k x_{k-1} + B_k u_k + w_k。',
  },
];
