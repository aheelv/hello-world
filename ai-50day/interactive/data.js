/* ============================================================
   AI50 · 50天学习计划数据
   结构：phases（阶段）→ weeks（7周）→ days（49天）+ finale（第50天）
   每日任务分「保底 core」与「进阶加餐 stretch」，分钟数写在 t 字段
   ============================================================ */
window.AI50 = {
  meta: {
    title: "50天 AI 跃迁计划",
    subtitle: "AI × 系统工程 × 管理",
    totalDays: 50
  },

  phases: {
    1: { name: "筑基 · 内功", range: "W1–W2", desc: "把数学、代码与模型原理重新连成体系" },
    2: { name: "造物 · 应用", range: "W3–W4", desc: "拆开大模型，再亲手造一个可评测的 AI 系统" },
    3: { name: "成学 · 转化", range: "W5–终章", desc: "从交叉点找问题，把学习变成论文、课题与课程" }
  },

  /* 能力画像：示例基线 → 50天目标（0–10）。第1天请校准为真实自评。 */
  chart: [
    { key: "math", label: "AI 数学与模型直觉", start: 4.0, target: 7.5, evidence: "能白板推导交叉熵、梯度下降与 Attention 的数据流" },
    { key: "llm", label: "深度学习与大模型原理", start: 3.5, target: 7.5, evidence: "手写 Attention、训练 mini-GPT、讲清 LLM 生命周期" },
    { key: "app", label: "LLM 应用架构与评测", start: 5.0, target: 8.5, evidence: "研究助理 v1（RAG + 工具调用）+ 评测报告 + 红队清单" },
    { key: "se", label: "AI × 系统工程研究", start: 3.0, target: 7.0, evidence: "需求 / 架构 / V&V 小实验 + 研究选题卡 + 20 篇文献矩阵" },
    { key: "mgmt", label: "AI × 管理研究范式", start: 3.5, target: 7.0, evidence: "工作论文提案 + 2×2 实验设计 + 因果识别策略备忘" },
    { key: "academic", label: "学术产出与项目申报", start: 3.0, target: 6.5, evidence: "论文初稿 v0.5 + 课题申报书 v1 + 技术路线图" },
    { key: "teaching", label: "教学转化与课程创新", start: 6.0, target: 8.5, evidence: "4 模块教学重构包 + 2 学时教案 + 财经特色案例" }
  ],

  weeks: [
    /* ============================ WEEK 1 ============================ */
    {
      id: "w1", num: 1, phase: 1, short: "地基",
      theme: "地基重构",
      subtitle: "数学直觉 × Python / PyTorch × AI 全景",
      en: "REBUILD THE FOUNDATION",
      question: "如何用架构师的系统视角，把数学、代码与 AI 全景连成一张可复用的地图？",
      why: "不追求数学系式的完备，只建立“够用、能推导、能落到代码”的直觉；同时把 Python 与 PyTorch 练成第二母语。第一周不碰花哨应用，先修好地基与坐标系。",
      output: { name: "AI 知识地图 v1 + 基线自评 + 实验仓库", detail: "一张图看清 AI 技术栈，一份真实的能力基线，一个能持续提交的代码仓库。" },
      days: [
        {
          d: 1, kind: "规划", title: "定标：绘制地图，建立基线",
          goal: "把“我想学 AI”拆成可检验的 50 天路线，并搭好学习与产出的最小环境。",
          core: [
            { t: "10′", text: "写下 3 个真实问题（教学、科研、职业各 1 个），以及 50 天后可验收的 3 个成果。" },
            { t: "20′", text: "完成 7 维能力基线自评（以本页“能力画像”为参照，按 0–10 打分），保存为 00-baseline.md。" },
            { t: "30′", text: "搭环境：Python 3.11+、Jupyter / VS Code、PyTorch、Git 仓库 ai50-sprint；跑通 “Hello Tensor” 并完成首次 commit。" }
          ],
          stretch: [
            { t: "20′", text: "通读本页 50 天路线，按校历把启动日、出行日、必须休息日写进日历。" },
            { t: "25′", text: "读 Chip Huyen《AI Engineering》第 1–2 章，记下 5 个“AI 应用与传统软件不同”的点。" }
          ],
          deliver: "仓库 ai50-sprint + 00-baseline.md（3 个问题 / 7 维自评 / 3 个验收成果）",
          res: "本页“能力画像”；《AI Engineering》Ch.1–2；PyTorch 官方安装指引"
        },
        {
          d: 2, kind: "概念", title: "线性代数：把矩阵当成“批量变换”",
          goal: "从几何与工程两个角度理解向量空间、矩阵乘法、特征分解与 SVD，并知道它们在大模型里出现在哪里。",
          core: [
            { t: "15′", text: "看 3Blue1Brown《线性代数的本质》选集：向量、线性变换、矩阵乘法、行列式。" },
            { t: "20′", text: "手推并理解：PCA = 中心化 + 协方差矩阵特征分解 = SVD。" },
            { t: "25′", text: "用 NumPy 从零实现 PCA（不调 sklearn），在随机 3 维数据上降维并画图。" }
          ],
          stretch: [
            { t: "20′", text: "用 SVD 做一张小图的低秩压缩，观察 rank 与重建误差的关系。" },
            { t: "10′", text: "写 5 张“矩阵概念 → AI 对应物”卡片：embedding、attention、LoRA 低秩适配等。" }
          ],
          deliver: "01_pca_numpy.ipynb + 5 张概念卡片",
          res: "3Blue1Brown《线性代数的本质》；D2L 线性代数章节；NumPy linalg.svd"
        },
        {
          d: 3, kind: "概念", title: "概率与信息论：模型到底在优化什么",
          goal: "打通条件概率 → 贝叶斯 → 最大似然 → 交叉熵 / KL 散度这条链，理解 loss 从哪里来。",
          core: [
            { t: "20′", text: "复习条件概率、贝叶斯公式、期望 / 方差 / 协方差；理解 MLE 与 MAP 的区别。" },
            { t: "20′", text: "手推伯努利与高斯分布下的最大似然，对应到二元交叉熵与 MSE。" },
            { t: "20′", text: "用 NumPy 实现带 Laplace 平滑的朴素贝叶斯文本分类（20 条短句即可），比较平滑前后结果。" }
          ],
          stretch: [
            { t: "20′", text: "写 1 页推导：softmax + 交叉熵的梯度为什么是“预测 − 真实”。" },
            { t: "15′", text: "用 KL 散度解释语言模型的训练目标与知识蒸馏（distillation）。" }
          ],
          deliver: "02_probability.ipynb + 交叉熵梯度推导卡",
          res: "3Blue1Brown 概率 / 信息论相关视频；D2L 概率与信息论；《统计学习方法》第 1–2 章选读"
        },
        {
          d: 4, kind: "实验", title: "优化：从运筹学的视角看梯度下降",
          goal: "把“优化”从运筹学课堂接到深度学习：无约束 / 约束、凸 / 非凸、梯度下降、学习率、随机梯度。",
          core: [
            { t: "15′", text: "对照运筹学：线性规划（单纯形 / 内点）vs 非线性规划 vs 梯度下降，写一张“优化方法选型表”。" },
            { t: "25′", text: "NumPy 手写梯度下降拟合 y = ax + b，记录学习率 0.001 / 0.01 / 0.1 / 1.0 的 loss 曲线。" },
            { t: "20′", text: "读 D2L“优化算法”概述，理解鞍点、局部极小、动量与 Adam 的动机。" }
          ],
          stretch: [
            { t: "25′", text: "用 SciPy minimize 或 OR-Tools 解一个 3 变量资源分配问题，对比“求解器”与“梯度法”的适用边界。" },
            { t: "10′", text: "写 5 条笔记：深度学习为什么偏爱一阶随机优化？" }
          ],
          deliver: "03_gradient_descent.ipynb + 优化方法选型表",
          res: "D2L 优化算法；3Blue1Brown 微积分 / 梯度下降；你已有的《运筹学》讲义"
        },
        {
          d: 5, kind: "实验", title: "机器学习总览：把管理问题翻译成学习问题",
          goal: "建立机器学习问题分类与评估框架，能用管理语言定义标签、特征、决策与代价。",
          core: [
            { t: "15′", text: "画 ML 全景：监督 / 无监督 / 自监督 / 强化学习；分类 / 回归 / 排序 / 聚类 / 降维。" },
            { t: "20′", text: "精读 D2L“机器学习基础”：模型、损失、优化、过拟合、验证集。" },
            { t: "25′", text: "用 sklearn 在 Breast Cancer 或 Adult 数据集跑通“划分 → 训练 → 评估”，输出 accuracy / precision / recall / F1 与混淆矩阵。" }
          ],
          stretch: [
            { t: "15′", text: "自选一个管理场景（学业预警、客户流失等），填写“管理问题 → ML 问题翻译卡”：决策、标签、特征、误差代价、反馈周期。" },
            { t: "10′", text: "读《AI Engineering》中关于 ML 评估与 LLM 评估差异的小节。" }
          ],
          deliver: "04_ml_pipeline.ipynb + 1 张管理问题翻译卡",
          res: "D2L 机器学习基础；scikit-learn 入门；《AI Engineering》评估章节选读"
        },
        {
          d: 6, kind: "实验", title: "神经网络：手写反向传播，再交给 PyTorch",
          goal: "真正理解计算图、链式法则与自动微分，完成从 NumPy 到 PyTorch 的迁移。",
          core: [
            { t: "15′", text: "看 3Blue1Brown 神经网络系列（结构、梯度下降、反向传播，选 2 集）。" },
            { t: "25′", text: "NumPy 手写 2 层 MLP（ReLU + 交叉熵 / MSE）的前向与反向传播，在 make_moons 上训练。" },
            { t: "20′", text: "用 PyTorch 重写同一模型，逐行对照参数、梯度与 loss，理解 Tensor / autograd / optimizer。" }
          ],
          stretch: [
            { t: "20′", text: "用 torch.autograd 做数值梯度检验，核对你自己手推的梯度。" },
            { t: "10′", text: "写 5 条“Java 架构 → PyTorch”类比：计算图≈DAG 编排、autograd≈AOP 环绕、DataLoader≈批处理管道……" }
          ],
          deliver: "05_mlp_numpy_vs_torch.ipynb + 类比笔记",
          res: "3Blue1Brown 神经网络系列；D2L 多层感知机（从零开始）；PyTorch autograd 文档"
        },
        {
          d: 7, kind: "复盘", review: true, title: "周复盘 01：画出你的 AI 知识地图",
          goal: "把零散概念连成体系，完成第一周输出并校准节奏。",
          core: [
            { t: "20′", text: "用白纸或 Excalidraw 画《AI 知识地图 v1》：数学 → ML → DL → LLM → 应用工程 → 治理，标注“已理解 / 半懂 / 未学”。" },
            { t: "20′", text: "写周复盘：保底 60′ 完成几天？哪天差点断档？最大认知收获与最大困惑各 1 条。" },
            { t: "20′", text: "整理仓库结构，补 README，把笔记改成可检索的 Markdown（标签：#概念 / #代码 / #教学）。" }
          ],
          stretch: [
            { t: "30′", text: "发布第一篇学习札记（公众号 / 知乎 / 飞书 / 课程群皆可，300–600 字）：《一个 Java 架构师眼中的 AI 技术栈》。" },
            { t: "25′", text: "预习下周：浏览 D2L 线性回归 / softmax 回归标题，写下 3 个问题。" }
          ],
          deliver: "知识地图 v1 + 周复盘 #1 + 可选公开札记（作品 W1 启动）",
          res: "Excalidraw / draw.io；D2L；你的学习日志模板"
        }
      ]
    },

    /* ============================ WEEK 2 ============================ */
    {
      id: "w2", num: 2, phase: 1, short: "内功",
      theme: "模型内功",
      subtitle: "经典 ML → 深度学习 → 可信评估",
      en: "FROM CALLING APIS TO UNDERSTANDING MODELS",
      question: "如何从“会调包”进阶到“懂原理、能比较、敢下结论”，并做出第一个可复用的管理数据基准？",
      why: "课堂与审稿人都厌恶“只跑了一个模型就说有效”。这一周建立可复现实验、基线意识、误差分析与可解释性——这是你未来所有实证与设计科学论文的方法论底盘。",
      output: { name: "《管理数据预测基准报告》v1", detail: "含从零实现 notebook、模型对比、误差分析、管理含义与 12 页教学版幻灯片。" },
      days: [
        {
          d: 8, kind: "实验", title: "经典模型：线性模型与分类评估",
          goal: "把逻辑回归弄透，并学会用“决策代价”而不只是准确率来选阈值。",
          core: [
            { t: "15′", text: "复习线性 / 逻辑回归、L1 / L2 正则化、偏差-方差；理解判别式与生成式模型的区别。" },
            { t: "25′", text: "在 UCI 信用违约或学生成绩公开数据上完成逻辑回归基线：特征工程、标准化、分层 5 折交叉验证。" },
            { t: "20′", text: "输出 ROC-AUC、PR-AUC、混淆矩阵与阈值-代价曲线，写 150 字：“如果用于真实管理决策，阈值怎么定？”" }
          ],
          stretch: [
            { t: "20′", text: "用 statsmodels 输出系数、p 值与置信区间，对比 sklearn；写 3 条“统计显著 vs 预测有效”的区别。" },
            { t: "10′", text: "阅读《统计学习方法》逻辑回归与最大熵模型小节。" }
          ],
          deliver: "07_logistic_baseline.ipynb + 阈值决策备忘",
          res: "D2L 线性回归 / softmax 回归；UCI Default of Credit Card Clients / Adult；sklearn 文档"
        },
        {
          d: 9, kind: "实验", title: "树模型与集成学习：表格数据的统治者",
          goal: "掌握 Bagging 与 Boosting 的差异，并能用 SHAP 把“黑箱”讲成管理洞见。",
          core: [
            { t: "15′", text: "理解决策树分裂准则、剪枝、Bagging、Boosting、XGBoost / LightGBM 的差异。" },
            { t: "20′", text: "在 D8 同一数据上训练随机森林与 LightGBM / XGBoost，保持同一折分与评估口径。" },
            { t: "25′", text: "做特征重要性与 SHAP 可解释性分析，写 200 字：“模型发现了什么管理规律？哪些可能是伪相关？”" }
          ],
          stretch: [
            { t: "20′", text: "用 Optuna 做 20 次超参搜索，记录“调参收益 vs 换模型收益”。" },
            { t: "10′", text: "整理模型对比表：AUC / PR-AUC / 训练时间 / 可解释性 / 上线成本。" }
          ],
          deliver: "模型对比表 + SHAP 图 + 误差分析",
          res: "D2L 决策树 / 集成学习；SHAP 官方文档；LightGBM 文档"
        },
        {
          d: 10, kind: "实验", title: "无监督学习：分群、降维与结构发现",
          goal: "会用无监督方法探索管理数据，也知道它们的解释边界。",
          core: [
            { t: "15′", text: "理解 K-Means、层次聚类、DBSCAN、PCA、t-SNE / UMAP 的适用边界。" },
            { t: "20′", text: "用公开客户 / 学生行为数据做标准化 + K-Means（肘部法 / 轮廓系数选 k），描述 3–4 个群体的管理画像。" },
            { t: "25′", text: "用 PCA 做二维可视化并解释方差贡献率；写下提醒：“t-SNE 只用于可视化，不用于距离结论”。" }
          ],
          stretch: [
            { t: "20′", text: "用 UMAP 对照 t-SNE，比较邻居保留与运行时间。" },
            { t: "10′", text: "为《AI 技术应用》设计一个 10 分钟课堂互动：“用 K-Means 给全班同学分群”。" }
          ],
          deliver: "08_clustering.ipynb + 分群画像卡 + 10 分钟课堂互动设计",
          res: "D2L 聚类章节；sklearn 聚类 / 流形学习；UMAP 文档"
        },
        {
          d: 11, kind: "实验", title: "深度学习组件：训练一个网络到底在调什么",
          goal: "用控制变量法理解归一化、优化器、学习率与正则化对训练的真实影响。",
          core: [
            { t: "15′", text: "梳理激活函数、初始化、归一化（BN / LN）、Dropout、优化器（SGD / Momentum / Adam / AdamW）、学习率调度。" },
            { t: "25′", text: "用 PyTorch 在 Fashion-MNIST 上搭 3 层 MLP，跑 10 个 epoch，保存训练 / 验证曲线。" },
            { t: "20′", text: "做消融实验 A：有 / 无 LayerNorm；实验 B：lr=0.1 vs 0.001，记录结论。" }
          ],
          stretch: [
            { t: "25′", text: "加做实验 C：Adam vs AdamW 或有无 Dropout，整理成 3 张“实验结论卡”。" },
            { t: "10′", text: "读 Google《Deep Learning Tuning Playbook》的“加强基线”一节。" }
          ],
          deliver: "09_training_ablation.ipynb + 3 条可复现实验结论",
          res: "D2L 模型训练 / 优化；PyTorch 教程；Google Deep Learning Tuning Playbook"
        },
        {
          d: 12, kind: "实验", title: "卷积网络与表示学习：归纳偏置的力量",
          goal: "理解 CNN 为什么适合图像，以及“预训练 + 微调”为什么在数据稀缺时有效。",
          core: [
            { t: "15′", text: "理解卷积、池化、感受野、残差连接；读 ResNet 论文摘要与结构图。" },
            { t: "20′", text: "用 PyTorch 迁移学习（ResNet18 预训练权重）微调一个 3–5 类小图像数据集（手写数字 / 票据 / 办公垃圾分类均可）。" },
            { t: "25′", text: "对比“从零训练 vs 微调”的准确率与收敛速度，写 150 字解释“预训练为什么省数据”。" }
          ],
          stretch: [
            { t: "25′", text: "用 Grad-CAM 可视化一张错分样本，看模型关注了哪里。" },
            { t: "10′", text: "思考迁移到管理场景：财报图表、票据、合同扫描件分类的可行性与风险。" }
          ],
          deliver: "10_transfer_learning.ipynb + Grad-CAM 图",
          res: "D2L 卷积神经网络 / 现代 CNN；ResNet 论文（He et al., 2016）；torchvision"
        },
        {
          d: 13, kind: "实验", title: "序列模型：从 RNN 到注意力的前夜",
          goal: "理解序列建模的瓶颈，亲手体会“注意力”为什么出现。",
          core: [
            { t: "20′", text: "理解 RNN / LSTM / GRU 的隐状态、梯度消失与爆炸、Seq2Seq 的固定长度瓶颈。" },
            { t: "20′", text: "用 PyTorch 训练字符级 LSTM 语言模型（唐诗或英文短句），生成 50 字采样。" },
            { t: "20′", text: "画出 Encoder–Decoder + Attention 的数据流，解释“注意力解决了什么”。" }
          ],
          stretch: [
            { t: "25′", text: "对比“无注意力 Seq2Seq”与“加注意力”在小语料上的 loss / BLEU（可跑 D2L 对应章节代码）。" },
            { t: "10′", text: "写下你对 Transformer 的 3 个待验证问题。" }
          ],
          deliver: "11_char_lstm.ipynb + Seq2Seq / Attention 结构图",
          res: "D2L 循环神经网络 / 注意力机制；Karpathy《The Unreasonable Effectiveness of RNNs》"
        },
        {
          d: 14, kind: "复盘", review: true, title: "周复盘 02：交付第一份研究级基准报告",
          goal: "完成作品 W2，把实验提升为可复用、可教学、可扩展的研究资产。",
          core: [
            { t: "35′", text: "写《管理数据预测基准报告》v1（3–5 页）：管理问题 → 数据与标签 → 基线 → 模型比较 → 误差分析 → 管理含义 → 局限。" },
            { t: "20′", text: "将报告压缩成 12 页教学版幻灯片：问题、数据、方法、结果、讨论、作业。" },
            { t: "5′", text: "周复盘：对照 D1 目标，检查“可复现性”——别人能否按 README 一键跑通？" }
          ],
          stretch: [
            { t: "25′", text: "把 notebook 整理为 src/ + notebooks/ 结构，写 README 与 requirements.txt。" },
            { t: "15′", text: "请 AI 扮演“挑剔审稿人”挑出 5 个方法漏洞，逐条记录是否成立。" }
          ],
          deliver: "作品 W2《管理数据预测基准报告》v1 + 教学幻灯片 + 周复盘 #2",
          res: "你的 D8–D13 产物；《The Craft of Research》论证结构章节选读"
        }
      ]
    },

    /* ============================ WEEK 3 ============================ */
    {
      id: "w3", num: 3, phase: 2, short: "原理",
      theme: "大模型原理",
      subtitle: "从 Transformer 到对齐与推理模型",
      en: "HOW LARGE LANGUAGE MODELS WORK",
      question: "大模型的“智能”从何而来、边界在哪，如何向学生讲清楚而不神秘化？",
      why: "你是 AI 课教师，不能停留在“提示词技巧”。必须把 tokenization、Attention、预训练 / 后训练、推理与幻觉讲成一条因果链——这也是未来做“可信 AI4SE”的底层语言。",
      output: { name: "《LLM 是怎么工作的》30 分钟教学讲义", detail: "含手写 Attention 热力图、mini-GPT 生成样例、课堂 demo 脚本与常见误解清单。" },
      days: [
        {
          d: 15, kind: "概念", title: "Tokenization 与 Transformer 总览",
          goal: "建立大模型的整体数据流，并意识到 tokenizer 本身就是中文场景的成本与安全变量。",
          core: [
            { t: "20′", text: "通读《Attention Is All You Need》摘要 / 引言 / 模型结构图 + The Illustrated Transformer 前半。" },
            { t: "20′", text: "用 tiktoken 或 Hugging Face tokenizer 观察中英文、代码、数字的 token 切分，统计同一句话的 token 数。" },
            { t: "20′", text: "写 300 字笔记：“为什么 tokenization 会影响中文场景的成本、上下文与安全？”" }
          ],
          stretch: [
            { t: "20′", text: "对比 3 个模型家族的分词器（如 GPT-4o、Qwen、Llama）对同一段中文的切分差异。" },
            { t: "10′", text: "画出 Transformer 整体数据流：文本 → token → embedding → N×Block → logits → 采样。" }
          ],
          deliver: "12_tokenizer.ipynb + 300 字观察笔记 + 数据流图",
          res: "Vaswani et al. (2017)；Jay Alammar《The Illustrated Transformer》；tiktoken / transformers"
        },
        {
          d: 16, kind: "实验", title: "Self-Attention：手写一遍才算懂",
          goal: "能用 NumPy 写出带因果掩码的注意力，并解释每个矩阵在做什么。",
          core: [
            { t: "15′", text: "理解 Q / K / V、缩放点积、softmax、因果 mask 的数学与直觉。" },
            { t: "25′", text: "用 NumPy 实现单头 self-attention（含 causal mask），验证输出形状与权重行和为 1。" },
            { t: "20′", text: "在 6–8 个词的句子上画注意力权重热力图，尝试解释“它学到了什么 / 没学到什么”。" }
          ],
          stretch: [
            { t: "25′", text: "实现多头注意力（拆分 → 并行 → 拼接 → 输出投影），与 PyTorch nn.MultiheadAttention 数值对齐。" },
            { t: "10′", text: "回答两个问题：为什么除以 √d_k？为什么需要多头？" }
          ],
          deliver: "13_attention_numpy.ipynb + 注意力热力图",
          res: "《Attention Is All You Need》§3；Karpathy《Let's build GPT》前 20 分钟；D2L 注意力章节"
        },
        {
          d: 17, kind: "概念", title: "Transformer Block 与位置编码",
          goal: "拆解一个完整 Block，理解“深度为什么能训起来”和“顺序信息放在哪里”。",
          core: [
            { t: "20′", text: "拆解 Block：LayerNorm 位置（Pre-LN vs Post-LN）、残差、FFN、Dropout；理解残差与归一化对深层训练的作用。" },
            { t: "20′", text: "学习位置编码：正弦 / 可学习 / RoPE，理解“注意力本身对顺序不敏感”。" },
            { t: "20′", text: "用 PyTorch 写一个最小 Transformer Block，输入随机张量，核对输出形状与参数量。" }
          ],
          stretch: [
            { t: "20′", text: "读《Formal Algorithms for Transformers》(Phuong & Hutter, 2022) 对应公式页，把符号与代码变量一一标注。" },
            { t: "10′", text: "手绘完整 GPT 结构图，标注各组件参数量占比。" }
          ],
          deliver: "14_transformer_block.ipynb + GPT 结构手绘图",
          res: "The Illustrated Transformer 后半；Phuong & Hutter (2022)；Karpathy nanoGPT 讲解"
        },
        {
          d: 18, kind: "工程", title: "从零训练一个 mini-GPT",
          goal: "亲手跑通“数据 → 模型 → 训练 → 采样”，把 LLM 从黑箱变成可见的实验。",
          core: [
            { t: "10′", text: "快速过 Karpathy《Let's build GPT》的代码结构：先看数据流，不逐行抄写。" },
            { t: "35′", text: "在 nanoGPT 或自写最小实现上，用《唐诗三百首》/ 教材文本 / 代码语料训练字符级 GPT（2–4 层，CPU 可跑，约 10–20 分钟）。" },
            { t: "15′", text: "用不同温度与 top-k 采样，记录 3 条观察：loss 下降与过拟合、记忆 vs 泛化、采样随机性。" }
          ],
          stretch: [
            { t: "25′", text: "把语料换成你的课程讲稿或教材段落，观察模型“学到”了什么。" },
            { t: "10′", text: "写 200 字课堂导入：“如果让模型只读一本书，它能学会什么？”" }
          ],
          deliver: "15_minigpt 代码 + 实验记录 + 生成样例",
          res: "Karpathy《Let's build GPT: from scratch, in code, spelled out》；nanoGPT 仓库"
        },
        {
          d: 19, kind: "概念", title: "预训练、微调与对齐：模型是怎样“变乖”的",
          goal: "讲清 LLM 生命周期各阶段的目标、数据与副作用，并理解幻觉的根源。",
          core: [
            { t: "20′", text: "画 LLM 生命周期图：预训练 → SFT → RLHF（RM + PPO）/ DPO →（可选）推理强化学习；标注每阶段数据、目标与副作用。" },
            { t: "20′", text: "读 InstructGPT 与 DPO 摘要，填写对比表：数据需求、优化目标、优点、风险。" },
            { t: "20′", text: "列出幻觉的 4 类来源（数据、训练目标、解码、评估），各写一个管理场景例子。" }
          ],
          stretch: [
            { t: "20′", text: "查 Qwen / Llama / DeepSeek 等模型卡，比较 base / instruct / reasoning 版本的差异与适用场景。" },
            { t: "10′", text: "用 3 句话向非技术管理者解释 RLHF，不使用术语。" }
          ],
          deliver: "LLM 生命周期图 + 对齐方法对比表 + 幻觉来源清单",
          res: "InstructGPT (Ouyang et al., 2022)；DPO (Rafailov et al., 2023)；《AI Engineering》对齐章节"
        },
        {
          d: 20, kind: "工程", title: "推理、效率与模型选型",
          goal: "理解模型能力、成本、延迟与部署之间的权衡，形成可向学院建议的选型框架。",
          core: [
            { t: "20′", text: "理解 KV Cache、量化（INT8 / INT4）、蒸馏、MoE、长上下文、test-time compute / 推理模型。" },
            { t: "20′", text: "本地用 Ollama 跑一个 7B 级模型（若显存 / 内存不足，改用 API 或 3B 模型），对比 temperature、top-p 与不同提示策略的输出稳定性。" },
            { t: "20′", text: "做一张“模型选型矩阵”：能力、成本、延迟、隐私、上下文、部署方式、适用教学 / 科研场景。" }
          ],
          stretch: [
            { t: "25′", text: "用同一段管理案例文本测试 2 个模型（本地 + API），记录 5 个维度的差异。" },
            { t: "10′", text: "估算本院系开设 LLM 应用课，学生实验的最低成本方案。" }
          ],
          deliver: "模型选型矩阵 + 本地 / API 对比记录 + 课程实验成本估算",
          res: "Ollama 文档；《AI Engineering》推理优化章节；Qwen / DeepSeek 模型卡"
        },
        {
          d: 21, kind: "复盘", review: true, title: "周复盘 03：交付《LLM 是怎么工作的》教学讲义",
          goal: "把一周原理学习压缩成一堂学生听得懂、记得住、能复述的课。",
          core: [
            { t: "35′", text: "制作 30 分钟讲义（12–15 页）：① 一个 token 的旅程 ② Attention 直觉 ③ 预训练与对齐 ④ 为什么会幻觉 ⑤ 如何正确使用；每页 1 个类比 + 1 个管理例子。" },
            { t: "15′", text: "用 Attention 热力图或 mini-GPT 作为课堂 demo 预演一遍，记录卡点。" },
            { t: "10′", text: "周复盘：在 D1 知识地图上更新“已理解 / 半懂 / 未学”状态。" }
          ],
          stretch: [
            { t: "30′", text: "找一位同事或学生试讲 10 分钟，收集 3 条反馈并修订。" },
            { t: "15′", text: "把讲义核心写成 1000 字科普文：《大模型不是魔法：从一句话的 token 之旅说起》。" }
          ],
          deliver: "作品 W3《LLM 是怎么工作的》教学讲义 + demo + 周复盘 #3",
          res: "你的 D15–D20 产出；PPT / Canva / Marp（任选）"
        }
      ]
    },

    /* ============================ WEEK 4 ============================ */
    {
      id: "w4", num: 4, phase: 2, short: "应用",
      theme: "大模型应用工程",
      subtitle: "RAG × Agent × 评测：架构师的主场",
      en: "BUILD, EVALUATE, AND GUARD AI SYSTEMS",
      question: "如何用工程手段把“会说话的模型”变成“可评估、可追溯、可上线”的管理研究助手？",
      why: "这是你 20 年工程经验最能发力的地方，也是从“会用 AI”跨到“能构建可信 AI 系统”的分水岭。重点不是堆框架，而是评测、边界、失败模式与成本。",
      output: { name: "《管理研究助理 v1》原型与评测报告", detail: "RAG 带引用问答 + 工具调用（运筹求解 / 本地数据查询）+ 评测集 + 红队清单 + 架构图 + 开源仓库。" },
      techNote: "实现栈建议：Python（FastAPI + 轻量前端）快速验证，或 Java（Spring AI / LangChain4j）发挥主场优势；向量库 FAISS / Chroma / pgvector 任选。默认按 Python 示例推进，D26 加餐给出 Java 服务化路径——不要同时学两套框架。",
      days: [
        {
          d: 22, kind: "工程", title: "LLM 应用架构：先画图，再选型",
          goal: "用架构师的方式定义用户、任务、边界与非目标，再决定工作流模式和技术栈。",
          core: [
            { t: "20′", text: "读 Anthropic《Building effective agents》与 OpenAI《A practical guide to building agents》要点；整理 5 种工作流模式：提示链、路由、并行、编排者-执行者、评估-优化。" },
            { t: "20′", text: "定义“管理研究助理”的用户、3 个核心任务、明确不做什么（边界）。" },
            { t: "20′", text: "画架构图（UI → 编排 → 检索 / 工具 → 模型 → 评测 / 日志），选栈并写清理由。" }
          ],
          stretch: [
            { t: "20′", text: "读《AI Engineering》RAG 与 Agent 章节，补充 3 个原设计遗漏的组件。" },
            { t: "10′", text: "建仓库 ai-research-assistant，写 README 里的“问题陈述 + 非目标”。" }
          ],
          deliver: "架构图 v1 + 项目 README（问题、用户、任务、非目标、选型）",
          res: "Anthropic《Building effective agents》；OpenAI《A practical guide to building agents》；《AI Engineering》RAG / Agent 章节"
        },
        {
          d: 23, kind: "工程", title: "Prompt 与结构化输出：把不确定性关进笼子",
          goal: "让模型输出可被程序校验、可追溯、可复现，而不是“看起来不错的一段话”。",
          core: [
            { t: "15′", text: "学习系统提示、few-shot、CoT、结构化输出（JSON Schema）、function calling 的适用与反模式。" },
            { t: "25′", text: "选 5 份管理文本（年报片段、合同条款、问卷开放题等），设计 3 版抽取提示，要求输出固定 JSON：字段 + 证据引用 + 置信度。" },
            { t: "20′", text: "人工核对 15 个样本，记录准确率与 3 类典型失败。" }
          ],
          stretch: [
            { t: "25′", text: "用 Pydantic / JSON Schema 校验输出并加自动重试；对比“自由文本 vs 结构化输出”的可用性。" },
            { t: "10′", text: "写“提示词实验记录表”模板：版本、改动、样本数、指标、结论。" }
          ],
          deliver: "提示词实验记录 + 失败案例集（≥3 类）+ JSON 输出样例",
          res: "所选模型 API 文档（结构化输出 / 工具调用）；Pydantic 文档；《AI Engineering》提示工程章节"
        },
        {
          d: 24, kind: "工程", title: "Embedding 与检索：让模型“有据可查”",
          goal: "掌握检索质量的决定因素，并用 Recall@k 而不是“感觉”来评估。",
          core: [
            { t: "15′", text: "理解 embedding、余弦相似度、chunking 策略、BM25 vs 稠密检索、混合检索与 rerank。" },
            { t: "25′", text: "用开源 embedding（如 bge-m3 / 小参数 text-embedding 模型）或 API，对 10–15 篇系统工程 / 管理 AI 文献摘要切块、向量化、建索引（FAISS / Chroma / pgvector 任选）。" },
            { t: "20′", text: "构造 10 个问题，比较向量检索、BM25、混合检索的 Recall@5，记录 chunk 大小的影响。" }
          ],
          stretch: [
            { t: "25′", text: "加一个 rerank 步骤（bge-reranker 或 LLM 重排），看 Top-3 命中率变化。" },
            { t: "10′", text: "写 5 条“chunking 失败模式”：跨段指代、表格、页眉页脚、公式、过长上下文。" }
          ],
          deliver: "retrieval_eval.ipynb + Recall@5 对比表 + 检索失败分析",
          res: "Sentence-Transformers / BGE 文档；FAISS / Chroma 文档；《AI Engineering》检索章节"
        },
        {
          d: 25, kind: "工程", mid: true, title: "RAG 系统实现 + 期中校准",
          goal: "打通“检索 → 生成 → 引用”，并用 20–30 题评测集逼自己面对失败样本。",
          core: [
            { t: "35′", text: "把 D24 检索接入 D23 生成：构建“带引用回答”的 RAG 服务，实现“检索不到就拒答”和“引用到原文片段”。" },
            { t: "15′", text: "建 20–30 题评测集：事实题、综合题、无法回答题各占一定比例，人工标注参考答案与证据。" },
            { t: "10′", text: "期中校准：在日志里回答——进度如何？作品是否达到“可展示”？后半程要砍掉什么、加强什么？" }
          ],
          stretch: [
            { t: "25′", text: "实现上下文压缩或“引用对齐检查”：回答中每个断言必须映射到引用片段，否则标记风险。" },
            { t: "15′", text: "对 10 道题做人工评分（正确性 / 引用忠实度 / 完整性，1–5 分），记录均分。" }
          ],
          deliver: "RAG 原型 v0.5 + 评测集 v1 + 期中校准记录",
          res: "你的 D23–D24 产物；LangChain / LlamaIndex 或 Spring AI 的 RAG 文档（任选其一）"
        },
        {
          d: 26, kind: "工程", title: "Agent 与工具调用：让助手会“做事”",
          goal: "理解工具调用循环与人类监督点，把 LLM 与运筹求解器、数据查询接起来。",
          core: [
            { t: "15′", text: "理解 ReAct、工具调用循环、memory、规划、human-in-the-loop 与 MCP（Model Context Protocol）的角色；知道何时不该用 Agent。" },
            { t: "25′", text: "给研究助理加 2 个工具：① OR-Tools 求解一个线性规划 / 排班小模型（输入参数 → 返回最优解与解释）；② 查询本地 SQLite / CSV（文献库或教学数据）。" },
            { t: "20′", text: "用 3 个任务测试，记录工具调用轨迹、失败重试与最终结果。" }
          ],
          stretch: [
            { t: "25′", text: "把原型封成 API 服务（FastAPI 或 Spring Boot），加最小 Web 界面（Streamlit / Gradio 或简单 HTML）。" },
            { t: "10′", text: "画出工具调用时序图，标出错误处理与人工确认点。" }
          ],
          deliver: "agent_tools 代码 / Java 服务 + 3 条运行轨迹 + 时序图",
          res: "ReAct (Yao et al., 2023) 摘要；MCP 官方文档；OR-Tools 入门；Spring AI / LangChain4j 工具调用文档"
        },
        {
          d: 27, kind: "工程", title: "评测、可观测与安全：把“感觉不错”变成证据",
          goal: "建立评测指标、红队意识与上线前检查清单，这是可信 AI 系统的分水岭。",
          core: [
            { t: "20′", text: "学习 LLM 评测方法：规则 / 断言、LLM-as-a-Judge + rubric、人工抽检；成本、延迟、失败率、拒答率。" },
            { t: "20′", text: "对原型跑完整评测集（20–30 题 + 3 个工具任务），记录指标并画一张结果表。" },
            { t: "20′", text: "做 10 条红队测试：提示注入（文档内藏指令）、越权、隐私泄露、诱导编造引用；输出风险清单与 3 条加固措施。" }
          ],
          stretch: [
            { t: "25′", text: "实现最基础的日志追踪：每次请求记录 prompt 版本、检索片段、输出、延迟、token 成本。" },
            { t: "10′", text: "写一页“上线前检查清单”：权限、数据、评估、监控、回滚、人工兜底。" }
          ],
          deliver: "评测报告 v1 + 红队记录 + 上线前检查清单",
          res: "《AI Engineering》评估章节；OWASP Top 10 for LLM Applications；你的 D25 评测集"
        },
        {
          d: 28, kind: "复盘", review: true, title: "周复盘 04：交付《管理研究助理 v1》",
          goal: "把原型打磨成别人能跑、能看懂、能评估的作品，并提炼可迁移到论文与课堂的组件。",
          core: [
            { t: "35′", text: "打磨仓库：README（架构图、10 分钟快速开始、评测结果摘要）、requirements.txt / pom.xml、示例数据、限制声明。" },
            { t: "20′", text: "演示 10 分钟 Demo（3 个任务：文献问答带引用、需求 → 测试用例、运筹工具求解），收集至少 1 位观众的反馈。" },
            { t: "5′", text: "周复盘：对照 W4 目标，列出“可迁移到论文 / 课堂的 3 个组件”。" }
          ],
          stretch: [
            { t: "30′", text: "写技术博客《从 Java 架构到 LLM 应用：我如何给 RAG 加上评测与护栏》（1000–1500 字）。" },
            { t: "20′", text: "规划 W5：读 2 篇 AI4SE 综述的标题与摘要，圈出 3 个感兴趣的问题。" }
          ],
          deliver: "作品 W4《管理研究助理 v1》仓库 + 评测报告 + Demo + 周复盘 #4",
          res: "你的 D22–D27 产物；GitHub / Gitee"
        }
      ]
    },

    /* ============================ WEEK 5 ============================ */
    {
      id: "w5", num: 5, phase: 3, short: "交叉",
      theme: "AI × 系统工程",
      subtitle: "从需求到验证的智能闭环",
      en: "AI FOR SYSTEMS ENGINEERING",
      question: "在复杂系统全生命周期里，AI 最能创造价值的环节是什么？如何把它做成可验证的研究问题，而不是演示？",
      why: "这是你区别于“纯 AI 教师”和“纯管理教师”的交叉点：既懂大型软件系统如何从需求走向交付，又懂运筹与决策。本周把工程直觉升级为学术问题。",
      output: { name: "《研究选题卡》+ 20 篇文献矩阵 + 最小实验", detail: "含 AI×SE 机会地图、需求 / 架构 / V&V 小实验、学习型优化对比、LLM-Agent 仿真与 15 分钟汇报。" },
      days: [
        {
          d: 29, kind: "研究", title: "系统工程再定位：AI 能介入哪些环节",
          goal: "把 20 年架构经验重新挂到系统工程的知识框架上，找到 AI 的高价值切入点。",
          core: [
            { t: "20′", text: "回顾 INCOSE / NASA 系统工程手册：需求 → 功能 → 架构 → 接口 → V&V → 运行维护；对照 V 模型、MBSE、数字孪生与体系工程。" },
            { t: "20′", text: "画出“AI 介入 SE 全生命周期地图”：每个环节标注 1 个 AI 机会、1 个风险、1 个可验证指标。" },
            { t: "20′", text: "浏览 2 篇 AI for SE 综述，各写 3 句摘要：它解决了什么、怎么评估、还缺什么。" }
          ],
          stretch: [
            { t: "25′", text: "选读 INCOSE Handbook 第 2–3 章或 NASA SE Handbook 的需求 / 架构章节。" },
            { t: "10′", text: "用 SysML v2 或 C4 / UML 画一个你熟悉的“课程项目管理系统”，作为后续实验载体。" }
          ],
          deliver: "AI×SE 机会地图 + 实验载体系统定义",
          res: "INCOSE SE Handbook (5th ed.)；NASA SE Handbook；SysML v2 官方示例"
        },
        {
          d: 30, kind: "研究", title: "LLM for 需求工程：从自然语言需求到可测试条目",
          goal: "用一个小金标准实验，测量 LLM 在歧义识别、冲突检测与需求可测试化上的真实能力边界。",
          core: [
            { t: "15′", text: "学习需求工程核心：功能 / 非功能需求、歧义、冲突、可验证性、追溯矩阵。" },
            { t: "20′", text: "为实验载体写 15–20 条原始需求（故意包含歧义、遗漏与冲突），人工标注“问题类型”作为小金标准。" },
            { t: "25′", text: "用研究助理做“需求分类 + 歧义 / 冲突检测 + 转写为 Given-When-Then 验收标准”，逐条对比人工标注，统计 TP / FP / FN。" }
          ],
          stretch: [
            { t: "25′", text: "对失败案例做根因分析（需求类型？上下文不足？模型幻觉？），调整提示或加入规则约束后再跑一遍，记录提升。" },
            { t: "10′", text: "读 1 篇 LLM-based requirements engineering 论文，记入文献矩阵。" }
          ],
          deliver: "requirements_experiment.ipynb + 需求金标准 + 误差分析",
          res: "PURE 等公开需求数据集（可选）；ISO/IEC/IEEE 29148 摘要；1 篇 RE 论文"
        },
        {
          d: 31, kind: "研究", title: "LLM for 架构与 MBSE：生成之后，谁来验证？",
          goal: "理解 MBSE 的“模型即事实源”，并亲手做一个“生成 → 检查 → 修复”的最小闭环。",
          core: [
            { t: "15′", text: "学习 MBSE 核心：模型作为唯一事实源、SysML 结构 / 行为 / 需求图、模型一致性规则。" },
            { t: "20′", text: "用 LLM 把 D30 的需求转成 SysML v2 片段或 PlantUML 架构草图（选一种，不要贪多）。" },
            { t: "25′", text: "写 5 条规则做自动检查（如“每个功能需求至少被一个用例覆盖”“接口两端类型一致”“无孤立组件”），运行并列出违规项。" }
          ],
          stretch: [
            { t: "25′", text: "读 1 篇 LLM + MBSE / 架构生成论文，提炼其评估方法（专家评分？一致性检查？），写入文献矩阵。" },
            { t: "10′", text: "画出“生成—验证—修复”闭环草图，标注人在哪里把关。" }
          ],
          deliver: "需求 → 架构生成 demo + 5 条一致性规则 + 违规报告",
          res: "SysML v2 规范 / 示例；PlantUML 文档；1 篇 LLM + MBSE 论文"
        },
        {
          d: 32, kind: "研究", title: "AI for V&V 与测试：从“能生成”到“测得准”",
          goal: "理解测试预言（oracle）与覆盖率，用对比实验判断 LLM 生成测试的真实增量。",
          core: [
            { t: "15′", text: "学习验证 vs 确认、测试预言问题、覆盖率、基于风险的测试。" },
            { t: "20′", text: "用 LLM 为 D30 的 5 条需求生成测试用例（正常 / 边界 / 异常），人工评审可执行性与覆盖率。" },
            { t: "25′", text: "设计小对比：LLM 生成 vs 你手写用例，统计需求覆盖率、无效用例数、发现的设计缺陷数，写出结论。" }
          ],
          stretch: [
            { t: "25′", text: "尝试让 LLM 辅助生成形式化性质（如 LTL 模板）或属性测试（Hypothesis），讨论其可靠边界。" },
            { t: "10′", text: "读 1 篇 LLM for software testing / V&V 论文，记录评估指标与效度威胁。" }
          ],
          deliver: "测试用例集 + 手写 vs LLM 对比表 + 偏差记录",
          res: "ISTQB 测试基础概念；Hypothesis 文档（可选）；1 篇 LLM testing 论文"
        },
        {
          d: 33, kind: "研究", title: "学习型优化：当机器学习遇见运筹学",
          goal: "把运筹学课堂里的优化模型与机器学习连接起来，理解“预测准确 ≠ 决策更好”。",
          core: [
            { t: "20′", text: "学三大范式：① 预测-再优化（predict-then-optimize）② 端到端可微优化 ③ 学习型启发式 / 强化学习求解组合优化；读 Bengio et al. (2021) 与 Elmachtoub & Grigas (2022) 的摘要与框架图。" },
            { t: "20′", text: "用 OR-Tools 建一个排班、选址或库存模型（≥5 个决策变量），求精确最优解作为基准。" },
            { t: "20′", text: "写“管理决策版”三段笔记：预测不准时优化解会怎样？如何把决策损失而非预测误差作为训练目标？你的课程 / 研究里哪个问题适合？" }
          ],
          stretch: [
            { t: "30′", text: "用 sklearn 做“预测需求 → 优化库存”的小实验，对比 MSE 训练的预测模型与决策后成本，记录差异（可用模拟数据）。" },
            { t: "15′", text: "把结果整理成 1 张图 + 150 字说明，作为论文预期结果图的原型。" }
          ],
          deliver: "33_or_ai_decision.ipynb + 决策损失对比图 + 范式笔记",
          res: "Bengio, Lodi & Prouvost (2021) EJOR；Elmachtoub & Grigas (2022) Management Science；OR-Tools 文档；你的《运筹学》讲义"
        },
        {
          d: 34, kind: "研究", title: "数字孪生、多智能体与复杂系统仿真",
          goal: "理解仿真作为管理实验平台的价值，并思考 LLM Agent 作为“认知型主体”带来的新问题。",
          core: [
            { t: "15′", text: "理解 ABM（基于智能体建模）、系统动力学、数字孪生、MARL 的核心思想与适用问题。" },
            { t: "20′", text: "用 Mesa（Python）或 NetLogo 写一个 50 个主体的供应链 / 组织信息传播仿真：至少 2 类主体、1 个反馈回路，跑 3 组参数。" },
            { t: "25′", text: "写 200 字发现 + 一段思考：“如果主体换成 LLM Agent，组织决策研究会出现哪些新问题与新风险？”" }
          ],
          stretch: [
            { t: "25′", text: "读 1 篇 LLM-based agent simulation 或 digital twin 论文，记录其验证方式——如何证明仿真可信？" },
            { t: "10′", text: "把 D34 仿真与 D33 优化连接：哪些参数可由优化给出，哪些由仿真涌现？" }
          ],
          deliver: "仿真代码 + 参数对比图 + 200 字发现 + 1 篇文献卡片",
          res: "Mesa 文档；NetLogo 模型库；1 篇 LLM agent simulation / digital twin 论文"
        },
        {
          d: 35, kind: "复盘", review: true, title: "周复盘 05：锁定研究选题，交付选题卡与文献矩阵",
          goal: "把一周的交叉探索收束成 1 个可论证、可执行、有数据/实验路径的研究选题。",
          core: [
            { t: "30′", text: "完成《研究选题卡》：现象与背景 / 文献缺口（3 条，引用具体论文）/ 研究问题（1 主 2 子）/ 理论视角 / 方法 / 数据与实验载体 / 评估指标 / 预期贡献 / 风险与备选。" },
            { t: "25′", text: "整理文献矩阵 20 篇（作者-年份-问题-方法-数据-结论-局限-与我的关系），其中 ≥10 篇为近 3 年 CSSCI / SCI / SSCI 或顶会论文。" },
            { t: "5′", text: "周复盘：请 AI 扮演“基金评审”对选题提 3 个质疑，记录最致命的一个。" }
          ],
          stretch: [
            { t: "30′", text: "做 1 次 15 分钟线上 / 线下汇报（同事、博士生或学生均可），收集 3 条反馈并修订选题卡。" },
            { t: "20′", text: "读目标期刊 2 篇近 3 年同主题论文的引言，拆解其“缺口—问题—贡献”句式。" }
          ],
          deliver: "作品 W5《研究选题卡》+ 20 篇文献矩阵 + 可行性自评 + 周复盘 #5",
          res: "你的 D29–D34 产物；目标期刊 3–5 篇近 3 年论文；《The Craft of Research》"
        }
      ]
    },

    /* ============================ WEEK 6 ============================ */
    {
      id: "w6", num: 6, phase: 3, short: "管理",
      theme: "AI × 管理",
      subtitle: "决策、组织、治理与课题申报",
      en: "FROM MODELS TO MANAGEMENT CONTRIBUTIONS",
      question: "如何让“AI + 系统工程”的研究真正回答管理问题、产生管理贡献，并长成一篇工作论文和一份课题申报书？",
      why: "从“上课好”走向“教授”，必须过学术表达与项目组织这一关。你不需要 50 天写出顶刊，但需要拿出一份内行看得出是认真的工作论文提案与申报书骨架。",
      output: { name: "《工作论文提案》v1 + 《课题申报书骨架》v1", detail: "含一页纸故事线、概念框架图、研究设计、预期结果图表草图、技术路线图与 3 条创新点。" },
      days: [
        {
          d: 36, kind: "研究", title: "管理研究范式与文献对话",
          goal: "分清实证、实验、优化建模与设计科学四种范式，学会用管理学者听得懂的语言提出贡献。",
          core: [
            { t: "20′", text: "梳理四类范式：实证计量、行为实验、优化建模、设计科学（DSR）；读 Hevner et al. (2004) 或 Peffers et al. (2007) 的 DSR 框架，理解各自“什么是好贡献”。" },
            { t: "20′", text: "精读 3 篇目标期刊近 3 年“AI + 管理 / 系统工程”论文：只读摘要、引言、研究设计、贡献。" },
            { t: "20′", text: "用表格拆解它们的“理论对话对象、方法、数据、贡献表述”，对照你的选题卡找差距。" }
          ],
          stretch: [
            { t: "25′", text: "为你的选题写 3 种“贡献声明”版本（理论 / 方法 / 实践各侧重），请 AI 分别挑刺。" },
            { t: "10′", text: "查目标院校职称文件中对论文 / 课题的认定口径（只记录，不焦虑）。" }
          ],
          deliver: "3 篇论文拆解表 + 3 版贡献声明",
          res: "Hevner et al. (2004) MISQ；Peffers et al. (2007) JMIS；目标期刊近 3 年 AI 相关论文"
        },
        {
          d: 37, kind: "研究", title: "预测、优化与决策：准确率不等于决策价值",
          goal: "用实验说明“预测指标”和“决策指标”为什么不一致，并把决策聚焦评估变成你的研究标识之一。",
          core: [
            { t: "20′", text: "学习决策聚焦评估：预测误差（MSE / 准确率）与下游决策成本的不一致；理解 predict-then-optimize 的误差放大。" },
            { t: "20′", text: "基于 D33 的库存 / 排班模型，构造 3 个预测模型（误差结构不同但 MSE 接近），比较真实决策成本。" },
            { t: "20′", text: "写 250 字管理启示：这对企业 AI 项目的评估指标意味着什么？" }
          ],
          stretch: [
            { t: "25′", text: "用 SPO+ 损失或简单的决策损失重训一个线性模型，对比决策成本。" },
            { t: "10′", text: "把实验整理成论文的“预期结果图 1”草图。" }
          ],
          deliver: "37_decision_focused_eval.ipynb + 预期结果图草图",
          res: "Elmachtoub & Grigas (2022)；你的 D33 代码；决策聚焦评估相关综述选读"
        },
        {
          d: 38, kind: "研究", title: "因果推断：AI 研究不能只会预测",
          goal: "知道何时能谈因果、需要什么假设，并能为一个管理问题写出可执行的识别策略。",
          core: [
            { t: "20′", text: "学习因果推断基础：潜在结果框架、RCT、DID、IV、RDD、PSM，以及每种方法的关键假设。" },
            { t: "20′", text: "用 Python（statsmodels / linearmodels / DoWhy）复现一个经典 DID 或 IV 小例子（可用公开的 Card & Krueger 数据、包内置示例或模拟数据）。" },
            { t: "20′", text: "为你的研究写 1 页“因果问题备忘”：若研究 AI 采用对企业绩效 / 决策质量的影响，识别策略、数据与最大威胁是什么？" }
          ],
          stretch: [
            { t: "25′", text: "用 DoWhy / EconML 对模拟数据做 ATE 估计与反驳检验（placebo / random cause）。" },
            { t: "10′", text: "在读过的 3 篇论文中标出它们属于“相关 / 因果 / 设计”哪一类。" }
          ],
          deliver: "38_causal_inference.ipynb + 1 页识别策略备忘",
          res: "Cunningham《Causal Inference: The Mixtape》选章；DoWhy / EconML 文档；Angrist & Pischke 选读"
        },
        {
          d: 39, kind: "研究", title: "人机协同、组织与治理",
          goal: "把“人”和“治理”放回 AI 系统，设计一个可在本校落地的实验，并形成治理设计清单。",
          core: [
            { t: "20′", text: "学习人机协同关键概念：自动化偏见、算法厌恶、信任校准、人机分工、责任归属；浏览 2 篇管理 / IS 顶刊相关论文。" },
            { t: "20′", text: "设计一个可在本校实施的 2×2 行为实验或问卷实验（如：AI 建议来源 × 解释方式 → 采纳意愿 / 决策质量 / 信任校准），写清操纵、因变量、样本与伦理。" },
            { t: "20′", text: "将治理内嵌到研究设计：透明性、可解释、申诉与人工复核、数据最小化。" }
          ],
          stretch: [
            { t: "25′", text: "写 10 道问卷 / 实验题项初稿，标注改编来源，避免凭空造量表。" },
            { t: "15′", text: "结合 D27 红队清单，整理“AI 治理设计清单”（组织、流程、技术、审计四层）。" }
          ],
          deliver: "2×2 实验设计卡 + 10 道题项初稿 + 治理设计清单",
          res: "2 篇 human-AI collaboration 顶刊论文；《生成式人工智能服务管理暂行办法》；EU AI Act 风险分级摘要"
        },
        {
          d: 40, kind: "研究", title: "财经场景：AI + 运筹 + 金融 / 供应链",
          goal: "把交叉研究落到财经与管理的真实场景，找到校内跨专业合作与数据可得性最高的切口。",
          core: [
            { t: "20′", text: "浏览 3 个财经 / 管理场景：信用评分与审批、智能投顾 / 资产配置、供应链金融与库存；各写“AI 能改进哪个决策、代价是什么、如何评估”。" },
            { t: "20′", text: "精读 Gu, Kelly & Xiu (2020)《Empirical Asset Pricing via Machine Learning》摘要 / 方法框架，或 1 篇 ML for credit risk / FinRL 论文。" },
            { t: "20′", text: "选一个公开数据集（Lending Club 样本、公开财务数据、供应链需求数据等），写 1 页“可复现小实验设计”：预测目标、决策规则、经济价值指标（利润 / 坏账成本）。" }
          ],
          stretch: [
            { t: "25′", text: "用 D37 的决策聚焦框架，为信贷审批设计“批准阈值 → 期望利润”曲线（公开数据或模拟数据）。" },
            { t: "10′", text: "查本院金融 / 会计 / 工商管理专业可合作的老师或课程，列出 2 个交叉选题。" }
          ],
          deliver: "1 页财经 AI 小实验设计 + 2 个跨专业合作选题",
          res: "Gu, Kelly & Xiu (2020) RFS；FinRL 文档（可选）；UCI Credit / Lending Club 公开数据说明"
        },
        {
          d: 41, kind: "写作", title: "工作论文提案写作工作坊",
          goal: "把选题卡、文献与实验设计压缩成一份结构完整、逻辑闭合的工作论文提案初稿。",
          core: [
            { t: "10′", text: "搭“一页纸故事线”：现象 → 缺口 → 问题 → 方法 → 贡献 → 证据，每项 1–2 句。" },
            { t: "25′", text: "写主体：引言 800–1000 字 + 文献 / 理论框架 500–700 字。" },
            { t: "25′", text: "写研究设计：数据 / 实验载体、方法、评估指标、预期结果表 / 图占位、效度威胁与应对。" }
          ],
          stretch: [
            { t: "25′", text: "对照目标期刊 1 篇论文的结构逐段比较，调整小标题与论证顺序。" },
            { t: "15′", text: "用 AI 做“逻辑断层检查”：只让它指出“哪一句缺少证据或前提”，不替你改写。" }
          ],
          deliver: "工作论文提案初稿（约 3000–4000 字）",
          res: "你的 D35 选题卡、D36–D40 笔记；目标期刊 1 篇范文"
        },
        {
          d: 42, kind: "复盘", review: true, title: "周复盘 06：课题申报书骨架与双稿打磨",
          goal: "交付作品 W6，让论文提案与申报书共享同一个核心科学问题，但各自符合体裁要求。",
          core: [
            { t: "30′", text: "完成《课题申报书骨架》：立项依据、3 个研究内容模块、技术路线图、3 条创新点、可行性（数据 / 团队 / 算力 / 时间）、预期成果、经费框架。" },
            { t: "15′", text: "用评审视角自检 5 问：科学问题是否清楚？缺口是否真实？方法是否匹配？数据 / 团队是否可信？成果是否可考核？" },
            { t: "15′", text: "交叉修订论文提案与申报书，统一核心概念与术语；写周复盘 #6。" }
          ],
          stretch: [
            { t: "30′", text: "请 AI 按通讯评审标准逐项挑刺 10 条，只采纳成立的意见并写修订记录。" },
            { t: "20′", text: "完成 1 页技术路线图（Excalidraw / draw.io），发给一位同事或同行求 3 条意见。" }
          ],
          deliver: "作品 W6《工作论文提案》v1 +《课题申报书骨架》v1 + 技术路线图 + 周复盘 #6",
          res: "你的 D36–D41 产物；本校科研处课题申报通知与模板；1 份立项申请书范文（向同事借阅）"
        }
      ]
    },

    /* ============================ WEEK 7 ============================ */
    {
      id: "w7", num: 7, phase: 3, short: "转化",
      theme: "成果转化",
      subtitle: "论文 × 课题 × 课程 × 个人品牌",
      en: "TURN LEARNING INTO ACADEMIC ASSETS",
      question: "如何把 6 周的学习变成拿得出手的成果，并装上可持续的“教学—科研飞轮”？",
      why: "多数人的学习死在“学完就散”。最后 7 天不加新知识，只做转化、打磨、公开与复盘：让 50 天成为你学术履历上的第一批可见资产。",
      output: { name: "论文初稿 v0.5 + 教学重构包 + 90 天计划", detail: "含申报书 v1、4 模块 × 2 学时教学包、2 学时教案、1 页 Research Statement、作品集索引与 90 天行动计划。" },
      days: [
        {
          d: 43, kind: "写作", title: "AI 辅助科研工作流（上）：文献与综述",
          goal: "搭建可持续的文献工作流，把 20 篇文献矩阵扩展成有脉络、有 gap 的综述。",
          core: [
            { t: "15′", text: "搭建文献工作流：Zotero + CNKI / 万方 / Google Scholar / Semantic Scholar / Connected Papers（任选可用者），建立“AI4SE-管理”文件夹与标签。" },
            { t: "20′", text: "把文献矩阵扩到 30 篇（近 5 年 ≥20 篇，近 3 年 ≥12 篇），补全“理论 / 方法 / 数据 / 可借鉴点 / 局限”。" },
            { t: "25′", text: "写文献综述 1200–1500 字：按 3 条主题脉络组织，最后一段明确 gap。" }
          ],
          stretch: [
            { t: "25′", text: "用 AI 帮你“找反例”：列出 5 篇可能挑战你 gap 的文献，并逐一核实是否真实存在、是否成立。" },
            { t: "10′", text: "写“学术诚信与 AI 使用声明”：哪些环节用了 AI（检索 / 提纲 / 语言润色 / 代码辅助），哪些绝不能用（编造引用、代写核心论证）；查看目标期刊 AI 政策。" }
          ],
          deliver: "30 篇文献矩阵 + 1500 字文献综述 + AI 使用声明模板",
          res: "Zotero；Connected Papers / ResearchRabbit；《Writing Science》或《The Craft of Research》选章"
        },
        {
          d: 44, kind: "研究", title: "AI 辅助科研工作流（下）：实验、复现与红队",
          goal: "让实验可复现、经得起挑刺，并用“审稿人 2”视角提前暴露效度威胁。",
          core: [
            { t: "20′", text: "搭可复现实验骨架：data/、src/、notebooks/、results/、README、随机种子、环境锁定（requirements / conda / Docker）。" },
            { t: "20′", text: "把 D30–D34 中最有希望的一个实验整理成“一键复现”脚本并跑通。" },
            { t: "20′", text: "用 AI 做“审稿人 2 红队”：从构念效度、内部效度、外部效度、统计 / 评估、伦理 5 方面各提 2 个问题，逐条写应对或承认局限。" }
          ],
          stretch: [
            { t: "25′", text: "用 MLflow / W&B 或简单 CSV 记录实验参数与结果，形成实验日志。" },
            { t: "10′", text: "把红队意见写入论文“局限与效度威胁”小节。" }
          ],
          deliver: "可复现实验仓库（至少 1 个实验一键跑通）+ 审稿人红队清单",
          res: "Git / GitHub 文档；Cookiecutter Data Science（可选）；目标期刊投稿指南"
        },
        {
          d: 45, kind: "写作", title: "论文写作 I：从提案到论文初稿",
          goal: "完成题目、摘要、引言、文献与概念框架，让“故事线”先立住。",
          core: [
            { t: "10′", text: "重写标题与摘要（中英文各 1 版，摘要 ≤250 字：问题-方法-结果-贡献）。" },
            { t: "25′", text: "打磨引言与文献综述：每段只做一件事——建立现象重要性 → 指出现有不足 → 引出 RQ → 说明贡献。" },
            { t: "25′", text: "写理论与假设 / 概念框架（或 DSR 的问题-目标-工件-评估框架），并画 1 张概念框架图。" }
          ],
          stretch: [
            { t: "25′", text: "请 AI 只做“读者视角”反馈：哪一段读不懂？哪里过渡突兀？按意见修订。" },
            { t: "15′", text: "通读目标期刊 2 篇论文的讨论部分，标出它们如何“不夸大贡献”。" }
          ],
          deliver: "论文初稿前半（引言 + 文献 + 框架，约 3500–4500 字）+ 概念框架图",
          res: "你的 D41 提案、D43 综述；目标期刊 2 篇范文"
        },
        {
          d: 46, kind: "写作", title: "论文写作 II：方法、预期结果与讨论",
          goal: "补齐方法与讨论，让研究设计可执行、贡献陈述有边界、图表能一眼看懂。",
          core: [
            { t: "15′", text: "写方法与实验 / 实证设计：数据来源、变量 / 指标、基线、模型、评估指标、稳健性 / 消融。" },
            { t: "15′", text: "制作 3 张核心图表草图：研究框架、技术路线 / 实验流程、预期结果示意（模拟数据必须标注“示意”）。" },
            { t: "20′", text: "写预期结果、讨论（理论贡献 2–3 条、实践启示 2–3 条）、局限与未来研究。" },
            { t: "10′", text: "合稿检查：术语一致、RQ 在结论中被回答、贡献不超出证据边界。" }
          ],
          stretch: [
            { t: "25′", text: "把全文交给 AI 做“贡献一致性检查”：摘要承诺的 3 件事，正文是否都兑现？删掉没兑现的承诺。" },
            { t: "15′", text: "写 1 页“投稿路线图”：目标期刊（冲刺 / 稳妥各 1）、投稿时间、需补的实验 / 数据、合作者。" }
          ],
          deliver: "作品 W7-A《工作论文初稿 v0.5》（或完整提案 10–12 页）+ 3 张图表草图 + 投稿路线图",
          res: "你的 D41、D44–D45 产物；目标期刊作者指南"
        },
        {
          d: 47, kind: "写作", title: "课题申报书 v1 与教学重构包",
          goal: "同步打磨申报书与教学产品，让研究、教学两条线相互喂养。",
          core: [
            { t: "25′", text: "打磨申报书：题目、摘要（400 字内）、科学问题、研究内容、技术路线、创新点、可行性、预期成果，统一术语与逻辑。" },
            { t: "20′", text: "设计《AI 技术应用》教学重构包框架：4 个模块 × 2 学时——LLM 原理与边界 / RAG 与 Agent 实验 / AI + 运筹与管理决策 / AI 治理与财经案例；每模块含目标、活动、作业、rubric。" },
            { t: "15′", text: "写 1 个财经特色课程思政 / 案例：如“智能信贷审批中的公平与可解释”或“大模型进入投研：效率、幻觉与责任”。" }
          ],
          stretch: [
            { t: "25′", text: "为 RAG / Agent 实验课写学生任务单与验收标准（可复用 D28 原型作为教师演示）。" },
            { t: "15′", text: "把教学重构包压缩成 1 页课程改革方案，可用于教研室汇报或教改项目。" }
          ],
          deliver: "申报书 v1 +《AI 技术应用》教学重构包（4 模块）+ 财经案例 1 页",
          res: "你的 D42 申报书骨架、D28 原型；学院人才培养方案与课程大纲模板"
        },
        {
          d: 48, kind: "写作", title: "教学转化与公开表达",
          goal: "把学习成果变成可直接上课的教案、跨课程实验与对外可见的专业形象。",
          core: [
            { t: "20′", text: "写 1 份 2 学时教案（选 4 模块中最成熟的一个）：学习目标、前测问题、讲授、演示、动手任务、后测、AI 使用规范。" },
            { t: "20′", text: "设计 1 个跨课程连接：把《运筹学》的线性规划与 LLM 工具调用结合（自然语言建模 → 求解器验证 → 人工批判），写成 1 页实验指导。" },
            { t: "20′", text: "发布 1 篇公开成果帖（公众号 / 知乎 / 学院网站 / 学术社交平台）：《50 天，我如何把 AI 课从“讲概念”改成“做系统”》，附 1 张图。" }
          ],
          stretch: [
            { t: "25′", text: "制作 1 页 Research Statement：研究议程（1 中心 3 主线）、已有基础、在研工作、教学与科研互哺、未来 3 年目标。" },
            { t: "15′", text: "更新个人简历与院系主页材料，新增“研究兴趣、代表作品、主讲课程”三栏。" }
          ],
          deliver: "2 学时教案 + 运筹 × LLM 实验指导 + 公开成果帖 + 1 页 Research Statement 初稿",
          res: "你的 D21 讲义、D28 原型、D46 论文；学院教学模板"
        },
        {
          d: 49, kind: "复盘", review: true, title: "周复盘 07：总复盘、路演准备与 90 天计划",
          goal: "把 50 天收束成清晰的身份叙事、可展示的作品集与下一步承诺。",
          core: [
            { t: "20′", text: "完成 50 天总复盘：基线 vs 现在自评（7 维）、7 件作品完成度与质量（1–5 分）、3 个最大收获、3 个待补短板。" },
            { t: "20′", text: "准备明日成果路演：选 6 件作品，每件 1 页“问题-做法-证据-下一步”。" },
            { t: "20′", text: "写 90 天行动计划：未来 13 周，每周 4–6 小时科研 + 教学落地节点，确定 3 个硬交付日期（申报书提交、论文投出、教学包实施）。" }
          ],
          stretch: [
            { t: "25′", text: "邀请 1–2 位同事 / 同行 / 学生参加明日路演，并提前发出材料。" },
            { t: "15′", text: "整理“合作与求助清单”：3 位可请教的同行、2 位潜在合作者、1 个学生助研人选。" }
          ],
          deliver: "总复盘 + 路演 6 页材料 + 90 天行动计划（含 3 个硬节点）+ 周复盘 #7",
          res: "你的全部作品；本页“90 天延伸”"
        }
      ]
    }
  ],

  /* ============================ DAY 50 ============================ */
  finale: {
    d: 50, kind: "路演", review: true, weekId: "w7", phase: 3,
    title: "终章：50 天成果路演与再出发",
    goal: "完成一次面向真实观众的成果答辩，把 50 天收束为清晰的身份叙事与下一步承诺。",
    core: [
      { t: "60′", text: "成果路演（60 分钟）：① 研究定位与中心问题（5′）② 6 件作品，每件 6–8′，重点是证据与反思而非功能演示 ③ 下一步 90 天计划（5′）④ 反馈与问答（10′）。" },
      { t: "20′", text: "记录反馈：每位听众至少给 1 条“继续做”和 1 条“别再做 / 要修改”。" },
      { t: "20′", text: "修订 90 天计划并公开承诺：发给导师 / 同事 / 学习伙伴，或发布在学习社区。" }
    ],
    stretch: [
      { t: "20′", text: "向 50 天里帮助过你的人逐一鸣谢，并约 1 位潜在合作者做 30 分钟深聊。" },
      { t: "10′", text: "把 7 件作品整理成 1 个作品集页面 / 文件夹（含 1 页索引），作为职称材料与个人主页的素材库。" }
    ],
    deliver: "路演材料 + 反馈记录 + 90 天计划 v2 + 作品集索引",
    res: "你的全部作品；本页“成果转化”表与“90 天延伸”"
  }
};
