// ─── Data ────────────────────────────────────────────────────────────────────

const ARTICLES = [
  // 科技
  {
    id: 1, category: "科技",
    title: "人工智能新突破：大模型推理效率提升10倍",
    summary: "研究人员发布了一项新的模型压缩技术，在保持精度的同时，将大型语言模型的推理速度提升了10倍，大幅降低了部署成本。",
    source: "科技日报", time: "2小时前",
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80"
  },
  {
    id: 2, category: "科技",
    title: "量子计算迎来里程碑：首次实现百量子比特纠错",
    summary: "国际顶尖实验室宣布成功实现超过100量子比特的逻辑纠错，向实用化量子计算机迈出关键一步。",
    source: "新华网", time: "4小时前",
    img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&q=80"
  },
  {
    id: 3, category: "科技",
    title: "折叠屏手机销量同比增长85%，成为智能手机市场新增长点",
    summary: "市场调研机构最新数据显示，折叠屏手机今年销量大幅攀升，多家厂商纷纷加速布局这一赛道。",
    source: "IT之家", time: "5小时前",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80"
  },
  // 财经
  {
    id: 4, category: "财经",
    title: "A股三大指数集体上涨，科技板块领涨逾3%",
    summary: "受国内外利好消息提振，A股今日全线飘红，上证综指站上3400点，科技、新能源板块表现抢眼。",
    source: "证券时报", time: "1小时前",
    img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=80"
  },
  {
    id: 5, category: "财经",
    title: "央行宣布降准0.5个百分点，释放流动性约1.2万亿",
    summary: "中国人民银行宣布全面降低金融机构存款准备金率，此举预计将向市场释放约1.2万亿元长期流动资金。",
    source: "人民日报", time: "3小时前",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80"
  },
  // 社会
  {
    id: 6, category: "社会",
    title: "全国多地出现大范围降雪，交通部门发布橙色预警",
    summary: "受强冷空气影响，华北、东北多省市出现大到暴雪天气，多条高速公路临时封闭，各地正全力应对。",
    source: "中国气象局", time: "30分钟前",
    img: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=400&q=80"
  },
  {
    id: 7, category: "社会",
    title: "国家发改委：2025年新增就业目标1200万人以上",
    summary: "国家发展改革委在新闻发布会上表示，今年将把稳就业摆在更加突出的位置，力争全年城镇新增就业超过1200万人。",
    source: "新华社", time: "2小时前",
    img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80"
  },
  // 体育
  {
    id: 8, category: "体育",
    title: "中国女足2-1逆转日本队，晋级亚洲杯决赛",
    summary: "在激烈的亚洲杯半决赛中，中国女足凭借坚韧的意志力在下半场连入两球，上演逆转大戏，成功杀进决赛。",
    source: "体育新闻", time: "1小时前",
    img: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&q=80"
  },
  {
    id: 9, category: "体育",
    title: "NBA季后赛：湖人队力克勇士晋级第二轮",
    summary: "经过7场系列赛的激烈角逐，洛杉矶湖人队以4-3淘汰金州勇士，成功挺进NBA季后赛第二轮。",
    source: "ESPN中文", time: "6小时前",
    img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&q=80"
  },
  // 娱乐
  {
    id: 10, category: "娱乐",
    title: "国产科幻大片《星际边疆》首周票房突破15亿",
    summary: "由知名导演执导的国产科幻巨制《星际边疆》上映首周豪揽15亿票房，刷新国产科幻片开画纪录。",
    source: "猫眼电影", time: "3小时前",
    img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=80"
  },
  {
    id: 11, category: "娱乐",
    title: "第34届金曲奖颁奖典礼落幕，多位新生代歌手获奖",
    summary: "本届金曲奖颁奖典礼昨晚盛大举行，多位90后、00后新生代歌手在多个重要奖项上斩获佳绩。",
    source: "腾讯娱乐", time: "5小时前",
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80"
  },
  // 健康
  {
    id: 12, category: "健康",
    title: "研究发现：每天步行8000步可显著降低心血管疾病风险",
    summary: "《美国医学会杂志》刊登的最新研究表明，每天步行约8000步的人群，其心血管疾病发生率比久坐人群低51%。",
    source: "健康时报", time: "4小时前",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80"
  },
  {
    id: 13, category: "健康",
    title: "新型mRNA癌症疫苗进入三期临床试验，初步数据喜人",
    summary: "基于mRNA技术开发的个性化癌症治疗性疫苗已启动大规模三期临床试验，早期数据显示肿瘤复发率下降近44%。",
    source: "科学美国人", time: "7小时前",
    img: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=400&q=80"
  },
];

const HOT_LIST = [
  "人工智能大模型推理效率提升10倍",
  "A股科技板块领涨逾3%",
  "中国女足2-1逆转日本晋级决赛",
  "央行宣布降准0.5个百分点",
  "折叠屏手机销量同比增长85%",
  "国产科幻大片首周票房突破15亿",
  "全国多地大范围降雪橙色预警",
  "新型癌症疫苗三期临床试验启动",
  "每天步行8000步降低心血管风险",
  "量子计算实现百量子比特纠错",
];

const SOURCES = ["新华网", "人民日报", "澎湃新闻", "36氪", "虎嗅", "腾讯新闻", "网易新闻", "凤凰网", "IT之家"];

const CATEGORIES = ["全部", "科技", "财经", "社会", "体育", "娱乐", "健康"];

// ─── State ────────────────────────────────────────────────────────────────────

let currentCategory = "全部";
let searchQuery = "";

// ─── Render ───────────────────────────────────────────────────────────────────

function renderCategories() {
  const nav = document.getElementById("categoryNav");
  nav.innerHTML = CATEGORIES.map(cat => `
    <button class="cat-btn ${cat === currentCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>
  `).join("");
  nav.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentCategory = btn.dataset.cat;
      renderAll();
    });
  });
}

function renderFeed() {
  const feed = document.getElementById("feed");
  const q = searchQuery.trim().toLowerCase();

  let articles = ARTICLES.filter(a => {
    const matchCat = currentCategory === "全部" || a.category === currentCategory;
    const matchQ = !q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (articles.length === 0) {
    feed.innerHTML = `<div class="no-results">😕 没有找到相关资讯，换个关键词试试？</div>`;
    return;
  }

  feed.innerHTML = articles.map(a => `
    <a class="card" href="#article-${a.id}" aria-label="${a.title}">
      <img class="card-img" src="${a.img}" alt="${a.title}" loading="lazy"
           onerror="this.style.display='none'">
      <div class="card-body">
        <div class="card-title">${highlight(a.title, q)}</div>
        <div class="card-summary">${highlight(a.summary, q)}</div>
        <div class="card-meta">
          <span class="card-tag">${a.category}</span>
          <span>${a.source}</span>
          <span>${a.time}</span>
        </div>
      </div>
    </a>
  `).join("");
}

function highlight(text, q) {
  if (!q) return text;
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  return text.replace(re, "<mark>$1</mark>");
}

function renderHotList() {
  const el = document.getElementById("hotList");
  el.innerHTML = HOT_LIST.map((item, i) => `
    <li>
      <span class="hot-rank ${i < 3 ? "top3" : ""}">${i + 1}</span>
      <span class="hot-title">${item}</span>
    </li>
  `).join("");
}

function renderSources() {
  const el = document.getElementById("sourceGrid");
  el.innerHTML = SOURCES.map(s => `
    <div class="source-chip">${s}</div>
  `).join("");
}

function renderAll() {
  renderCategories();
  renderFeed();
}

// ─── Init ─────────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
  renderAll();
  renderHotList();
  renderSources();

  const input = document.getElementById("searchInput");
  const btn = document.getElementById("searchBtn");

  function doSearch() {
    searchQuery = input.value;
    renderAll();
  }

  btn.addEventListener("click", doSearch);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") doSearch();
  });

  // Live search with debounce
  let timer;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      searchQuery = input.value;
      renderAll();
    }, 300);
  });
});
