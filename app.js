(() => {
  const isLocal = ["localhost", "127.0.0.1", ""].includes(window.location.hostname);

  // Seamless link resolution for local preview vs. GitHub Pages production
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

  // Bilingual dictionary
  const i18n = {
    zh: {
      brandSub: "电化学推进与功率工程实验室",
      navProjects: "交互项目",
      navTools: "免费工程工具",
      navServices: "技术服务",
      navProfile: "背景与能力",
      navContact: "联系合作",
      heroBadge: "开放 2027 硬科技全职岗位 & 科研数据/仿真自动化定制",
      heroTitle: '连接<span class="accent-teal">电化学与功率硬件机理</span>、<span class="accent-sky">交互工程工具</span>与产业洞察',
      heroLead: "我是史天立（Tianli Shi），伦敦大学学院（UCL）电化学推进系统硕士、利物浦大学计算机科学与电子工程本科，并具备新能源与半导体产业链投研经历。我把实验表征、多物理场建模与软件工程结合，将研究转化为可交互的网页实验室与浏览器端工程分析工具。",
      heroCtaPrimary: "探索交互式项目矩阵 ↓",
      heroCtaTools: "使用免费实验分析工具",
      heroCtaServices: "科研/工程脚本定制 →",
      mRepos: "开源工程可视化仓库",
      mTools: "浏览器零安装分析工具",
      mDomains: "电池 · GaN · 电机 · 投研",
      mEnglish: "中英双语工程交付",
      panelStatus: "100% 本地浏览器运行",
      tBatteryTitle: "UCL 硕士研究 · 锂电池热失控预警",
      legV: "端电压 V(t)",
      tGanTitle: "利物浦本科研究 · 航天用 GaN 肖特基器件",
      qcBatTag: "交互实验室 + CSV 工具",
      qcBatName: "锂电池热失控 BMS 预警台",
      qcGanTag: "300–500K 表征 + 提取器",
      qcGanName: "GaN 肖特基电学分析台",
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
      btnOpenLab: "进入交互实验室 ↗",
      btnViewLive: "查看在线演示 ↗",
      toolsKicker: "OPEN BROWSER LAB TOOLS · ZERO INSTALL",
      toolsTitle: "免费浏览器端工程分析小工具",
      toolsDesc: "把实验室和研发日常最耗时的数据清洗、参数提取与选型对比做成零安装网页工具。所有计算均在你的本地浏览器完成，实验原始数据绝不上传任何服务器。",
      privacyPill: "🔒 100% 本地隐私计算 · 支持直接拖拽 CSV",
      t1Name: "ARC 异常电压与热失控前兆 CSV 检测器",
      t1Desc: "上传 time, voltage, temp 格式 CSV（或一键载入论文演示数据），自动计算基线噪声带、一阶导数 dV/dt 与自放热率 dT/dt，自动标记离散压降/回升事件并导出 JSON/CSV 诊断摘要。",
      t1F1: "支持自定义 ΔV、连续点数与温升速率阈值",
      t1F2: "实时对比传统温度报警与多信号预警提前量",
      t1F3: "一键导出分析结果与暗色高清图",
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
      t3Link: "前往完整版 Battery Atlas ↗",
      btnLaunchTool: "立即免费使用 ↗",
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
      btnSendBrief: "生成邮件草稿发送 ↗",
      btnCopyEmail: "复制邮箱 stlmvp@163.com",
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
      navProjects: "Projects",
      navTools: "Free Lab Tools",
      navServices: "Services",
      navProfile: "Background",
      navContact: "Contact",
      heroBadge: "Open to 2027 Full-Time R&D Roles & Lab Automation Consulting",
      heroTitle: 'Bridging <span class="accent-teal">Electrochemical &amp; Power Physics</span>, <span class="accent-sky">Interactive Tools</span> &amp; Industry Insight',
      heroLead: "I'm Tianli Shi (史天立) — MSc Electrochemical Propulsion Systems (UCL), BEng Computer Science & Electronic Engineering (University of Liverpool), with secondary-market equity research experience in batteries and semiconductors. I turn experimental characterization and multiphysics modeling into live interactive web labs and browser-native engineering tools.",
      heroCtaPrimary: "Explore Interactive Projects ↓",
      heroCtaTools: "Launch Free Lab Tools",
      heroCtaServices: "Custom Scripting & Consulting →",
      mRepos: "Public Engineering Repos",
      mTools: "Client-Side Lab Tools",
      mDomains: "Battery · GaN · Motor · Research",
      mEnglish: "Bilingual EN / ZH Delivery",
      panelStatus: "100% Client-Side Engine",
      tBatteryTitle: "UCL MSc Thesis · Pre-Runaway Battery Diagnostics",
      legV: "Terminal V(t)",
      tGanTitle: "Liverpool BEng Thesis · Space-Grade GaN SBD",
      qcBatTag: "Interactive Lab + CSV Tool",
      qcBatName: "Li-ion BMS Early-Warning Lab",
      qcGanTag: "300–500K Plots + Extractor",
      qcGanName: "GaN Schottky Device Workbench",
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
      btnOpenLab: "Open Interactive Lab ↗",
      btnViewLive: "View Live Demo ↗",
      toolsKicker: "OPEN BROWSER LAB TOOLS · ZERO INSTALL",
      toolsTitle: "Free Client-Side Engineering Analysis Tools",
      toolsDesc: "Zero-install browser tools automating tedious experimental data cleaning, parameter extraction, and chemistry benchmarking. All computation runs locally in your browser — raw lab data never leaves your device.",
      privacyPill: "🔒 100% Local Processing · Drag & Drop CSV",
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
      t3Link: "Open Full Battery Atlas ↗",
      btnLaunchTool: "Launch Free Tool ↗",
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
      btnSendBrief: "Open Pre-Filled Email ↗",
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
    updateBriefMailto();
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    applyLang(currentLang === "zh" ? "en" : "zh", true);
  });

  // Project filter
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

  // Inline Quick Cell Estimator
  const capIn = document.getElementById("calcCap");
  const voltIn = document.getElementById("calcVolt");
  const massIn = document.getElementById("calcMass");
  function updateCellCalc() {
    const cap = Math.max(0, parseFloat(capIn.value) || 0);
    const v = Math.max(0, parseFloat(voltIn.value) || 0);
    const m = Math.max(0.1, parseFloat(massIn.value) || 1);
    const wh = (cap / 1000) * v;
    const whKg = (wh / (m / 1000));
    const kj = wh * 3.6;
    document.getElementById("outWh").textContent = `${wh.toFixed(2)} Wh`;
    document.getElementById("outWhKg").textContent = `${whKg.toFixed(1)} Wh/kg`;
    document.getElementById("outKj").textContent = `${kj.toFixed(2)} kJ`;
  }
  [capIn, voltIn, massIn].forEach((inp) => inp.addEventListener("input", updateCellCalc));
  updateCellCalc();

  // Scope brief generator
  const scopeChips = document.querySelectorAll(".scope-chip");
  function updateBriefMailto() {
    const selected = Array.from(scopeChips)
      .filter((c) => c.classList.contains("active"))
      .map((c) => (currentLang === "zh" ? c.getAttribute("data-val") : c.getAttribute("data-en")));
    const topics = selected.length ? selected.join(" + ") : (currentLang === "zh" ? "技术咨询/合作" : "Engineering Inquiry");
    const subject = currentLang === "zh"
      ? `[合作咨询] ${topics}`
      : `[Project Inquiry] ${topics}`;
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

  // Copy email with toast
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

  // Draw crisp Hero Mini ARC Voltage Preview Canvas (faithful to UCL Thesis Table 4.1)
  function drawHeroChart() {
    const canvas = document.getElementById("heroMiniChart");
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 440, h = 146;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const pad = { l: 34, r: 14, t: 14, b: 22 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    const xOf = (t) => pad.l + (t / 28) * pw;
    const yOf = (v) => pad.t + ph - (v / 4.5) * ph;

    // Grid
    ctx.strokeStyle = "rgba(148,163,184,0.12)";
    ctx.lineWidth = 1;
    [0, 1, 2, 3, 4].forEach((v) => {
      const y = yOf(v);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
      ctx.fillStyle = "#64748b";
      ctx.font = "10px ui-monospace, monospace";
      ctx.fillText(`${v}V`, 8, y + 3);
    });

    // Post-overload shading (>26.6h)
    ctx.fillStyle = "rgba(244, 63, 94, 0.12)";
    ctx.fillRect(xOf(26.6), pad.t, xOf(28) - xOf(26.6), ph);

    // Event verticals
    const drawMarker = (t, color) => {
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = color;
      ctx.beginPath(); ctx.moveTo(xOf(t), pad.t); ctx.lineTo(xOf(t), pad.t + ph); ctx.stroke();
      ctx.restore();
    };
    drawMarker(19.6, "rgba(245,158,11,0.7)");
    drawMarker(23.6, "rgba(244,63,94,0.7)");

    // Curve data faithful to Thesis Fig 4.13 / Table 4.1
    const pts = [
      [0, 4.17], [6, 4.09], [14, 4.02], [19.55, 3.98],
      [19.65, 2.48], [20.3, 2.42], [21.6, 2.40], [23.5, 2.25],
      [23.65, 0.20], [24.2, 1.35], [24.7, 1.82], [25.0, 1.62],
      [25.6, 3.15], [26.2, 3.46], [26.6, 3.40]
    ];

    // Area gradient
    const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ph);
    grad.addColorStop(0, "rgba(45,212,191,0.22)");
    grad.addColorStop(1, "rgba(45,212,191,0.0)");
    ctx.beginPath();
    ctx.moveTo(xOf(pts[0][0]), yOf(0));
    pts.forEach(([t, v]) => ctx.lineTo(xOf(t), yOf(v)));
    ctx.lineTo(xOf(pts[pts.length - 1][0]), yOf(0));
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Main stroke
    ctx.beginPath();
    pts.forEach(([t, v], idx) => (idx === 0 ? ctx.moveTo(xOf(t), yOf(v)) : ctx.lineTo(xOf(t), yOf(v))));
    ctx.strokeStyle = "#2dd4bf";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Qualitative overload tail
    ctx.beginPath();
    ctx.moveTo(xOf(26.6), yOf(3.40));
    ctx.lineTo(xOf(26.75), yOf(0.15));
    ctx.lineTo(xOf(28), yOf(0.14));
    ctx.strokeStyle = "rgba(148,163,184,0.45)";
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);

    // Highlight nodes
    const drawDot = (t, v, color) => {
      ctx.beginPath(); ctx.arc(xOf(t), yOf(v), 4, 0, Math.PI * 2);
      ctx.fillStyle = color; ctx.fill();
      ctx.strokeStyle = "#080f1a"; ctx.lineWidth = 1.5; ctx.stroke();
    };
    drawDot(19.65, 2.48, "#f59e0b");
    drawDot(23.65, 0.20, "#f43f5e");
    drawDot(26.2, 3.46, "#38bdf8");

    // X-axis ticks
    ctx.fillStyle = "#64748b";
    ctx.font = "10px ui-monospace, monospace";
    [0, 8, 16, 20, 24, 27].forEach((t) => {
      ctx.fillText(`${t}h`, xOf(t) - 6, h - 6);
    });
  }

  applyLang(currentLang);
  drawHeroChart();
})();
