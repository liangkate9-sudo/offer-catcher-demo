const sampleResume = `张同学｜华东某高校 信息管理与信息系统｜2026届本科

求职方向：产品运营 / 用户增长 / 数据分析

教育经历：
主修课程：数据分析、用户研究、管理信息系统、市场营销；GPA 3.6/4.0

实习经历：
某互联网教育公司 产品运营实习生
- 负责新用户首周留存分析，使用 Excel 和 SQL 清洗 8 万条行为数据，定位关键流失节点
- 设计 3 组新手引导 A/B 测试，推动研发上线，次周留存率提升 12%
- 独立完成 20 位用户访谈，整理需求并输出产品优化方案

项目经历：
校园二手交易小程序｜产品负责人
- 通过问卷和访谈识别学生交易痛点，完成原型与需求文档
- 联合 4 人团队完成 MVP，上线首月获得 1200 名用户、促成 360 笔交易

技能：SQL、Excel、Python 基础、Axure、Figma、数据可视化、用户研究、A/B 测试
证书：CET-6；全国大学生市场调查大赛省二等奖`;

const jobs = [
  { id: 1, title: "用户增长产品实习生", company: "小宇宙科技", city: "上海", salary: "200-250/天", type: "可转正", score: 93, color: "#315c49", reason: "你的留存分析、A/B 测试和用户研究经历与岗位核心任务高度重合。", keywords: ["用户增长", "A/B 测试", "SQL", "留存分析", "用户研究"], gaps: ["补充对增长漏斗的完整分析框架", "将 SQL 熟练度写清楚并准备现场题", "准备一段从洞察到上线的项目复盘"], before: "负责新用户首周留存分析，并参与新手引导优化。", after: "基于 SQL 清洗并分析 8 万条新用户行为数据，定位首周关键流失节点；设计并推动 3 组新手引导 A/B 测试上线，使次周留存率提升 12%。" },
  { id: 2, title: "产品经理校招", company: "云帆网络", city: "杭州", salary: "15-22K", type: "校招", score: 89, color: "#ff8a50", reason: "你有从用户调研、原型设计到 MVP 上线的完整项目闭环。", keywords: ["需求分析", "产品设计", "用户调研", "原型", "项目协作"], gaps: ["补充需求优先级判断方法", "强化竞品分析与商业理解", "准备跨团队推进遇阻案例"], before: "负责校园二手交易小程序的产品设计和团队协作。", after: "主导校园二手交易小程序从 0 到 1：完成用户访谈、需求分级与交互原型，协同 4 人团队上线 MVP，首月获取 1200 名用户并促成 360 笔交易。" },
  { id: 3, title: "商业分析实习生", company: "知行咨询", city: "北京", salary: "180-220/天", type: "实习", score: 86, color: "#5f68a8", reason: "数据处理能力与调研经历匹配，但需要补充结构化商业分析案例。", keywords: ["数据分析", "Excel", "SQL", "行业研究", "洞察输出"], gaps: ["增加结构化拆解业务问题的案例", "补充 PowerPoint 报告能力", "准备一份行业研究作品集"], before: "使用 Excel 和 SQL 清洗用户行为数据。", after: "使用 Excel 与 SQL 完成 8 万条用户行为数据的清洗、分群和留存分析，提炼 3 项关键流失原因并形成可落地的产品优化建议。" },
  { id: 4, title: "社区运营实习生", company: "岛屿生活", city: "上海", salary: "160-200/天", type: "实习", score: 82, color: "#cc6d56", reason: "用户洞察和活动落地能力适配，内容运营作品仍需补充。", keywords: ["社区运营", "用户洞察", "活动策划", "内容运营", "数据复盘"], gaps: ["补充内容策划或社媒运营作品", "将校园项目中的拉新动作具体化", "准备一次活动复盘案例"], before: "通过问卷和访谈识别学生交易痛点。", after: "设计并回收 286 份问卷、访谈 18 名目标用户，提炼交易信任与履约效率两类核心痛点，为产品功能优先级和首轮拉新策略提供依据。" },
  { id: 5, title: "数据运营实习生", company: "星河零售", city: "深圳", salary: "180-230/天", type: "实习", score: 79, color: "#3b7b80", reason: "具备数据意识和工具基础，但岗位要求更强的 Python 与可视化能力。", keywords: ["数据运营", "SQL", "Python", "可视化", "业务监控"], gaps: ["提升 Python 数据处理熟练度", "制作一个可视化看板作品", "补充业务指标体系搭建经验"], before: "技能：SQL、Excel、Python 基础、数据可视化。", after: "数据工具：熟练使用 Excel 进行透视分析，使用 SQL 完成多表查询与留存分析；可使用 Python/Pandas 进行基础数据清洗，并制作业务指标可视化看板。" },
  { id: 6, title: "品牌营销管培生", company: "见山消费", city: "不限", salary: "12-18K", type: "校招", score: 74, color: "#a57a3c", reason: "调研和项目经验有迁移价值，品牌策略与内容创意经历偏弱。", keywords: ["品牌营销", "消费者洞察", "市场调研", "项目管理", "内容创意"], gaps: ["增加品牌或营销相关项目", "整理市场调查大赛获奖成果", "补充内容创意作品"], before: "全国大学生市场调查大赛省二等奖。", after: "获全国大学生市场调查大赛省二等奖：负责消费者问卷设计、数据分析与洞察提炼，形成目标人群画像及营销建议，并完成答辩展示。" }
];

const $ = (id) => document.getElementById(id);
const resumeInput = $("resumeInput");

document.querySelectorAll("[data-scroll]").forEach(btn => btn.addEventListener("click", () => document.querySelector(btn.dataset.scroll).scrollIntoView({ behavior: "smooth" })));
$("loadSampleBtn").addEventListener("click", loadSample);
$("loadSampleHero").addEventListener("click", () => { loadSample(); $("diagnosis").scrollIntoView({ behavior: "smooth" }); });
$("analyzeBtn").addEventListener("click", analyze);
$("resetBtn").addEventListener("click", reset);
$("copyBtn").addEventListener("click", copyRewrite);

function loadSample() {
  resumeInput.value = sampleResume;
  showToast("已填入示例简历");
}

function analyze() {
  if (resumeInput.value.trim().length < 30) {
    showToast("请先粘贴简历内容，或使用示例简历");
    resumeInput.focus();
    return;
  }
  const button = $("analyzeBtn");
  button.textContent = "AI 正在理解你的经历…";
  button.classList.add("loading");
  setTimeout(() => {
    button.innerHTML = '生成画像并匹配岗位 <span>→</span>';
    button.classList.remove("loading");
    renderProfile();
    renderJobs();
    $("matches").scrollIntoView({ behavior: "smooth" });
  }, 950);
}

function renderProfile() {
  $("emptyProfile").classList.add("hidden");
  $("profileContent").classList.remove("hidden");
  const direction = $("direction").value;
  $("profileTitle").textContent = direction.includes("数据") ? "业务型数据分析潜力者" : direction.includes("市场") ? "用户洞察型营销新人" : "增长型产品潜力者";
  $("profileSummary").textContent = "你已经具备用数据发现问题、用用户研究验证需求、并推动方案落地的完整闭环。相较普通应届生，你的优势是项目结果可量化、业务意识较强。";
  $("skillTags").innerHTML = ["SQL", "Excel", "用户研究", "A/B 测试", "产品设计", "数据分析"].map(x => `<span>${x}</span>`).join("");
  $("highlightList").innerHTML = ["用 8 万条数据定位流失节点，具备真实业务分析经验", "推动 A/B 测试上线并提升次周留存 12%", "从 0 到 1 上线 MVP，首月获得 1200 名用户"].map(x => `<li>${x}</li>`).join("");
  $("weaknessText").textContent = "简历缺少对方法论、个人贡献边界和复杂协作过程的描述；Python 能力与商业分析案例仍偏弱。";
}

function renderJobs() {
  $("matchPlaceholder").classList.add("hidden");
  $("jobGrid").classList.remove("hidden");
  $("jobGrid").innerHTML = jobs.map(job => `
    <article class="job-card">
      <div class="job-top"><div class="company-logo" style="background:${job.color}">${job.company.slice(0,1)}</div><div class="match-score"><strong>${job.score}%</strong><span>综合匹配度</span></div></div>
      <h3>${job.title}</h3><span class="company">${job.company}</span>
      <div class="job-meta"><span>${job.city}</span><span>${job.salary}</span><span>${job.type}</span></div>
      <div class="reason">${job.reason}</div>
      <button data-job="${job.id}">查看匹配解释与优化</button>
    </article>`).join("");
  document.querySelectorAll("[data-job]").forEach(btn => btn.addEventListener("click", () => selectJob(Number(btn.dataset.job))));
}

function selectJob(id) {
  const job = jobs.find(x => x.id === id);
  $("optimizeEmpty").classList.add("hidden");
  $("optimizeContent").classList.remove("hidden");
  $("targetJob").textContent = `${job.company} · ${job.title}`;
  $("hitRate").textContent = `${Math.max(58, job.score - 17)}% → ${Math.min(96, job.score + 3)}%`;
  $("keywordList").innerHTML = job.keywords.map((x, i) => `<span class="${i < 3 ? "hot" : ""}">${x}</span>`).join("");
  $("gapList").innerHTML = job.gaps.map(x => `<li>${x}</li>`).join("");
  $("beforeText").textContent = job.before;
  $("afterText").textContent = job.after;
  $("optimize").scrollIntoView({ behavior: "smooth" });
}

async function copyRewrite() {
  try { await navigator.clipboard.writeText($("afterText").textContent); showToast("改写建议已复制"); }
  catch { showToast("复制失败，请手动复制"); }
}

function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function reset() {
  resumeInput.value = "";
  $("emptyProfile").classList.remove("hidden");
  $("profileContent").classList.add("hidden");
  $("matchPlaceholder").classList.remove("hidden");
  $("jobGrid").classList.add("hidden");
  $("optimizeEmpty").classList.remove("hidden");
  $("optimizeContent").classList.add("hidden");
  $("home").scrollIntoView({ behavior: "smooth" });
  showToast("已重置体验");
}
