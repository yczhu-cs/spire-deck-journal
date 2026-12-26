import wiki from "./wiki-checks.json"
import {ArtImporter,LicensedImage,approved,approvedEntry,editions,type Edition} from "./artwork"
import {deleteArt,loadArt,loadRemoteMap,saveRemoteMap,writeArt,type ArtReference,type RemoteArtMap} from "./images";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Mountain,
  Search,
  ChevronDown,
  ChevronRight,
  Layers,
  Plus,
  Swords,
  Shield,
  Flame,
  BookOpen,
  SlidersHorizontal,
  Target,
  Trash2,
  Skull,
  Orbit,
  Crown,
  Ghost,
  Eye,
  Feather,
  Check,
  Zap,
  HeartPulse,
  Wind,
  Dumbbell,
  ShieldPlus,
  ArrowRightLeft,
  X,
  Save,
} from "lucide-react";
import { heroes, guides, roles } from "./guide";
import { calculate, fresh, library, starter } from "./engine";
import type { PlayerDeck, Card, DeckSlot } from "./model";
import "./style.css";
const icons = [
  Swords,
  Feather,
  Orbit,
  Eye,
  Swords,
  Feather,
  Orbit,
  Crown,
  Ghost,
];
const art: Record<string, typeof Flame> = {
  Inflame: Flame,
  LimitBreak: Dumbbell,
  HeavyBlade: Swords,
  ShrugItOff: ShieldPlus,
  PommelStrike: Wind,
  Offering: HeartPulse,
  BattleTrance: Eye,
  Anger: Skull,
};
const labels: Record<string, string> = {
  Attack: "攻击",
  Power: "能力",
  Skill: "技能",
  Common: "普通",
  Rare: "稀有",
  Uncommon: "罕见",
  Basic: "初始",
  Curse: "诅咒",
  Status: "状态",
};
const tabs = ["推荐卡组", "流派教学", "抓牌决策"];
// Known Star-cost Regent cards (energy cost 0 in snapshot, spent in Stars)
const REGENT_STAR_COSTS: Record<string, string> = {
  FallingStar: "2☆",
  AstralPulse: "3☆",
  ParticleWall: "2☆",
  Comet: "5☆",
  MeteorShower: "2☆",
  Stardust: "X☆",
  GammaBlast: "☆",
};
const cost = (c: Card, u = 0, hero = 0) => {
  if (hero === 7 && c.cost === 0 && Object.hasOwn(REGENT_STAR_COSTS, c.id)) {
    return REGENT_STAR_COSTS[c.id];
  }
  return c.cost === -2 ? "X" : c.cost < 0 ? "—" : Math.max(0, c.cost + u * c.delta);
};
const actUpgradeTip = [
  "第一幕营火优先升级高收益攻击与关键减费牌以稳过精英；血线安全时尽量少休息。",
  "第二幕营火优先升级核心引擎、群体防御与过牌质变位，确保高伤多怪战不崩盘。",
  "第三幕营火优先补齐循环必升位（移除消耗/减费）与保留、检索牌，提高首领战稳定性。",
];
const key = "spire-book-v1";
const initial = {
  current: "存档 1",
  runs: { "存档 1": fresh() } as Record<string, PlayerDeck>,
};
function App() {
  const [db, set] = useState<typeof initial>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) || "null") || initial;
    } catch {
      return initial;
    }
  });
  const [saved, setSaved] = useState(true);
  const [tab, T] = useState(0),
    [modal, M] = useState(""),
    [query, Q] = useState(""),
    [filters, F] = useState<string[]>([]),
    [role, R] = useState("全部"),
    [show, S] = useState(false);
  const { current, runs } = db;
  const run = runs[current],
    { hero: h, target, act, cards, rewards } = run;
  const v = h < 4 ? 1 : 2;
  const lib = React.useMemo(() => library(h), [h]);
  const { guide, status, progress, count, rate, best, upgrades, routeUpgrades, analyzeUpgrade } = calculate(run);
  const { slots } = guide;
  useEffect(()=>{
 let active=true
 const urls:Record<string,string>={}
 loadArt(editions[v-1]+"/"+heroes[h]+"/").then(rows=>{
  if(!active)return
  for(const [key,file] of rows)urls[key]=URL.createObjectURL(file)
  artUrls.current=urls;setImages({...urls})
 }).catch(()=>setImages({}))
 return ()=>{active=false;Object.values(urls).forEach(url=>URL.revokeObjectURL(url))}
 },[h])
 const percent = progress(slots);
  const core=slots.filter(s=>s.min>0)
  const corePercent=progress(core,true)
  const amount=(s:DeckSlot)=>s.upgraded?(cards[s.id]?.[1]||0):count(s.id)
  const named=(s:DeckSlot)=>lib[s.id].cn+(s.upgraded?"+":"")+" ×"+s.count
  const [view,setView]=useState("理想成型")
  const [images,setImages]=useState<Record<string,string>>({})
  const [remoteArt,setRemoteArt]=useState<RemoteArtMap>(()=>loadRemoteMap())
  const [extUrl,setExtUrl]=useState("")
  const [extPerm,setExtPerm]=useState("")
  const artUrls=React.useRef<Record<string,string>>({})
  function keepImage(k:string,url:string){
    if(artUrls.current[k])URL.revokeObjectURL(artUrls.current[k])
    artUrls.current[k]=url
    setImages({...artUrls.current})
  }
  function dropImage(k:string){
    if(artUrls.current[k]){
      URL.revokeObjectURL(artUrls.current[k])
      delete artUrls.current[k]
      setImages({...artUrls.current})
    }
  }
  function clearHeroImages(){
    Object.values(artUrls.current).forEach(url=>URL.revokeObjectURL(url))
    artUrls.current={}
    setImages({})
  }
  function mergeRemoteArt(edition:Edition,entries:[string,ArtReference][]){
    setRemoteArt(prev=>{
      const next:RemoteArtMap={...prev,[edition]:{...(prev[edition]||{}),...Object.fromEntries(entries)}}
      saveRemoteMap(next)
      return next
    })
  }
  function clearRemoteArt(edition:Edition,heroName:string,ids:string[]){
    setRemoteArt(prev=>{
      const table={...(prev[edition]||{})}
      for(const id of ids){
        delete table[id]
        delete table[heroName+"/"+id]
      }
      const next:RemoteArtMap={...prev,[edition]:table}
      saveRemoteMap(next)
      return next
    })
  }
  const artKey=(c:Card)=>[editions[v-1],heroes[h],c.id].join("/")
  function clearView(){setView("理想成型");R("全部");Q("");F([])}
  const low=(s:DeckSlot)=>s.count?Math.max(1,s.min):0
  const fit=slots.filter(s=>s.count>0)
  const ratio=roles.map(role=>({role,qty:fit.filter(s=>s.role===role).reduce((a,s)=>a+s.count,0)})).filter(x=>x.qty)
  const checks=core.filter(s=>amount(s)<s.min)
  
  const owned = Object.keys(cards).filter(count);
  const total = owned.reduce((n, id) => n + count(id), 0);
  let energy = 0,
    num = 0;
  owned.forEach((id) =>
    cards[id].forEach((n, u) => {
      if (lib[id] && lib[id].cost >= 0 && !(h===7&&Object.hasOwn(REGENT_STAR_COSTS,id))) {
        energy += n * Number(cost(lib[id], u, h));
        num += n;
      }
    }),
  );
  const missing = slots.filter((s) => s.weight && status(s).state !== "ok");
  const remove = owned.filter(
    (id) =>
      lib[id].type === "Curse" ||
      (/^(Strike|Defend)(Ironclad|Silent|Defect|Regent|Necrobinder)?$/.test(
        id,
      ) &&
        !slotFor(id)),
  );
  const deleteScore = (id: string) =>
    lib[id].type === "Curse" ? 3 : id.startsWith("Strike") ? 2 : 1;
  remove.sort((a, b) => deleteScore(b) - deleteScore(a));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(db));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [db]);
  function patch(diff: Partial<PlayerDeck>) {
    if(diff.target!==undefined&&diff.target!==target)clearView()
    set({ ...db, runs: { ...runs, [current]: { ...run, ...diff } } });
  }
  function clear() {clearView();
    F([]);
    R("全部");
    Q("");
    M("");
    T(0);
  }
  function switchHero(hero: number) {
    if (hero === h) return;
    const name =
      current.split(" · ")[0] +
      " · " +
      heroes[hero] +
      (hero < 4 ? " I" : " II");
    const existing = Object.keys(runs).find(
      (k) =>
        k.split(" · ")[0] === current.split(" · ")[0] && runs[k].hero === hero,
    );
    set({
      current: existing || name,
      runs: existing ? runs : { ...runs, [name]: fresh(hero) },
    });
    clear();
  }
  function add(id: string, u = 0, n = 1) {
    const pair = [...(cards[id] || [0, 0])];
    pair[u] = Math.max(0, pair[u] + n);
    patch({ cards: { ...cards, [id]: pair } });
  }
  function upgradeOne(id: string) {
    const pair = [...(cards[id] || [0, 0])];
    if (pair[0] <= 0) return;
    pair[0] -= 1;
    pair[1] += 1;
    patch({ cards: { ...cards, [id]: pair } });
  }
  function open(m: string) {
    Q("");
    M(m);
    if (Object.hasOwn(lib, m)) {
      const ref = approvedEntry(editions[v - 1], m, heroes[h], remoteArt);
      setExtUrl(ref?.url || "");
      setExtPerm(ref?.permission || "");
    }
  }
  function slotFor(id: string) {
    return slots.find((s) => s.id === id);
  }
  const detail = Object.hasOwn(lib, modal) ? lib[modal] : undefined,
    slot = slotFor(modal);
  const matches = (id: string) =>
    [lib[id].cn, lib[id].en, id]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase());
  const filtered = slots.filter((s) => {
    const c = lib[s.id];
    if(view==="理想成型"&&!s.count || view==="最低成型"&&!s.min || view==="可选替代"&&s.tier!=="替代"|| view==="前期过渡"&&s.tier!=="过渡")return false
    return (
      (role === "全部" || s.role === role) &&
      matches(s.id) &&
      [
        labels[c.type],
        labels[c.rarity],
        h===7&&Object.hasOwn(REGENT_STAR_COSTS,c.id)?"星费":cost(c,0,h)+"费",
        ratePriority(s),
        count(s.id) ? "已拥有" : "未拥有",
      ].every((x, i) => !filters[i] || filters[i] === x)
    );
  });
  function upgradeRank(s: DeckSlot) {
    return analyzeUpgrade(s.id).rank;
  }
  function ratePriority(s: DeckSlot) {
    return s.weight >= 20 ? "S" : s.weight >= 12 ? "A" : s.weight ? "B" : "C";
  }
  function row(id: string) {
    const c = lib[id];
    return (
      <div className="row" key={id}>
        <button onClick={() => open(id)}>{c.cn}</button>
        {[0, 1].map((u) => (
          <span key={u}>
            {u ? "升级" : "普通"}{" "}
            <button onClick={() => add(id, u, -1)}>−</button>
            {cards[id]?.[u] || 0}
            <button onClick={() => add(id, u)}>＋</button>
          </span>
        ))}
        <button
          aria-label="移除"
          onClick={() => patch({ cards: { ...cards, [id]: [0, 0] } })}
        >
          <Trash2 />
        </button>
      </div>
    );
  }
  function search(reward = false) {
    return (
      <>
        <label>
          <Search />
          <input
            placeholder="搜索中文名或英文名"
            value={query}
            onChange={(e) => Q(e.target.value)}
          />
        </label>
        <div className="results">
          {Object.keys(lib)
            .filter(matches)
            .map((id) =>
              reward ? (
                <button
                  key={id}
                  disabled={rewards.includes(id) || rewards.length >= 3}
                  onClick={() => {
                    patch({ rewards: [...rewards, id] });
                    Q("");
                  }}
                >
                  {lib[id].cn} · {lib[id].en} ＋
                </button>
              ) : (
                row(id)
              ),
            )}
        </div>
      </>
    );
  }
  function picture(c: Card) {
    const url=images[artKey(c)]||approved(editions[v-1],c.id,heroes[h],remoteArt)
    
    const Icon =
      (v===1&&art[c.id]) ||
      { Power: Flame, Attack: Swords, Skill: Shield, Curse: Skull }[c.type] ||
      Layers;
    const fallback=(
      <div className={"picture " + c.type + " " + c.rarity + " " + c.id}>
        <Icon />
        <em>{cost(c,0,h)}</em>
      </div>
    );
    return url?<LicensedImage card={c} url={url} fallback={fallback}/>:fallback
  }
  const ranked = rewards.map(rate).sort((a, b) => b.score - a.score);
  const suggestion =
    best.i !== target && best.value > percent + 10
      ? best.i
      : (target + 1) % guides[h].length;

  return (
    <>
      <header>
        <strong>
          <Mountain />
          尖塔手札
        </strong>
        <small>杀戮尖塔 · 构筑助手</small>
        <div className="grow" />
        <span className="saved">
          <Check /> {saved ? "已自动保存" : "保存失败，请导出"}
        </span>
        <button onClick={() => open("存档")}>
          <Save />
          {current.split(" · ")[0]} <ChevronDown />
        </button>
        <button title="导入当前版本卡图" className="artButton" onClick={()=>open("卡图")}>卡图</button>
        <button onClick={() => open("来源")}>
          <BookOpen /> 数据来源
        </button>
      </header>
      <main>
        <nav>
          <h5>游戏版本</h5>
          <div className="switch">
            {[1, 2].map((n) => (
              <button
                key={n}
                className={v === n ? "active" : ""}
                onClick={() => switchHero(n === 1 ? 0 : 4)}
              >
                尖塔 {n === 1 ? "I" : "II"}
              </button>
            ))}
          </div>
          <h5>选择职业</h5>
          <div className="heroes">
            {heroes.map((name, i) => {
              const Icon = icons[i];
              return (
                i < 4 === h < 4 && (
                  <button
                    key={i}
                    className={h === i ? "selected" : ""}
                    onClick={() => switchHero(i)}
                  >
                    <Icon
                      color={
                        [
                          "#ff7664",
                          "#66d9a6",
                          "#76baf7",
                          "#cd97ff",
                          "#ff7664",
                          "#66d9a6",
                          "#76baf7",
                          "#ffce69",
                          "#cd97ff",
                        ][i]
                      }
                    />
                    {name}
                    {h === i && <ChevronRight />}
                  </button>
                )
              );
            })}
          </div>
          <h5>
            构筑流派 <small>{guides[h].length}</small>
          </h5>
          <div className="paths">
            {guides[h].map((g, i) => (
              <button
                key={i}
                className={target === i ? "selected" : ""}
                onClick={() => {
                  patch({ target: i });
                  clear();
                }}
              >
                {g.name}
                <b className={g.rank[0]}>{g.rank[0]}</b>
              </button>
            ))}
          </div>
          <small>资料快照 · {v === 1 ? "一代全量 352 张" : "二代 EA 0.107.1 · 580 张"}</small>
        </nav>
        <article>
          <section className="banner">
            <span>
              <Swords /> {heroes[h]}　 /　 尖塔 {v === 1 ? "I" : "II"}
            </span>
            <h1>{guide.name}</h1>
            <div className="metrics">
              {["强度", "难度", "稳定", "上限"].map((x, i) => (
                <span key={x}>
                  {x}{" "}
                  <b>
                    {i === 1
                      ? { S: "高", A: "中", B: "低" }[guide.rank[i]]
                      : guide.rank[i]}
                  </b>
                </span>
              ))}
              <span>
                进阶{" "}
                <b>{guide.rank[2] === "B" ? "低进阶试验" : "适用待实测"}</b>
              </span>
            </div>
          </section>
          <div className="tabs">
            {tabs.map((x, i) => (
              <button
                key={x}
                className={tab === i ? "on" : ""}
                onClick={() => {
                  T(i);
                  Q("");
                }}
              >
                {i === 0 ? <Layers /> : i === 1 ? <BookOpen /> : <Target />}
                {x}
              </button>
            ))}
          </div>
          {tab!==2&&<section className="routeSummary">
           <div><b>理想示例 {guide.size} 张</b>　建议 {guide.range.join("–")} 张　·　核心引擎 {corePercent}%　·　完整构筑 {percent}%</div>
           <small>示例按目标数量计算，含保留的基础牌。若已有替代，先检查实战收益再决定换牌。</small>
           <div className="mix">{ratio.map(({role,qty})=><span key={role}>{role} <b>{qty}</b></span>)}</div>
           <details open={view==="最低成型" || tab===1}><summary>最低成型 · {core.reduce((n,s)=>n+s.min,0)} 张关键牌　{checks.length?"缺 "+checks.map(s=>lib[s.id].cn+(s.upgraded?"+":"")+" ×"+(s.min-amount(s))).join("、"):"关键牌齐备，核对实战条件"}</summary>
           <p>{core.map(named).join("　/　")}</p><p>{guide.condition}</p>
           <small>核心只按原牌张数与必要升级计分，不能检查费用、牌序、遗物或敌人意图。完整构筑按理想示例加权，过渡和候选不占分。例表含保留的基础牌，可按已有遗物增减。</small></details>
           <p>第{["一","二","三"][act-1]}幕 · {guide.stages[act-1]}</p>
          </section>}
          {!tab ? (
            <>
              <div className="routeViews">{["理想成型","最低成型","候选全池","可选替代","前期过渡"].map(x=><button key={x} className={view===x?"current":""} onClick={()=>{clearView();setView(x)}}>{x}</button>)}</div>
              <div className="tools">
                <label>
                  <Search />
                  <input
                    value={query}
                    placeholder="搜索推荐卡牌..."
                    onChange={(e) => Q(e.target.value)}
                  />
                </label>
                <button onClick={() => S(!show)}>
                  <SlidersHorizontal /> 筛选
                  {filters.filter(Boolean).length || ""}
                </button>
              </div>
              {show && (
                <div className="filters">
                  {[
                    "类型 攻击 技能 能力",
                    "稀有度 普通 罕见 稀有 初始",
                    "费用 0费 1费 2费 3费 X费",
                    "优先级 S A B C",
                    "持有 已拥有 未拥有",
                  ].map((group, i) => (
                    <select
                      key={i}
                      value={filters[i] || ""}
                      onChange={(e) => {
                        let next = [...filters];
                        next[i] = e.target.value;
                        F(next);
                      }}
                    >
                      {group.split(" ").map((x, j) => (
                        <option key={j} value={j ? x : ""}>
                          {x}
                        </option>
                      ))}
                    </select>
                  ))}
                  <button onClick={() => F([])}>清空</button>
                </div>
              )}
              <div className="chips">
                {["全部", ...roles].map((x) => (
                  <button
                    className={role === x ? "active" : ""}
                    key={x}
                    onClick={() => R(x)}
                  >
                    {x}
                  </button>
                ))}
              </div>
              {!filtered.length && <p>没有匹配的位置</p>}
              {view==="可选替代"&&<p>先看实际缺口。下方替代关系标明收益差距，其余候选用于换路线或调整攻防比例。</p>}
              <div className="grid">
                {filtered.map((s) => {
                  const c = lib[s.id],
                    state = status(s).state;
                  return (
                    <section className={"tile " + state} key={s.id}>
                      <button
                        title={c.base}
                        className="face"
                        onClick={() => open(s.id)}
                      >
                        {picture(c)}
                        <div>
                          <small>{s.tier} · {s.role}</small>
                          <h3>{c.cn}{s.upgraded?"+":""}</h3>
                          <small>
                            {labels[c.type]} · {labels[c.rarity]}
                          </small>
                        </div>
                      </button>
                      <footer>
                        <b className={ratePriority(s)}>{ratePriority(s)}</b>
                        <span className="qty">
                          {s.count?"示例 ×"+s.count:"选配"} · {low(s)===s.max?s.max:low(s)+"–"+s.max}张</span>
                        <div className="grow" />
                        {count(s.id) > 0 && (
                          <button
                            onClick={() =>
                              add(s.id, cards[s.id][0] ? 0 : 1, -1)
                            }
                          >
                            −
                          </button>
                        )}
                        <button
                          className="add"
                          aria-label={"添加" + c.cn}
                          onClick={() => add(s.id,s.upgraded?1:0)}
                        >
                          {count(s.id) || ""} ＋
                        </button>
                      </footer>
                    </section>
                  );
                })}
              </div>
              <h3>
                <ArrowRightLeft /> 下位替代
              </h3>
              {slots
                .filter((s) => s.alternatives.length)
                .map((s) =>
                  s.alternatives.map((a) => (
                    <div key={a.id + s.id} className="line">
                      <button onClick={() => open(s.id)}>{lib[s.id].cn}</button>{" "}
                      →{" "}
                      <button onClick={() => open(a.id)}>{lib[a.id].cn}</button>
                      <small>{a.gap}</small>
                      <button onClick={() => add(a.id)}>＋</button>
                    </div>
                  )),
                )}
              <p>
                功能图标 · 点顶部「卡图」批量导入授权图　
                {v === 1 ? "一代译名及效果待复核" : "二代社区快照"}
              </p>
            </>
          ) : tab === 1 ? (
            <section className="box">
              <h2>{guide.name} · 实战笔记</h2>
              <p>{guide.plan}</p>
              {guide.stages.map((goal,index)=><p key={index}><b>第{["一","二","三"][index]}幕　</b>{goal}</p>)}
              <h3>理想成型 · {guide.size} 张</h3>
              {roles.map(r=>{const group=fit.filter(s=>s.role===r);return group.length?<p key={r}><b>{r}　</b>{group.map(named).join("、")}</p>:null})}
              <p>配比按每张牌的主要职责计数。压缩时先去掉过渡牌，缺防就用防御换掉重复输出。有回能遗物可以少拿一张供能，保留抽牌密度。替代、过渡和可选牌无需全部抓取。</p>
              <h3>升级策略 · 营火决策</h3>
              <p className="upgradeTip">
                <b>第{["一", "二", "三"][act - 1]}幕营火节奏　</b>
                {actUpgradeTip[act - 1]}
              </p>
              {upgrades.length > 0 ? (
                <div className="upgradeBlock">
                  <small>当前卡组营火推荐（基于已持有未升级牌实时排序）</small>
                  {upgrades.slice(0, 5).map((u) => (
                    <div className="line upgradeRow" key={u.id}>
                      <b className={u.rank}>{u.rank}</b>
                      <button onClick={() => open(u.id)}>{lib[u.id].cn}</button>
                      <span className="utag">{u.tag}</span>
                      <small>{u.reason}</small>
                      <button
                        className="upgradeBtn"
                        onClick={() => upgradeOne(u.id)}
                      >
                        营火升+
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p>
                  <small>
                    {total
                      ? "当前持有牌均已升级（或无需营火升级）。"
                      : "录入当前卡组后，此处会按你的实际持牌实时推荐营火最该升级的牌。"}
                  </small>
                </p>
              )}
              <div className="upgradeBlock">
                <small>本流派标准升级梯度（点击卡名查看升级前后效果对比）</small>
                {(["S", "A", "B"] as const).map((tierRank) => {
                  const list = routeUpgrades.filter((u) => u.rank === tierRank);
                  if (!list.length) return null;
                  const title =
                    tierRank === "S"
                      ? "S 必升质变"
                      : tierRank === "A"
                        ? "A 核心提效"
                        : "B 常规补强";
                  return (
                    <div className="upgradeTier" key={tierRank}>
                      <b className={tierRank}>{title}</b>
                      <div>
                        {list.slice(0, 6).map((u) => (
                          <button
                            key={u.id}
                            title={u.reason + "\n升级后：" + lib[u.id].plus}
                            onClick={() => open(u.id)}
                          >
                            {lib[u.id].cn}
                            <small>{u.tag}</small>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              <p>推荐遗物　{guide.relic.name}</p>
              <p>
                成型检查　{guide.condition}</p>
              <p>稳定通关先补输出、防御和过牌。冲击上限再集齐两项引擎，避免过早删掉过渡输出。
              </p>
              <p>
                删牌顺序　
                {remove.map((x) => lib[x].cn).join(" → ") ||
                  "先移除诅咒，再精简基础牌"}
              </p>
              <button onClick={() => patch({ target: suggestion })}>
                引擎迟迟不来时转看 {guides[h][suggestion].name} →
              </button>
            </section>
          ) : (
            <section className="box">
              <h2>战斗奖励</h2>
              {ranked.map((r) => (
                <div className="line" key={r.id}>
                  <b>
                    {r.score >= 75
                      ? "S"
                      : r.score >= 60
                        ? "A"
                        : r.score >= 40
                          ? "B"
                          : "C"}
                  </b>
                  {lib[r.id].cn}
                  <small>
                    {r.score} · {r.reason}
                  </small>
                  <button
                    onClick={() => {
                      patch({
                        cards: {
                          ...cards,
                          [r.id]: [
                            (cards[r.id]?.[0] || 0) + 1,
                            cards[r.id]?.[1] || 0,
                          ],
                        },
                        rewards: [],
                      });
                    }}
                  >
                    抓取
                  </button>
                  <button
                    onClick={() =>
                      patch({ rewards: rewards.filter((x) => x !== r.id) })
                    }
                  >
                    ×
                  </button>
                </div>
              ))}
              {ranked.length > 0 && (
                <p>
                  {ranked[0].score < 40
                    ? "建议跳过，减少抽牌负担"
                    : "首选 " + lib[ranked[0].id].cn}
                  　
                  <button onClick={() => patch({ rewards: [] })}>
                    跳过奖励
                  </button>
                </p>
              )}
              {rewards.length < 3 && search(true)}
            </section>
          )}
        </article>
        <aside>
          <div className="head">
            <h2>
              <Layers /> 我的卡组
            </h2>
            <select
              value={act}
              onChange={(e) => patch({ act: +e.target.value })}
            >
              {["第一幕", "第二幕", "第三幕"].map((x, i) => (
                <option value={i + 1} key={x}>
                  {x}
                </option>
              ))}
            </select>
          </div>
          <div className="meter">
            <div
              style={{
                background:
                  "conic-gradient(#63ddbb " + percent + "%,#343944 0)",
              }}
            >
              <strong>{percent}%</strong>
            </div>
            <div>
              完整构筑
              <p>核心引擎 <b className="coreValue">{corePercent}%</b> · 共 {total} 张</p>
            </div>
          </div>
          <div className="stats">
            {["Attack", "Skill", "Power"].map((t) => (
              <span key={t}>
                {labels[t]}{" "}
                <b>
                  {owned
                    .filter((id) => lib[id].type === t)
                    .reduce((a, id) => a + count(id), 0)}
                </b>
              </span>
            ))}
            <span>
              均费 <b>{num ? (energy / num).toFixed(1) : "—"}</b>
            </span>
          </div>
          <button className="primary" onClick={() => open("卡库")}>
            <Plus /> 添加卡牌
          </button>
          {!total && (
            <button
              className="wide"
              onClick={() => patch({ cards: starter(h) })}
            >
              快速录入初始牌组{v === 2 ? "（待核）" : ""}
            </button>
          )}
          {total > 0 && (
            <button className="wide" onClick={() => open("卡库")}>
              管理已拥有卡牌 · {total}
            </button>
          )}
          <h3>
            <Target /> 组件进度
          </h3>
          <div className="coreLine"><span>关键牌持有率</span><b>{corePercent}%</b><i><u style={{width:corePercent+"%"}}/></i></div>
          {roles.map((role) => {
            const group = slots.filter((s) => s.role === role);
            if(!group.length)return null;
            const val = group.some(s=>s.weight) ? progress(group) : 0;
            return (
              <button
                key={role}
                className="bar"
                onClick={() => {
                  T(0);setView("候选全池");
                  R(role);
                  Q("");
                  F([]);
                }}
              >
                {role}
                <i>
                  <u style={{ width: val + "%" }} />
                </i>
                {!group.some(s=>s.weight) ? "可选" : val + "%"}
              </button>
            );
          })}
          <h3>
            <Zap /> 下一步建议
          </h3>
          {best.i !== target && best.value > percent + 10 && (
            <button onClick={() => patch({ target: best.i })}>
              考虑转型 · {guides[h][best.i].name} {best.value}%
            </button>
          )}
          {missing.slice(0, 3).map((s) => (
            <button
              className={"need " + status(s).state}
              key={s.id}
              onClick={() => open(s.id)}
            >
              {lib[s.id].cn}
              <small>
                {status(s).alt
                  ? "已有 " + lib[status(s).alt!.id].cn
                  : "缺少 · " + s.role}
              </small>
              <ChevronRight />
            </button>
          ))}
          {!missing.length && <p>目标组件已齐，优先精简卡组</p>}
          {upgrades.length > 0 && upgrades[0].score >= 56 && (
            <div className="campfireHint">
              <button onClick={() => open(upgrades[0].id)}>
                <Flame /> 营火优先升级 · {lib[upgrades[0].id].cn}
                <small>{upgrades[0].tag}</small>
              </button>
              <button
                className="upgradeBtn"
                onClick={() => upgradeOne(upgrades[0].id)}
              >
                升+
              </button>
            </div>
          )}
          {remove.length > 0 && <p>优先考虑删除 · {lib[remove[0]].cn}</p>}
          <button className="wide" onClick={() => T(2)}>
            评估抓牌奖励 →
          </button>
        </aside>
      </main>
      {modal && (
        <div className="shade" onClick={() => M("")}>
          <section className="dialog" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => M("")}>
              <X />
            </button>
            {detail && (
              <>
                {picture(detail)}
                <h2>
                  {detail.cn} · {detail.en}
                </h2>
                <p>
                  {labels[detail.type] || detail.type} /{" "}
                  {labels[detail.rarity] || detail.rarity} · {cost(detail,0,h)}{typeof cost(detail,0,h)==="number"||cost(detail,0,h)==="X"?" 费":""}
                </p>
                <details><summary>配置本卡图像（本地导入 / 允许外链）</summary>
                <p>优先显示本地图片；未导入本地图时使用已授权 HTTPS 外链，失效时自动回退占位图。</p>
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={async e=>{
                  const file=e.currentTarget.files?.[0]
                  if(!file)return
                  try{
                    if(file.type&&!["image/png","image/jpeg","image/webp"].includes(file.type))throw Error()
                    const bitmap=await createImageBitmap(file);bitmap.close()
                    await writeArt(artKey(detail),file)
                    const url=URL.createObjectURL(file)
                    keepImage(artKey(detail),url)
                  }catch{alert("读取卡图失败，请检查图片和浏览器存储空间")}
                }}/>
                {images[artKey(detail)]&&(
                  <button onClick={async()=>{await deleteArt(artKey(detail));dropImage(artKey(detail))}}>移除本卡本地卡图</button>
                )}
                <div className="extForm">
                  <input placeholder="允许外链的 HTTPS 图片地址" value={extUrl} onChange={e=>setExtUrl(e.target.value)}/>
                  <input placeholder="使用许可说明（如 CC-BY-4.0 / 自绘原创）" value={extPerm} onChange={e=>setExtPerm(e.target.value)}/>
                  <button onClick={()=>{
                    if(!/^https:\/\/[^\s"'<>]+$/.test(extUrl.trim())||!extPerm.trim()){
                      alert("请填写有效的 https:// 链接和非空许可说明")
                      return
                    }
                    const mapKey=v===1&&(detail.id==="Strike"||detail.id==="Defend")?heroes[h]+"/"+detail.id:detail.id
                    mergeRemoteArt(editions[v-1],[[mapKey,{url:extUrl.trim(),permission:extPerm.trim()}]])
                  }}>保存外链映射</button>
                </div>
                </details>
                <code>{detail.id}</code>
                {v===2&&<small>二代 0.107.1 · 社区快照{h===7&&Object.hasOwn(REGENT_STAR_COSTS,detail.id)?" · 含星辰费用":""}</small>}
                {v===1&&<p>{Object.hasOwn(wiki,detail.id)?<a href={wiki[detail.id as keyof typeof wiki].url} target="_blank" rel="noreferrer">一代社区资料 · 核对条目 ↗</a>:"一代 v2.3.4 完整卡池数据"}</p>}
                <p style={{whiteSpace:"pre-line"}}>{detail.base}</p>
                <p>
                  升级后 · {cost(detail,1,h)}{typeof cost(detail,1,h)==="number"||cost(detail,1,h)==="X"?" 费":""}　{detail.plus}
                </p>
                {detail.type!=="Curse"&&detail.type!=="Status"&&(()=>{
                  const up=analyzeUpgrade(detail.id)
                  return (
                    <div className="detailUpgrade">
                      <b className={up.rank}>升级 {up.rank}</b>
                      <span className="utag">{up.tag}</span>
                      <small>{up.reason}</small>
                      {(cards[detail.id]?.[0]||0)>0&&(
                        <button className="upgradeBtn" onClick={()=>upgradeOne(detail.id)}>
                          营火一键升+
                        </button>
                      )}
                    </div>
                  )
                })()}
                {slot && (
                  <>
                    <p>{slot.min?"核心 · 条件所需 "+slot.min+" 张":slot.count?"理想方案的支持组件":"按缺口换入，不增加理想总数"}</p>
                    <p>
                      {slot.tier} · {slot.role} · 建议 {low(slot)===slot.max?slot.max:low(slot)+"–"+slot.max} 张 · {slot.count?"示例 ×"+slot.count:"按需选入"}{slot.upgraded?"，最低方案需要升级":""} · 抓取 {ratePriority(slot)} ·
                      升级 {upgradeRank(slot)}{" "}
                      {slot.weight >= 20 && !slot.alternatives.length
                        ? "· 关键牌，暂无等效替换"
                        : ""}
                    </p>
                    {slot.tier==="替代"&&<p>仅在同类职责缺口仍存在时考虑。替换示例中作用接近的牌，别把候选全部叠加。</p>}
                    <p>
                      {slot.role} ·{" "}
                      {
                        [
                          "提供构筑持续运转的条件",
                          "将引擎收益转化为伤害",
                          "撑过启动前的攻击回合",
                          "更早抽到关键组件",
                          "为连续出牌准备资源",
                          "调整节奏，支持引擎",
                          "早期过渡，后期可精简",
                        ][roles.indexOf(slot.role)]
                      }
                    </p>
                    {guide.plan}
                    {slot.tier==="替代"&&!slot.alternatives.length&&!slots.some(s=>s.alternatives.some(a=>a.id===slot.id))&&<p>可选组件 · {slot.role}有缺口时再拿，优先替换同职能的过渡位；不能替代关键牌。</p>}
                    {slot.alternatives.map((a) => (
                      <div key={a.id}>
                        <button onClick={() => open(a.id)}>
                          {lib[a.id].cn} · {a.gap}
                        </button>
                        <button onClick={() => add(a.id)}>＋</button>
                      </div>
                    ))}
                  </>
                )}
                {slots
                  .filter((s) => s.alternatives.some((a) => a.id === modal))
                  .map((s) => (
                    <button key={s.id} onClick={() => open(s.id)}>
                      可替代 {lib[s.id].cn}
                    </button>
                  ))}
                {slot&&<p>{slot.count?"示例牌组 "+slot.count+" 张":"不计入完整度"}　·　当前 {count(slot.id)} 张（升级 {cards[slot.id]?.[1]||0} 张）</p>}
                {row(modal)}
                <small>
                  功能图标 · 点顶部「卡图」批量导入授权图 ·{" "}
                  {v === 1
                    ? "一代手录待复核"
                    : "EA 0.107.1 社区数据 · 效果待复核"}
                </small>
              </>
            )}
            {modal === "卡库" && (
              <>
                <h2>我的卡组 · {total}</h2>
                {!!total && (
                  <details open>
                    <summary>已拥有</summary>
                    {owned.map(row)}
                  </details>
                )}
                {search()}
              </>
            )}
            {modal==="卡图"&&(
              <ArtImporter
                lib={lib}
                hero={heroes[h]}
                edition={editions[v-1]}
                localCount={Object.keys(images).length}
                remoteMap={remoteArt}
                store={(id,url)=>keepImage(artKey(lib[id]),url)}
                onClearLocal={clearHeroImages}
                onMergeRemote={mergeRemoteArt}
                onClearRemote={clearRemoteArt}
              />
            )}
            {modal === "来源" && (
              <>
                <h2>数据来源与卡图许可说明</h2>
                <p>
                  <b>一代（Slay the Spire v2.3.4）</b>：内置 4 职业全量 300 张职业牌 + 35 张无色牌 + 12 张诅咒 + 5 张状态（共 352 张），可对照{" "}
                  <a href="https://sts.huijiwiki.com/wiki/飞剑回旋镖" target="_blank" rel="noreferrer">
                    一代中文维基
                  </a>{" "}
                  与{" "}
                  <a href="https://slaythespire.wiki.gg/" target="_blank" rel="noreferrer">
                    slaythespire.wiki.gg
                  </a>
                  。
                </p>
                <p>
                  <b>二代（Slay the Spire 2 EA 0.107.1）</b>：内置 580 张完整快照，取自 MIT 开源结构的{" "}
                  <a href="https://github.com/vitechliu/sts2_database" target="_blank" rel="noreferrer">
                    STS2 Database
                  </a>
                  ，另可参考{" "}
                  <a href="https://github.com/nkhoit/spire-archive" target="_blank" rel="noreferrer">
                    spire-archive
                  </a>{" "}
                  与{" "}
                  <a href="https://github.com/ptrlrd/spire-codex" target="_blank" rel="noreferrer">
                    spire-codex
                  </a>
                  （PolyForm Noncommercial 1.0.0）。
                </p>
                <p>
                  <b>卡图版权核实</b>：依据 Mega Crit 官方 Content Policy，原版卡图与游戏美术资产版权归 Mega Crit, LLC 所有，不存在可自由再分发的开源官方卡图包；Wiki 文本为 CC BY-SA 4.0，但不涵盖原版卡图再分发，且 wiki.gg 限制直接外链。因此本工具默认使用占位图，并通过顶部「卡图」提供本地 ID 自动匹配批量导入、独立映射表（card-images.json）与允许外链的 HTTPS 图片配置。
                </p>
                <p>
                  攻略完成度按核心与支持组件加权计算，部分替代计 60%、过渡替代计 35%；抓牌推荐综合流派缺口、章节、启动前提、牌组厚度、跨流派转型核心与泛用强卡评分，低于 40 建议跳过。
                </p>
              </>
            )}
            {modal === "存档" && (
              <>
                <h2>本地存档</h2>
                {Object.keys(runs).map((k) => (
                  <button
                    key={k}
                    onClick={() => {
                      set({ ...db, current: k });
                      clear();
                    }}
                  >
                    {k} · {heroes[runs[k].hero]} {k === current ? "✓" : ""}
                  </button>
                ))}
                <hr />
                <button
                  onClick={() => {
                    const name = "存档 " + Date.now();
                    set({ current: name, runs: { ...runs, [name]: fresh(h) } });
                    clear();
                  }}
                >
                  ＋ 新存档
                </button>
                <button
                  onClick={() => {
                    const a = document.createElement("a");
                    a.href = URL.createObjectURL(
                      new Blob([
                        JSON.stringify({
                          version: v === 1 ? "1" : "0.107.1",
                          run,
                        }),
                      ]),
                    );
                    a.download = "spire.json";
                    a.click();
                    URL.revokeObjectURL(a.href);
                  }}
                >
                  导出 JSON
                </button>
                <label>
                  导入
                  <input
                    type="file"
                    accept=".json"
                    onChange={async (e) => {
                      try {
                        const { run: r, version } = JSON.parse(
                          await e.target.files![0].text(),
                        );
                        const valid = library(r.hero);
                        if (
                          !Number.isInteger(r.hero) ||
                          !Number.isInteger(r.target) ||
                          !guides[r.hero][r.target] ||
                          version !== (r.hero < 4 ? "1" : "0.107.1") ||
                          ![1, 2, 3].includes(r.act) ||
                          !Array.isArray(r.rewards) ||
                          new Set(r.rewards).size !== r.rewards.length ||
                          r.rewards.length > 3 ||
                          !r.cards ||
                          typeof r.cards !== "object" ||
                          Array.isArray(r.cards) ||
                          !Object.keys(r.cards)
                            .concat(r.rewards)
                            .every(
                              (k) =>
                                typeof k === "string" &&
                                Object.hasOwn(valid, k),
                            ) ||
                          !Object.values<any>(r.cards).every(
                            (a) =>
                              Array.isArray(a) &&
                              a.length === 2 &&
                              a.every(
                                (n) =>
                                  Number.isInteger(n) && n >= 0 && n < 10000,
                              ),
                          )
                        )
                          throw Error();
                        const name = "导入 " + Date.now();
                        set({ current: name, runs: { ...runs, [name]: r } });
                        clear();
                      } catch {
                        alert("格式、版本或职业卡池不匹配");
                      }
                    }}
                  />
                </label>
                <button
                  onClick={() => {
                    if (confirm("重置本局卡组与奖励？")) {
                      patch(fresh(h));
                      clear();
                    }
                  }}
                >
                  重置当前游戏
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
