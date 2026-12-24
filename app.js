(() => {
  const isLocal = ["localhost", "127.0.0.1", ""].includes(window.location.hostname);
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Local vs Production Route Resolver
  const siteRoutes = {
    battery: isLocal ? "../lithium-battery-thesis/index.html" : "https://jefferylegolas.github.io/lithium-battery-thesis/",
    "battery-tool": isLocal ? "../lithium-battery-thesis/index.html#csv-tool" : "https://jefferylegolas.github.io/lithium-battery-thesis/#csv-tool",
    gan: isLocal ? "../gan-schottky-radiation-detector/index.html" : "https://jefferylegolas.github.io/gan-schottky-radiation-detector/",
    "gan-tool": isLocal ? "../gan-schottky-radiation-detector/index.html#extractor" : "https://jefferylegolas.github.io/gan-schottky-radiation-detector/#extractor",
  };
  document.querySelectorAll("[data-site-link]").forEach((el) => {
    const key = el.getAttribute("data-site-link");
    if (siteRoutes[key]) el.setAttribute("href", siteRoutes[key]);
  });

  // 2. Complete Bilingual Dictionary (Default: English)
  const i18n = {
    zh: {
      brandSub: "电化学推进与功率工程实验室",
      navTrack: "实验现场",
      navProjects: "交互项目",
      navTools: "免费工具",
      navServices: "技术服务",
      navProfile: "背景履历",
      navCtaTools: "免费工具",
      drawerKicker: "交互式工程导航 · 悬停预览对应实验室",
      pv1: "ARC 热失控 BMS 预警",
      pv2: "GaN 300–500K 电学台",
      pv3: "IPMSM 电机与 3D 拆解",
      pv4: "科研工具与脚本定制",
      dlHome: "主页 · HOME",
      dlTrack: "实验现场 · BENCH",
      dlProjects: "五大项目 · PROJECTS",
      dlTools: "免费工具 · TOOLS",
      dlServices: "自动化服务 · SERVICES",
      dlProfile: "教育与履历 · RECORD",
      heroBadge: "开放 2027 硬科技全职岗位 & 科研数据/仿真自动化定制",
      heroTitle: '连接<span class="accent-teal">电化学与功率硬件机理</span>、<span class="accent-sky">交互工程工具</span>与产业洞察',
      heroLead: "我是史天立（Tianli Shi），伦敦大学学院（UCL）电化学推进系统硕士、利物浦大学计算机科学与电子工程本科，并具备新能源与半导体产业链投研经历。我把实验表征、多物理场建模与软件工程结合，将研究转化为可交互的网页实验室与浏览器端工程分析工具。",
      heroCtaPrimary: "探索交互项目 ↓",
      heroCtaTools: "免费实验工具",
      heroCtaServices: "脚本定制服务 →",
      mRepos: "开源工程可视化仓库",
      mTools: "浏览器零安装分析工具",
      mDomains: "电池 · GaN · 电机 · 投研",
      mEnglish: "中英双语工程交付",
      panelStatus: "100% 本地运行",
      tBatteryTitle: "UCL 硕士研究 · 锂电池热失控预警",
      scrubHint: "在曲线上移动鼠标实时检视实验遥测数据",
      legV: "端电压 V(t)",
      tGanTitle: "利物浦本科研究 · 航天用 GaN 肖特基器件",
      qcBatTag: "交互实验室 + CSV 工具",
      qcBatName: "锂电池热失控 BMS 预警台",
      qcGanTag: "300–500K 表征 + 提取器",
      qcGanName: "GaN 肖特基电学分析台",
      trackKicker: "ON THE BENCH · IN THE FIELD",
      trackTitle: '源自真实仪器数据，<span class="accent-teal">而非</span>纸上谈兵。',
      trackDesc: "这里的每一个交互实验室都源于真实物理仪器——绝热加速量热仪、Keysight B1500A 探针台、有限元求解器与产业链成本模型——再被工程化为秒开的浏览器应用。",
      tcLabel: "当前实证展板",
      pl1Title: "在温度飙升前数小时，捕捉热失控电化学前兆",
      pl1Desc: "在 HEL BTC130 绝热加速量热仪上对 100% SOC BAK B18650CX-20M 电芯测试表明：端电压在 19.6 h（110 °C）与 23.6 h（125–130 °C）先后出现两次离散跌落，随后出现 +3.2 V 异常回升，远早于 26.6 h 失控边界。",
      pl2Title: "量化航天用 GaN 器件 300–500 K 钝化权衡",
      pl2Desc: "基于 B1500A 变温实测对比：SiO₂ 钝化在 500 K 下将有效肖特基势垒从 0.3979 eV 提升至 0.6605 eV 并显著抑制变程跃迁漏电，但比导通电阻升至 4.22 vs 2.02 mΩ·cm²。",
      pl3Title: "MATLAB 驱动 FEMM 自动化扫参定位电机 MTPA",
      pl3Desc: "用参数化脚本替代繁琐手工建模，考虑 M-19 硅钢非线性饱和与齿槽效应，通过 Maxwell 应力张量自动扫描 37 个电流相角，精准定位 8 极 24 槽 IPMSM 约 3.5 N·m 最大转矩点。",
      pl4Title: "把器件物理效率翻译成可落地的产业链账本",
      pl4Desc: "将实验室器件物理与买方行研模型结合，穿透宁德时代、阳光电源、天齐锂业与英伟达 800V 算力供电链——量化氮化镓电源效率提升 2.4% 在 100 兆瓦集群带来的约 178 万美元/年节电收益。",
      projKicker: "INTERACTIVE ENGINEERING PORTFOLIO",
      projTitle: "五大硬核工程与可视化项目",
      projDesc: "每个项目都源于真实实验数据、物理场有限元仿真或工程数据库，支持在线交互演示与源码审阅。",
      fAll: "全部 (5)",
      fBattery: "电池与热安全",
      fPower: "功率半导体",
      fMotor: "电机与整车",
      p1Badge: "旗舰升级 · UCL 硕士论文",
      p1Title: "圆柱锂电池热失控前异常电压机制与 BMS 预警实验室",
      p1Desc: "针对 100% SOC BAK B18650CX-20M（LMFP/NMC 复合正极）开展 ARC 绝热加速量热、X-ray CT、XRD、DSC 与 TGA 联合表征；揭示热失控前两次离散电压跌落（Drop 1 @ 19.6 h, Drop 2 @ 23.6 h）及 3.2 V 异常回升，提出多信号分级预警框架。",
      p1M1L: "早期预警提前量",
      p1M2L: "关键发现",
      p1M3L: "内嵌工具",
      p1M3V: "BMS 模拟器 + CSV 检测器",
      p2Badge: "旗舰重构 · 利物浦本科论文",
      p2Title: "航天用准垂直 GaN 肖特基探测器 300–500 K 表征平台",
      p2Desc: "基于 B1500A 实测数据系统评估 SiO₂ 钝化对准垂直 GaN SBD 正向 I-V、C-V 及反向漏电传输（变程跃迁 VRH）的影响，量化势垒提升与导通电阻权衡，并集成浏览器端 I-V / C-V 参数自动拟合提取器。",
      p2M1L: "势垒高度 (500 K)",
      p2M2L: "导通电阻权衡",
      p2M3L: "内嵌工具",
      p2M3V: "I-V / C-V CSV 提取器",
      p3Badge: "电机电磁设计与自动化脚本",
      p3Title: "8 极 24 槽 V 型内置式永磁同步电机（IPMSM）参数化设计",
      p3Desc: "用 MATLAB 脚本驱动 FEMM 自动生成几何并批量扫参，考虑 M-19 硅钢非线性饱和与齿槽效应，通过 Maxwell 应力张量扫描 0–360° 电流相位（37 工作点）定位 MTPA 最大转矩点（约 3.5 N·m）。",
      p4Badge: "3D 工程可视化",
      p4Title: "EV Teardown · 电动车三电系统 3D 交互拆解",
      p4Desc: "基于 Three.js 构建的纯前端电动车 3D 拆解可视化，涵盖 20 个程序化建模核心部件与 5 种主流电池化学体系对比，将枯燥的三电架构变成可旋转、可爆炸拆解的直观工程沙盘。",
      p5Badge: "开源电化学微工具",
      p5Title: "Battery Atlas · 电池材料体系图谱与性能对比工具",
      p5Desc: "面向电池研发、选型与新能源行研人员的交互式材料数据库工具，支持 LFP、LMFP、NMC、NCA 等主流体系在能量密度、热稳定性、成本与倍率维度上的快速对比。",
      btnOpenLab: "进入交互实验室",
      btnViewLive: "查看在线演示",
      toolsKicker: "OPEN BROWSER LAB TOOLS · ZERO INSTALL",
      toolsTitle: "免费浏览器端工程分析小工具",
      toolsDesc: "把实验室和研发日常最耗时的数据清洗、参数提取与选型对比做成零安装网页工具。所有计算均在你的本地浏览器完成，实验原始数据绝不上传任何服务器。",
      privacyPill: "100% 本地隐私计算 · 支持拖拽 CSV",
      t1Name: "ARC 异常电压与热失控前兆 CSV 检测器",
      t1Desc: "上传 time, voltage, temp 格式 CSV（或一键载入论文演示数据），自动计算基线噪声带、一阶导数 dV/dt 与自放热率 dT/dt，自动标记离散压降/回升事件并导出 JSON/CSV 诊断摘要。",
      t1F1: "支持自定义 ΔV、连续点数与温升速率阈值",
      t1F2: "实时对比传统温度报警与多信号预警提前量",
      t1F3: "一键导出分析结果与高清诊断图",
      t2Name: "B1500A 肖特基器件 I-V / C-V 参数自动提取器",
      t2Desc: "粘贴或上传正向 I-V（V, I）或反向 C-V（V, C）测试数据，内置 GaN / SiC / Si 材料常数预设，自动线性拟合提取势垒高度 ΦB、理想因子 n、导通电阻 Ron、施主浓度 ND 与 R²。",
      t2F1: "支持自定义器件面积、温度 T 与拟合线性区间",
      t2F2: "同步生成半对数 J-V 与 Mott-Schottky (1/C²–V) 曲线",
      t2F3: "一键导出论文/报告级参数汇总表",
      t3Name: "快速工程换算台：电芯比能量与等效电能速算",
      t3Desc: "无需打开 MATLAB 或 Excel——直接在此估算电芯单体能量、质量能量密度与等效热失控电能基准。",
      calcCap: "容量 (mAh)",
      calcVolt: "标称电压 (V)",
      calcMass: "电芯质量 (g)",
      calcOutE: "单体能量",
      calcOutEd: "质量能量密度",
      calcOutKj: "等效电能",
      t3Link: "前往完整版 Battery Atlas",
      btnLaunchTool: "立即免费使用",
      svcKicker: "ENGINEERING AUTOMATION & TECHNICAL SERVICES",
      svcTitle: "科研数据处理、仿真脚本与交互作品集定制",
      svcDesc: "如果你的课题组、实验室或硬件团队每天还在手工整理 Origin/Excel 表格、重复点鼠标跑仿真，或者需要把硬核技术成果包装成可交互网页——我可以帮你用代码与 AI 工作流一次自动化解决。",
      s1Title: "实验数据自动清洗与论文级批量出图",
      s1Desc: "针对电池充放电、ARC、DSC、TGA、XRD 及半导体 B1500A I-V/C-V 等杂乱原始数据，定制一键运行的 Python / MATLAB 管线或网页小工具，自动去噪、提特征、批量输出高清矢量图与标准报告。",
      s1Del: "交付：可复用脚本 + 使用说明 + 可选本地 Web 界面",
      s2Title: "COMSOL / FEMM 参数化建模与批量扫参",
      s2Desc: "用 MATLAB / Python 自动化驱动 FEMM 电磁仿真或 COMSOL 热-电化学耦合参数敏感性分析，替代枯燥手工建模，快速输出 MTPA 曲线、热失控热点分布与设计优化报告。",
      s2Del: "交付：参数化建模代码 + 批量后处理图表 + 英文/中文技术文档",
      s3Title: "交互式学术主页 / 硬件产品技术展厅",
      s3Desc: "把长篇论文、实验室主页或初创硬科技产品白皮书，重构为支持中英双语、可拖拽参数、带实时交互图表与 3D 拆解的现代 Web 展示站（零服务器成本，可直接托管 GitHub Pages）。",
      s3Del: "交付：纯静态源码仓库 + GitHub Pages 上线部署指导",
      s4Title: "硬科技技术调研与产业链量化分析",
      s4Desc: "结合 UCL 电化学/电力电子工程背景与二级市场行研经验，围绕动力/储能电池、宽禁带功率半导体（GaN/SiC）、电驱与算力供电产业链，输出穿透物理机理与成本盈利模型的中英文研究简报。",
      s4Del: "交付：技术路线对比 + 成本/敏感性模型 + 可视化报告",
      scopeKicker: "QUICK BRIEF GENERATOR",
      scopeTitle: "30 秒生成合作需求摘要，一键发邮件沟通",
      scopeDesc: "勾选你需要的服务类型，自动生成清晰的需求邮件草稿，方便快速沟通周期与方案（高校课题组与早期团队提供友好支持价）。",
      sc1: "数据自动化与绘图",
      sc2: "仿真参数化脚本",
      sc3: "交互项目网站定制",
      sc4: "技术与产业链调研",
      btnSendBrief: "生成邮件草稿",
      btnCopyEmail: "复制 stlmvp@163.com",
      profKicker: "ACADEMIC & INDUSTRY TRACK RECORD",
      profTitle: "教育背景与跨学科经历",
      ed1Title: "英国伦敦大学学院 (UCL) · 电化学推进系统 硕士",
      ed1Desc: "系统修读电化学能量转换与存储、电池热管理与安全、电机设计、电力电子与多物理场建模；独立完成圆柱锂电池热失控异常电压硕士论文及 8 极 IPMSM 电机参数化设计项目。",
      ed2Title: "英国利物浦大学 · 计算机科学与电子工程 本科",
      ed2Desc: "CS + EE 跨学科工程训练；掌握 STM32、BUCK/BOOST 功率电路、示波器与 B1500A 半导体参数分析，毕业设计聚焦航天用准垂直 GaN 肖特基辐射探测器电学表征。",
      ed3Title: "上海慈阳投资管理有限公司 · 证券/期货行业研究员（实习）",
      ed3Desc: "覆盖动力/储能电池、光伏风电及英伟达算力服务器产业链，跟踪宁德时代、阳光电源、天齐锂业等龙头财报与产能周期，构建财务预测与情景敏感性模型。",
      ed4Title: "西交利物浦大学 · 计算机科学与技术 本科",
      ed4Desc: "扎实的计算机科学、算法与软件开发基础，具备将传统硬件/实验流程转化为自动化代码工具的核心能力。",
      roleKicker: "TARGET FULL-TIME ROLES & CORE STACK",
      roleTitle: "聚焦方向与技术栈",
      r1Title: "方向 A · 电池安全 / 热管理仿真 / BMS 预警算法",
      r1Desc: "ARC / DSC / TGA / XRD 失效表征、COMSOL 热-电化学耦合建模、Python/MATLAB 多信号异常检测。",
      r2Title: "方向 B · 功率器件 (GaN) / 电源测试验证 / FAE 与系统应用",
      r2Desc: "B1500A I-V/C-V 参数提取、BUCK/BOOST 硬件调试、宽禁带器件在 AI 算力供电与高可靠场景评估。",
      r3Title: "方向 C · 硬科技产业研究 / 企业战投 / 解决方案架构",
      r3Desc: "新能源、功率半导体与具身智能执行器赛道的底层机理拆解、成本穿透模型与中英文专业交付。",
      sk1: "仿真与编程",
      sk2: "实验与表征",
      footerNote: "欢迎全职岗位面试邀约、科研数据自动化定制与开源工具协作。",
      fLinkBat: "锂电池实验室",
      fLinkGan: "GaN 器件平台",
      copiedMsg: "已复制邮箱 stlmvp@163.com",
    },
    en: {
      brandSub: "Electrochemical & Power Lab",
      navTrack: "Lab Track",
      navProjects: "Projects",
      navTools: "Free Tools",
      navServices: "Services",
      navProfile: "Record",
      navCtaTools: "LAB TOOLS",
      drawerKicker: "INTERACTIVE SYSTEM MAP · HOVER TO INSPECT",
      pv1: "ARC Pre-Runaway BMS",
      pv2: "GaN 300–500K Workbench",
      pv3: "IPMSM Motor & 3D EV",
      pv4: "Tools & Lab Automation",
      dlHome: "HOME",
      dlTrack: "ON THE BENCH",
      dlProjects: "PROJECTS",
      dlTools: "FREE LAB TOOLS",
      dlServices: "AUTOMATION SERVICES",
      dlProfile: "TRACK RECORD",
      heroBadge: "Open to 2027 Full-Time R&D Roles & Lab Automation Consulting",
      heroTitle: 'Bridging <span class="accent-teal">Electrochemical &amp; Power Physics</span>, <span class="accent-sky">Interactive Tools</span> &amp; Industry Insight',
      heroLead: "I'm Tianli Shi (史天立) — MSc Electrochemical Propulsion Systems (UCL), BEng Computer Science & Electronic Engineering (University of Liverpool), with secondary-market equity research experience in batteries and semiconductors. I turn experimental characterization and multiphysics modeling into live interactive web labs and browser-native engineering tools.",
      heroCtaPrimary: "Explore Projects ↓",
      heroCtaTools: "Free Lab Tools",
      heroCtaServices: "Custom Scripting →",
      mRepos: "Public Engineering Repos",
      mTools: "Client-Side Lab Tools",
      mDomains: "Battery · GaN · Motor · Research",
      mEnglish: "Bilingual EN / ZH Delivery",
      panelStatus: "100% Client-Side",
      tBatteryTitle: "UCL MSc Thesis · Pre-Runaway Battery Diagnostics",
      scrubHint: "Move cursor over curve to inspect live telemetry",
      legV: "Terminal V(t)",
      tGanTitle: "Liverpool BEng Thesis · Space-Grade GaN SBD",
      qcBatTag: "Interactive Lab + CSV Tool",
      qcBatName: "Li-ion BMS Early-Warning Lab",
      qcGanTag: "300–500K Plots + Extractor",
      qcGanName: "GaN Schottky Device Workbench",
      trackKicker: "ON THE BENCH · IN THE FIELD",
      trackTitle: 'Real hardware data, <span class="accent-teal">not</span> slide-deck theory.',
      trackDesc: "Every interactive lab on this site starts at a physical instrument — an adiabatic calorimeter, a Keysight B1500A probe station, a finite-element solver, or a supply-chain cost model — then gets engineered into fast browser code.",
      tcLabel: "ACTIVE PROOF PLATE",
      pl1Title: "Catching thermal runaway hours before temperature spikes",
      pl1Desc: "On 100% SOC BAK B18650CX-20M cells under HEL BTC130 adiabatic testing, terminal voltage flagged discrete internal-short precursors at 19.6 h (110 °C) and 23.6 h (125–130 °C), followed by a +3.2 V recovery before the 26.6 h overload boundary.",
      pl2Title: "Quantifying the SiO₂ passivation trade-off on space-grade GaN",
      pl2Desc: "Measured quasi-vertical GaN Schottky diodes across 300–500 K: SiO₂ passivation raised effective barrier height from 0.3979 to 0.6605 eV at 500 K and suppressed reverse VRH leakage, while doubling specific on-resistance (4.22 vs 2.02 mΩ·cm²).",
      pl3Title: "Automating nonlinear V-type IPMSM torque optimization",
      pl3Desc: "Replaced manual finite-element geometry clicks with a parameterized MATLAB–FEMM script accounting for M-19 silicon steel saturation and slotting effects, sweeping 0–360° current phase to pinpoint the ~3.5 N·m MTPA locus.",
      pl4Title: "Translating device efficiency into real supply-chain economics",
      pl4Desc: "Combined lab physics with buy-side modeling across CATL, Sungrow, Tianqi Lithium, and the NVIDIA 800V AI rack power chain — quantifying how +2.4% GaN PSU efficiency saves ~2.54 MW (~$1.78M/yr) per 100 MW cluster.",
      projKicker: "INTERACTIVE ENGINEERING PORTFOLIO",
      projTitle: "Five Hard-Tech Engineering & Visualization Projects",
      projDesc: "Built directly on real experimental datasets, finite-element simulations, and engineering databases — ready for live browser inspection.",
      fAll: "All (5)",
      fBattery: "Battery & Safety",
      fPower: "Power Devices",
      fMotor: "Motor & EV",
      p1Badge: "Flagship · UCL MSc Thesis",
      p1Title: "Anomalous Pre-Runaway Voltage Mechanisms & BMS Early-Warning Lab",
      p1Desc: "Combined ARC adiabatic calorimetry, X-ray CT, XRD, DSC, and TGA on 100% SOC BAK B18650CX-20M (LMFP/NMC) cells. Revealed two discrete voltage drops (19.6 h & 23.6 h) and a 3.2 V non-monotonic recovery preceding thermal runaway.",
      p1M1L: "Early Warning Lead",
      p1M2L: "Voltage Signature",
      p1M3L: "Embedded Tool",
      p1M3V: "BMS Replay + CSV Detector",
      p2Badge: "Flagship · Liverpool BEng Thesis",
      p2Title: "Quasi-Vertical GaN Schottky Detector 300–500 K Characterization Platform",
      p2Desc: "Quantified the SiO₂ passivation trade-off across forward I–V, C–V, and reverse Variable Range Hopping (VRH) leakage using B1500A measurements, paired with a client-side I–V / C–V parameter extraction tool.",
      p2M1L: "Barrier Height (500 K)",
      p2M2L: "On-Resistance Trade-off",
      p2M3L: "Embedded Tool",
      p2M3V: "I–V / C–V CSV Extractor",
      p3Badge: "Electromagnetic Motor Design",
      p3Title: "8-Pole 24-Slot V-Type IPMSM Parametric Design & MTPA Optimization",
      p3Desc: "Automated FEMM geometry generation and batch sweeps via MATLAB scripting, accounting for nonlinear M-19 silicon steel saturation and slotting effects; swept 37 phase angles via Maxwell stress tensor to locate MTPA (~3.5 N·m).",
      p4Badge: "3D Engineering Visualization",
      p4Title: "EV Teardown · Interactive 3D Electric Powertrain Explorer",
      p4Desc: "Three.js interactive EV teardown featuring 20 procedural powertrain components and 5 battery chemistries — transforming complex EV architecture into an inspectable browser sandbox.",
      p5Badge: "Open Electrochemistry Tool",
      p5Title: "Battery Atlas · Cathode & Cell Chemistry Comparison Tool",
      p5Desc: "Open-source comparison tool for battery researchers and analysts covering energy density, thermal stability, cost drivers, and rate capability across LFP, LMFP, NMC, and NCA.",
      btnOpenLab: "Open Interactive Lab",
      btnViewLive: "View Live Demo",
      toolsKicker: "OPEN BROWSER LAB TOOLS · ZERO INSTALL",
      toolsTitle: "Free Client-Side Engineering Analysis Tools",
      toolsDesc: "Zero-install browser tools automating tedious experimental data cleaning, parameter extraction, and chemistry benchmarking. All computation runs locally in your browser — raw lab data never leaves your device.",
      privacyPill: "100% Local Processing · Drag & Drop CSV",
      t1Name: "ARC Anomalous Voltage & Pre-Runaway CSV Detector",
      t1Desc: "Upload time, voltage, temp CSV files (or load the thesis dataset) to compute baseline noise bands, dV/dt and self-heating rate dT/dt, detect discrete drop/recovery events, and export JSON/CSV reports.",
      t1F1: "Configurable ΔV, persistence points & dT/dt thresholds",
      t1F2: "Live lead-time comparison: temp-only vs. multi-signal BMS",
      t1F3: "One-click JSON/CSV diagnostic export",
      t2Name: "B1500A Schottky I–V / C–V Parameter Extractor",
      t2Desc: "Paste or drop forward I–V or reverse C–V CSV sweeps with GaN / SiC / Si presets to extract Schottky barrier height ΦB, ideality factor n, Ron, donor concentration ND, and R² automatically.",
      t2F1: "Custom active area, temperature T, and linear-fit window",
      t2F2: "Live semi-log J–V and Mott-Schottky (1/C²–V) curves",
      t2F3: "Export publication-ready parameter summaries",
      t3Name: "Quick Estimator: Cell Specific Energy & Stored Joules",
      t3Desc: "Instant bench check without opening MATLAB or Excel — estimate Wh, gravimetric Wh/kg, and equivalent electrical energy in kJ.",
      calcCap: "Capacity (mAh)",
      calcVolt: "Nominal V (V)",
      calcMass: "Cell Mass (g)",
      calcOutE: "Cell Energy",
      calcOutEd: "Specific Energy",
      calcOutKj: "Stored Energy",
      t3Link: "Open Full Battery Atlas",
      btnLaunchTool: "Launch Free Tool",
      svcKicker: "ENGINEERING AUTOMATION & TECHNICAL SERVICES",
      svcTitle: "Lab Data Automation, Parametric Scripting & Interactive Showcases",
      svcDesc: "If your research group or hardware team still cleans Origin/Excel sheets by hand, runs repetitive GUI sweeps, or wants to turn a dense report into a live interactive web demo — I build clean, reproducible pipelines fast.",
      s1Title: "Automated Lab Data Cleaning & Publication Plotting",
      s1Desc: "Custom Python/MATLAB pipelines or local browser tools for battery cycling, ARC, DSC, TGA, XRD, and B1500A I–V/C–V sweeps — automated denoising, feature extraction, and publication-grade figures.",
      s1Del: "Deliverables: Reusable scripts + docs + optional browser UI",
      s2Title: "COMSOL / FEMM Parametric Modeling & Batch Sweeps",
      s2Desc: "Scripted FEMM electromagnetic sweeps or COMSOL thermal-electrochemical sensitivity studies replacing manual GUI edits, outputting MTPA maps and structured technical reports.",
      s2Del: "Deliverables: Parametric code + batch plots + EN/ZH report",
      s3Title: "Interactive Research Websites & Hardware Showcases",
      s3Desc: "Transform dissertations, lab pages, or hardware whitepapers into responsive bilingual interactive web apps with live charts and 3D demos — zero server cost on GitHub Pages.",
      s3Del: "Deliverables: Static source repo + GitHub Pages deployment guide",
      s4Title: "Hard-Tech Technical Due Diligence & Supply Chain Modeling",
      s4Desc: "Combining UCL electrochemistry/power electronics depth with buy-side research experience across batteries, GaN/SiC power devices, and AI server power chains.",
      s4Del: "Deliverables: Tech comparison + cost/sensitivity model + brief",
      scopeKicker: "QUICK BRIEF GENERATOR",
      scopeTitle: "Draft a Project Inquiry in 30 Seconds",
      scopeDesc: "Select the services you need to generate a structured email draft for timeline and pricing discussion (academic-friendly rates for MSc/PhD labs).",
      sc1: "Data Pipeline & Plotting",
      sc2: "Parametric Simulation",
      sc3: "Interactive Web Showcase",
      sc4: "Tech & Industry Research",
      btnSendBrief: "Open Pre-Filled Email",
      btnCopyEmail: "Copy stlmvp@163.com",
      profKicker: "ACADEMIC & INDUSTRY TRACK RECORD",
      profTitle: "Education & Cross-Disciplinary Background",
      ed1Title: "University College London (UCL) · MSc Electrochemical Propulsion Systems",
      ed1Desc: "Core training in electrochemical energy storage, thermal safety, electric motor design, power electronics, and multiphysics modeling. Thesis on pre-runaway voltage anomalies in cylindrical Li-ion cells.",
      ed2Title: "University of Liverpool · BEng Computer Science & Electronic Engineering",
      ed2Desc: "Combined CS + EE foundation spanning STM32, Buck/Boost converters, oscilloscopes, and B1500A semiconductor characterization; final-year project on space-grade quasi-vertical GaN SBDs.",
      ed3Title: "Shanghai Ciyang Investment Management · Equity/Futures Research Intern",
      ed3Desc: "Covered battery/ESS/PV/wind and NVIDIA AI compute supply chains (CATL, Sungrow, Tianqi Lithium); built revenue, margin, capex, and commodity sensitivity models.",
      ed4Title: "Xi'an Jiaotong-Liverpool University (XJTLU) · BSc Computer Science & Technology",
      ed4Desc: "Strong software engineering and algorithmic foundation enabling rapid conversion of lab workflows into scalable code and web tools.",
      roleKicker: "TARGET FULL-TIME ROLES & CORE STACK",
      roleTitle: "Focus Tracks & Technical Stack",
      r1Title: "Track A · Battery Safety / Thermal Modeling / BMS Diagnostics",
      r1Desc: "ARC/DSC/TGA/XRD failure characterization, COMSOL thermal-electrochemical modeling, Python/MATLAB multi-signal early warning.",
      r2Title: "Track B · Power Devices (GaN) / Power Test & Verification / FAE",
      r2Desc: "B1500A I–V/C–V extraction, Buck/Boost power circuits, wide-bandgap evaluation for AI power delivery & high-reliability systems.",
      r3Title: "Track C · Hard-Tech Research / Corporate Strategy / Solutions Engineering",
      r3Desc: "First-principles technical evaluation across batteries, power semiconductors, and embodied actuators paired with financial modeling.",
      sk1: "Simulation & Code",
      sk2: "Lab & Instrumentation",
      footerNote: "Open to full-time R&D opportunities, lab automation commissions, and open-source collaborations.",
      fLinkBat: "Battery Safety Lab",
      fLinkGan: "GaN Device Lab",
      copiedMsg: "Copied stlmvp@163.com to clipboard",
    },
  };

  let currentLang = localStorage.getItem("tianli_lang_pref") || "en";

  // 3. Split-Character Hover Initializer (Re-runs cleanly on language switch)
  function initSplitHover() {
    if (prefersReduced) return;
    document.querySelectorAll("[data-split-hover]").forEach((el) => {
      const text = el.textContent.trim();
      if (!text) return;
      const frag = document.createElement("span");
      frag.className = "split-wrap";
      Array.from(text).forEach((ch, idx) => {
        const sp = document.createElement("span");
        sp.className = "split-char";
        sp.style.setProperty("--ci", idx);
        sp.setAttribute("data-ch", ch === " " ? "\u00A0" : ch);
        sp.textContent = ch === " " ? "\u00A0" : ch;
        frag.appendChild(sp);
      });
      el.innerHTML = "";
      el.appendChild(frag);
    });
  }

  function applyLang(lang, persist = false) {
    currentLang = lang;
    if (persist) {
      localStorage.setItem("tianli_lang_pref", lang);
      localStorage.setItem("tianli_lang", lang);
    }
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-lang-label]").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-lang-label") === lang);
    });
    initSplitHover();
    updateBriefMailto();
    updateWorkbenchHeaders();
    drawHeroChart();
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLang(currentLang === "zh" ? "en" : "zh", true);
  });

  // 4. Fast Kinetic Curtain Preloader (~560ms, auto-skips on repeat session)
  (function initPreloader() {
    const pre = document.getElementById("preloader");
    const pctEl = document.getElementById("preloaderPct");
    const fillEl = document.getElementById("preloaderFill");
    if (!pre) return;
    if (prefersReduced || sessionStorage.getItem("ts_intro_seen") === "1") {
      pre.classList.add("is-done");
      return;
    }
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      sessionStorage.setItem("ts_intro_seen", "1");
      pre.classList.add("is-done");
    };
    pre.addEventListener("click", finish);
    const start = performance.now();
    const dur = 540;
    function tick(now) {
      if (finished) return;
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const n = Math.round(eased * 100);
      if (pctEl) pctEl.textContent = `${String(n).padStart(3, "0")}%`;
      if (fillEl) fillEl.style.width = `${n}%`;
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(finish, 90);
    }
    requestAnimationFrame(tick);
  })();

  // 5. Fullscreen Dark-Olive Navigation Drawer + 2x2 Elliptical Preview Cross-Fade
  const menuToggle = document.getElementById("menuToggle");
  const navDrawer = document.getElementById("navDrawer");
  const drawerLinks = document.querySelectorAll(".drawer-link");
  const previewTiles = document.querySelectorAll(".preview-tile");

  function setDrawerOpen(open) {
    document.body.classList.toggle("drawer-open", open);
    navDrawer.classList.toggle("is-open", open);
    navDrawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
  }
  menuToggle.addEventListener("click", () => {
    setDrawerOpen(!navDrawer.classList.contains("is-open"));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navDrawer.classList.contains("is-open")) setDrawerOpen(false);
  });

  drawerLinks.forEach((link) => {
    const activate = () => {
      drawerLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      const target = link.getAttribute("data-target-preview");
      previewTiles.forEach((t) => t.classList.toggle("active", t.getAttribute("data-preview") === target));
    };
    link.addEventListener("mouseenter", activate);
    link.addEventListener("focus", activate);
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  // 6. Scroll-Linked Telemetry (Top Bar, Menu Perimeter Ring, Section Code, SVG Signature Draw, Active Plate)
  const topbarProgress = document.getElementById("topbarProgress");
  const menuRingFill = document.getElementById("menuRingFill");
  const scrollPctReadout = document.getElementById("scrollPctReadout");
  const activeSectionCode = document.getElementById("activeSectionCode");
  const heroTopo = document.getElementById("heroTopo");
  const trackSigPath = document.getElementById("trackSigPath");
  const footerSigPath = document.getElementById("footerSigPath");
  const trackSection = document.getElementById("track");
  const footerSection = document.getElementById("contact");
  const labeledSections = Array.from(document.querySelectorAll("[data-section-label]"));
  const plateCards = Array.from(document.querySelectorAll(".plate-card"));
  const trackStepNum = document.getElementById("trackStepNum");
  const trackDots = Array.from(document.querySelectorAll("#trackDots span"));
  const topNavLinks = Array.from(document.querySelectorAll(".nav-links a"));

  const trackSigLen = trackSigPath ? trackSigPath.getTotalLength() : 0;
  const footerSigLen = footerSigPath ? footerSigPath.getTotalLength() : 0;
  if (trackSigPath) {
    trackSigPath.style.strokeDasharray = trackSigLen;
    trackSigPath.style.strokeDashoffset = trackSigLen;
  }
  if (footerSigPath) {
    footerSigPath.style.strokeDasharray = footerSigLen;
    footerSigPath.style.strokeDashoffset = footerSigLen;
  }

  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;

  function onScrollFrame() {
    const y = window.scrollY;
    scrollVelocity = scrollVelocity * 0.85 + (y - lastScrollY) * 0.15;
    lastScrollY = y;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, y / maxScroll));

    if (topbarProgress) topbarProgress.style.width = `${(pct * 100).toFixed(1)}%`;
    if (menuRingFill) menuRingFill.style.strokeDashoffset = `${(156 * (1 - pct)).toFixed(1)}`;
    if (scrollPctReadout) scrollPctReadout.textContent = `${String(Math.round(pct * 100)).padStart(2, "0")}%`;

    // Active section code + top nav highlight
    let currentLabel = "01 / LAB";
    let currentId = "top";
    const probeY = y + window.innerHeight * 0.32;
    labeledSections.forEach((sec) => {
      if (sec.offsetTop <= probeY) {
        currentLabel = sec.getAttribute("data-section-label");
        currentId = sec.id || "top";
      }
    });
    if (activeSectionCode) activeSectionCode.textContent = currentLabel;
    topNavLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });

    // Track section scroll-drawn SVG signature & active plate indicator
    if (trackSection && trackSigPath) {
      const rect = trackSection.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight * 0.35);
      const prog = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / span));
      trackSigPath.style.strokeDashoffset = `${(trackSigLen * (1 - prog)).toFixed(1)}`;

      let activeIdx = 0;
      plateCards.forEach((card, idx) => {
        const cr = card.getBoundingClientRect();
        if (cr.top < window.innerHeight * 0.56) activeIdx = idx;
      });
      plateCards.forEach((card, idx) => card.classList.toggle("active", idx === activeIdx));
      if (trackStepNum) trackStepNum.textContent = `0${activeIdx + 1}`;
      trackDots.forEach((d, idx) => d.classList.toggle("active", idx <= activeIdx));
    }

    // Footer scroll-drawn signature
    if (footerSection && footerSigPath) {
      const fr = footerSection.getBoundingClientRect();
      const fprog = Math.min(1, Math.max(0, (window.innerHeight - fr.top) / (fr.height + 120)));
      footerSigPath.style.strokeDashoffset = `${(footerSigLen * (1 - fprog)).toFixed(1)}`;
    }
  }

  window.addEventListener("scroll", onScrollFrame, { passive: true });
  onScrollFrame();

  // 7. Scroll-Velocity Kinetic Marquee
  const marqueeTrack = document.getElementById("marqueeTrack");
  let marqueeX = 0;
  let marqueePaused = false;
  if (marqueeTrack && !prefersReduced) {
    marqueeTrack.parentElement.addEventListener("mouseenter", () => { marqueePaused = true; });
    marqueeTrack.parentElement.addEventListener("mouseleave", () => { marqueePaused = false; });

    function tickMarquee() {
      const seqW = marqueeTrack.firstElementChild ? marqueeTrack.firstElementChild.offsetWidth : 1000;
      const baseSpeed = marqueePaused ? 0.25 : 0.85;
      const boost = Math.min(4.5, Math.abs(scrollVelocity) * 0.28);
      marqueeX -= (baseSpeed + boost);
      if (Math.abs(marqueeX) >= seqW) marqueeX += seqW;
      const skew = Math.max(-5, Math.min(5, -scrollVelocity * 0.14));
      marqueeTrack.style.transform = `translate3d(${marqueeX.toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      scrollVelocity *= 0.92;
      requestAnimationFrame(tickMarquee);
    }
    requestAnimationFrame(tickMarquee);
  }

  // 8. Intersection Observer for Lime Wipe-Bars & Staggered Scroll Reveals (instant on anchor jump)
  const revealNodes = Array.from(document.querySelectorAll(".reveal-up, .reveal-wipe"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: "80px 0px 80px 0px" }
  );
  revealNodes.forEach((el) => io.observe(el));

  function sweepVisibleReveals() {
    const vh = window.innerHeight + 80;
    revealNodes.forEach((el) => {
      if (!el.classList.contains("in-view") && el.getBoundingClientRect().top < vh) {
        el.classList.add("in-view");
        io.unobserve(el);
      }
    });
  }
  window.addEventListener("scroll", sweepVisibleReveals, { passive: true });
  window.addEventListener("hashchange", () => setTimeout(sweepVisibleReveals, 60));
  sweepVisibleReveals();

  // 9. Desktop Precision Reticle Cursor, Magnetic Pull & Hero Topographic Parallax
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !prefersReduced) {
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    const labelEl = document.getElementById("cursorLabel");
    let mx = -100, my = -100, rx = -100, ry = -100;

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx - 3.5}px, ${my - 3.5}px, 0)`;

      // Subtle Hero topographic contour parallax
      if (heroTopo && window.scrollY < window.innerHeight) {
        const px = ((mx / window.innerWidth) - 0.5) * -18;
        const py = ((my / window.innerHeight) - 0.5) * -12;
        heroTopo.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
      }

      // Contrast polarity adaptation over dark olive/carbon sections
      const overDark = e.target.closest(".section-alt, .hero-panel, .scope-box, .footer, .nav-drawer, .marquee-band");
      dot.classList.toggle("on-dark", Boolean(overDark));
      ring.classList.toggle("on-dark", Boolean(overDark));

      const cursorHost = e.target.closest("[data-cursor]");
      if (cursorHost) {
        labelEl.textContent = cursorHost.getAttribute("data-cursor");
        ring.classList.add("has-label");
      } else {
        labelEl.textContent = "";
        ring.classList.remove("has-label");
      }
    });

    function animateRing() {
      rx += (mx - rx) * 0.22;
      ry += (my - ry) * 0.22;
      if (ring.classList.contains("has-label")) {
        ring.style.transform = `translate3d(${(rx + 14).toFixed(1)}px, ${(ry + 14).toFixed(1)}px, 0)`;
      } else {
        const rw = ring.offsetWidth / 2;
        const rh = ring.offsetHeight / 2;
        ring.style.transform = `translate3d(${(rx - rw).toFixed(1)}px, ${(ry - rh).toFixed(1)}px, 0)`;
      }
      requestAnimationFrame(animateRing);
    }
    requestAnimationFrame(animateRing);

    // Magnetic micro-pull on primary controls
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  // 10. Project Filter Bar
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.getAttribute("data-filter");
      cards.forEach((card) => {
        const cats = card.getAttribute("data-category") || "";
        card.classList.toggle("hidden", f !== "all" && !cats.includes(f));
      });
    });
  });

  // 11. Inline Quick Cell Estimator
  const capIn = document.getElementById("calcCap");
  const voltIn = document.getElementById("calcVolt");
  const massIn = document.getElementById("calcMass");
  function updateCellCalc() {
    const cap = Math.max(0, parseFloat(capIn.value) || 0);
    const v = Math.max(0, parseFloat(voltIn.value) || 0);
    const m = Math.max(0.1, parseFloat(massIn.value) || 1);
    const wh = (cap / 1000) * v;
    const whKg = wh / (m / 1000);
    const kj = wh * 3.6;
    document.getElementById("outWh").textContent = `${wh.toFixed(2)} Wh`;
    document.getElementById("outWhKg").textContent = `${whKg.toFixed(1)} Wh/kg`;
    document.getElementById("outKj").textContent = `${kj.toFixed(2)} kJ`;
  }
  [capIn, voltIn, massIn].forEach((inp) => inp.addEventListener("input", updateCellCalc));
  updateCellCalc();

  // 12. Scope Brief Generator + Copy Email Toast
  const scopeChips = document.querySelectorAll(".scope-chip");
  function updateBriefMailto() {
    const selected = Array.from(scopeChips)
      .filter((c) => c.classList.contains("active"))
      .map((c) => (currentLang === "zh" ? c.getAttribute("data-val") : c.getAttribute("data-en")));
    const topics = selected.length ? selected.join(" + ") : (currentLang === "zh" ? "技术咨询/合作" : "Engineering Inquiry");
    const subject = currentLang === "zh" ? `[合作咨询] ${topics}` : `[Project Inquiry] ${topics}`;
    const body = currentLang === "zh"
      ? `你好史天立：\n\n我看到了你的个人工程实验室网站，想咨询以下方向的合作：\n- 需求类型：${topics}\n- 数据/项目背景：\n- 期望交付时间：\n\n期待你的回复！`
      : `Hi Tianli,\n\nI visited your interactive engineering portfolio and would like to discuss:\n- Scope: ${topics}\n- Dataset / project context:\n- Target timeline:\n\nBest regards,`;
    document.getElementById("mailtoBrief").setAttribute(
      "href",
      `mailto:stlmvp@163.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    );
  }
  scopeChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("active");
      updateBriefMailto();
    });
  });

  const toast = document.getElementById("toast");
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2400);
  }
  document.getElementById("copyEmailBtn").addEventListener("click", () => {
    navigator.clipboard?.writeText("stlmvp@163.com").catch(() => {});
    showToast(i18n[currentLang].copiedMsg);
  });

  // 13. Dual-Mode Scrubbable Hero Telemetry Canvas (ARC V(t) <-> GaN 300-500K I-V)
  let chartMode = "arc";
  let scrubNormX = null; // 0..1 when hovered/dragged

  const arcPts = [
    [0, 4.17], [6, 4.09], [14, 4.02], [19.55, 3.98],
    [19.65, 2.48], [20.3, 2.42], [21.6, 2.40], [23.5, 2.25],
    [23.65, 0.20], [24.2, 1.35], [24.7, 1.82], [25.0, 1.62],
    [25.6, 3.15], [26.2, 3.46], [26.6, 3.40], [26.75, 0.15], [28, 0.14],
  ];

  // Faithful semi-log forward J-V curves (log10(J [A/cm^2])) at 300 K: SiO2 passivated vs unpassivated
  const ganPassPts = [
    [0.05, -8.8], [0.15, -7.2], [0.25, -5.6], [0.35, -4.0], [0.50, -1.8],
    [0.70, -0.3], [0.95, 0.65], [1.20, 1.25], [1.46, 1.68], [1.80, 2.02],
  ];
  const ganUnpassPts = [
    [0.05, -6.2], [0.15, -4.7], [0.25, -3.2], [0.35, -1.8], [0.50, -0.2],
    [0.70, 0.88], [0.96, 1.56], [1.20, 1.92], [1.46, 2.18], [1.80, 2.38],
  ];

  function interpCurve(pts, xVal) {
    if (xVal <= pts[0][0]) return pts[0][1];
    if (xVal >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[i + 1];
      if (xVal >= x0 && xVal <= x1) {
        const f = (xVal - x0) / Math.max(1e-6, x1 - x0);
        return y0 + f * (y1 - y0);
      }
    }
    return pts[pts.length - 1][1];
  }

  function updateWorkbenchHeaders() {
    const titleEl = document.getElementById("workbenchTitle");
    const subEl = document.getElementById("workbenchSub");
    const chipEl = document.getElementById("workbenchChip");
    const legendEl = document.getElementById("miniLegend");
    if (!titleEl) return;

    if (chartMode === "arc") {
      titleEl.textContent = i18n[currentLang].tBatteryTitle;
      subEl.textContent = "BAK B18650CX-20M · ARC / CT / XRD / DSC / TGA";
      chipEl.textContent = "~7.1h Lead";
      legendEl.innerHTML = `<span><i class="dot dot-teal"></i> ${i18n[currentLang].legV}</span><span><i class="dot dot-amber"></i> Drop 1 (19.6 h)</span><span><i class="dot dot-rose"></i> Drop 2 &amp; Recovery</span>`;
    } else {
      titleEl.textContent = i18n[currentLang].tGanTitle;
      subEl.textContent = "Keysight B1500A · 300–500 K · Forward log10(J) vs V";
      chipEl.textContent = "ΦB 0.75 vs 0.49 eV";
      legendEl.innerHTML = `<span><i class="dot dot-teal"></i> SiO₂ Passivated (Ron 4.22)</span><span><i class="dot dot-amber"></i> Unpassivated (Ron 2.02)</span>`;
    }
  }

  document.querySelectorAll(".mode-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".mode-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      chartMode = tab.getAttribute("data-chart-mode");
      scrubNormX = null;
      updateWorkbenchHeaders();
      drawHeroChart();
    });
  });

  function drawHeroChart() {
    const canvas = document.getElementById("heroMiniChart");
    const readout = document.getElementById("scrubReadout");
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 440, h = 162;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const pad = { l: 38, r: 14, t: 14, b: 22 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    if (chartMode === "arc") {
      const xOf = (t) => pad.l + (t / 28) * pw;
      const yOf = (v) => pad.t + ph - (v / 4.5) * ph;

      ctx.strokeStyle = "rgba(244,244,237,0.12)";
      ctx.lineWidth = 1;
      [0, 1, 2, 3, 4].forEach((v) => {
        const y = yOf(v);
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
        ctx.fillStyle = "#a6aea0";
        ctx.font = "10px ui-monospace, monospace";
        ctx.fillText(`${v}V`, 10, y + 3);
      });

      ctx.fillStyle = "rgba(224, 90, 58, 0.2)";
      ctx.fillRect(xOf(26.6), pad.t, xOf(28) - xOf(26.6), ph);

      const drawDash = (t, color) => {
        ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = color;
        ctx.beginPath(); ctx.moveTo(xOf(t), pad.t); ctx.lineTo(xOf(t), pad.t + ph); ctx.stroke();
        ctx.restore();
      };
      drawDash(19.6, "rgba(229,169,59,0.75)");
      drawDash(23.6, "rgba(224,90,58,0.8)");

      const prePts = arcPts.slice(0, 15);
      ctx.beginPath();
      ctx.moveTo(xOf(prePts[0][0]), yOf(0));
      prePts.forEach(([t, v]) => ctx.lineTo(xOf(t), yOf(v)));
      ctx.lineTo(xOf(prePts[prePts.length - 1][0]), yOf(0));
      ctx.closePath();
      ctx.fillStyle = "rgba(210, 255, 0, 0.08)";
      ctx.fill();

      ctx.beginPath();
      prePts.forEach(([t, v], idx) => (idx === 0 ? ctx.moveTo(xOf(t), yOf(v)) : ctx.lineTo(xOf(t), yOf(v))));
      ctx.strokeStyle = "#d2ff00";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(xOf(26.6), yOf(3.40));
      ctx.lineTo(xOf(26.75), yOf(0.15));
      ctx.lineTo(xOf(28), yOf(0.14));
      ctx.strokeStyle = "rgba(166,174,160,0.5)";
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      [[19.65, 2.48, "#e5a93b"], [23.65, 0.20, "#e05a3a"], [26.2, 3.46, "#f4f4ed"]].forEach(([t, v, c]) => {
        ctx.beginPath(); ctx.arc(xOf(t), yOf(v), 4, 0, Math.PI * 2);
        ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = "#111513"; ctx.lineWidth = 1.5; ctx.stroke();
      });

      ctx.fillStyle = "#a6aea0";
      ctx.font = "10px ui-monospace, monospace";
      [0, 8, 16, 20, 24, 27].forEach((t) => ctx.fillText(`${t}h`, xOf(t) - 6, h - 6));

      if (scrubNormX !== null) {
        const tVal = Math.max(0, Math.min(28, scrubNormX * 28));
        const vVal = interpCurve(arcPts, tVal);
        const sx = xOf(tVal), sy = yOf(vVal);
        ctx.strokeStyle = "rgba(210,255,0,0.85)";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(sx, pad.t); ctx.lineTo(sx, pad.t + ph); ctx.stroke();
        ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#d2ff00"; ctx.fill(); ctx.strokeStyle = "#111513"; ctx.lineWidth = 1.8; ctx.stroke();

        const stage = tVal < 19.5 ? "BASELINE"
          : tVal < 23.5 ? "DROP 1 · 110 °C"
          : tVal < 24.1 ? "DROP 2 · 125–130 °C"
          : tVal <= 26.6 ? "RECOVERY · +3.2 V"
          : "ADC OVERLOAD";
        if (readout) readout.innerHTML = `<span>t = <strong>${tVal.toFixed(2)} h</strong> · V = <strong>${vVal.toFixed(2)} V</strong></span><span style="color:#d2ff00">${stage}</span>`;
      } else if (readout) {
        readout.innerHTML = `<span class="scrub-hint">${i18n[currentLang].scrubHint}</span>`;
      }
    } else {
      // GaN 300K semi-log J-V comparison
      const xOf = (v) => pad.l + (v / 1.8) * pw;
      const yOf = (lg) => pad.t + ph - ((lg - (-9)) / 12) * ph;

      ctx.strokeStyle = "rgba(244,244,237,0.12)";
      ctx.lineWidth = 1;
      [-9, -6, -3, 0, 3].forEach((lg) => {
        const y = yOf(lg);
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
        ctx.fillStyle = "#a6aea0";
        ctx.font = "9px ui-monospace, monospace";
        ctx.fillText(`1e${lg}`, 4, y + 3);
      });

      const plotSeries = (pts, color, dash = []) => {
        ctx.save(); ctx.setLineDash(dash); ctx.strokeStyle = color; ctx.lineWidth = 2.1;
        ctx.beginPath();
        pts.forEach(([v, lg], i) => (i === 0 ? ctx.moveTo(xOf(v), yOf(lg)) : ctx.lineTo(xOf(v), yOf(lg))));
        ctx.stroke(); ctx.restore();
      };
      plotSeries(ganUnpassPts, "#e5a93b", [4, 3]);
      plotSeries(ganPassPts, "#d2ff00");

      ctx.fillStyle = "#a6aea0";
      ctx.font = "10px ui-monospace, monospace";
      [0, 0.4, 0.8, 1.2, 1.6].forEach((v) => ctx.fillText(`${v}V`, xOf(v) - 8, h - 6));

      if (scrubNormX !== null) {
        const vVal = Math.max(0.05, Math.min(1.8, scrubNormX * 1.8));
        const jPass = interpCurve(ganPassPts, vVal);
        const jUn = interpCurve(ganUnpassPts, vVal);
        const sx = xOf(vVal);
        ctx.strokeStyle = "rgba(210,255,0,0.8)";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(sx, pad.t); ctx.lineTo(sx, pad.t + ph); ctx.stroke();
        [[jPass, "#d2ff00"], [jUn, "#e5a93b"]].forEach(([lg, c]) => {
          ctx.beginPath(); ctx.arc(sx, yOf(lg), 4.5, 0, Math.PI * 2);
          ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = "#111513"; ctx.lineWidth = 1.5; ctx.stroke();
        });
        if (readout) {
          readout.innerHTML = `<span>V = <strong>${vVal.toFixed(2)} V</strong></span><span style="color:#d2ff00">SiO₂: 10^${jPass.toFixed(1)} · Unpass: 10^${jUn.toFixed(1)} A/cm²</span>`;
        }
      } else if (readout) {
        readout.innerHTML = `<span class="scrub-hint">${i18n[currentLang].scrubHint}</span>`;
      }
    }
  }

  const heroCanvas = document.getElementById("heroMiniChart");
  if (heroCanvas) {
    const updateScrub = (clientX) => {
      const rect = heroCanvas.getBoundingClientRect();
      const padL = (38 / 440) * rect.width;
      const padR = (14 / 440) * rect.width;
      const norm = (clientX - rect.left - padL) / Math.max(1, rect.width - padL - padR);
      scrubNormX = Math.max(0, Math.min(1, norm));
      drawHeroChart();
    };
    heroCanvas.addEventListener("pointermove", (e) => updateScrub(e.clientX));
    heroCanvas.addEventListener("pointerdown", (e) => updateScrub(e.clientX));
    heroCanvas.addEventListener("pointerleave", () => {
      scrubNormX = null;
      drawHeroChart();
    });
  }

  // Initial Boot
  applyLang(currentLang);
})();
