import type {
  Card,
  PlayerDeck,
  DeckSlot,
  Recommendation,
  UpgradeAdvice,
} from "./model";
import { guides, pools } from "./guide";
import { legacy } from "./one";
import two from "./two.json";

export const fresh = (hero = 0): PlayerDeck => ({
  hero,
  target: 0,
  act: 1,
  cards: {},
  rewards: [],
});

const SHARED_STS1_POOLS = new Set(["Colorless", "Curse", "Status"]);

export function library(h: number): Record<string, Card> {
  const pool = pools[h - 4];
  return Object.fromEntries(
    Object.values(h < 4 ? legacy : two)
      .filter((c) =>
        h < 4
          ? c.pool === String(h) || SHARED_STS1_POOLS.has(c.pool)
          : c.pool === pool || !pools.includes(c.pool),
      )
      .map((c) => [c.id, c]),
  );
}

// High-value universal staples that retain standalone pick value even outside the active route.
const UNIVERSAL_STAPLES = new Set([
  "Apotheosis",
  "MasterOfStrategy",
  "HandOfGreed",
  "DarkShackles",
  "PanicButton",
  "Offering",
  "ShrugItOff",
  "Shockwave",
  "Feed",
  "Reaper",
  "Immolate",
  "Adrenaline",
  "WraithForm",
  "CorpseExplosion",
  "Malaise",
  "Alchemize",
  "PiercingWail",
  "Backflip",
  "WellLaidPlans",
  "Seek",
  "Glacier",
  "BiasedCognition",
  "EchoForm",
  "Electrodynamics",
  "SelfRepair",
  "Buffer",
  "Vault",
  "Scrawl",
  "MentalFortress",
  "TalkToTheHand",
  "LessonLearned",
  "Omniscience",
]);

// High-impact qualitative upgrades across StS 1 & StS 2 (beyond simple cost reduction or exhaust/ethereal removal).
const KEY_UPGRADES: Record<string, [number, string, string]> = {
  // [bonusScore, shortTag, detailedReason]
  Apotheosis: [30, "减费质变", "2→1费，几乎稳定首轮全牌库升级"],
  LimitBreak: [32, "移除消耗", "移除消耗后可反复翻倍力量，长战上限质变"],
  Eruption: [30, "减费质变", "2→1费，红蓝循环与前期爆发节奏质变"],
  Rushdown: [28, "减费质变", "1→0费，启动无损且降低无限启动门槛"],
  CalculatedGamble: [30, "移除消耗", "移除消耗后可反复滤牌，弃牌循环核心条件"],
  Hologram: [26, "移除消耗", "移除消耗后可反复回收弃牌堆关键牌"],
  Catalyst: [32, "倍率质变", "中毒从翻2倍提升为翻3倍，斩杀线大幅提前"],
  Accelerant: [28, "触发质变", "中毒额外触发1→2次，毒流伤害显著放大"],
  TrueGrit: [26, "可控消耗", "随机消耗变为自选消耗，不再误烧核心牌"],
  Armaments: [26, "全手升级", "由单张变为全手牌升级，第一幕综合战力极高"],
  WellLaidPlans: [26, "保留+1", "每回合保留1→2张，关键Combo更容易对齐"],
  Burst: [24, "双打+1", "下1→2张技能双打，配合毒/小刀/防御爆发翻倍"],
  Seek: [26, "检索+1", "抽牌堆检索1→2张，直接拼齐核心启动组合"],
  WraithForm: [28, "无实体+1", "无实体2→3回合，多保命一整轮"],
  Defragment: [26, "集中翻倍", "集中1→2，单卡收益直接翻倍"],
  Loop: [26, "触发翻倍", "回合开始触发首球1→2次，冰球/黑球收益翻倍"],
  Darkness: [22, "立即成长", "生成同时触发全部黑球被动，加速蓄伤"],
  Fission: [28, "激发质变", "由移除改为激发全部充能球，兼具爆发与过牌回能"],
  HeavyBlade: [22, "倍率3→5", "力量倍率从3倍提升到5倍，力量流主C质变"],
  Offering: [22, "过牌+2", "抽3→5张牌，单回合爆发深度大幅提升"],
  Adrenaline: [22, "回能+1", "0费回1→2能量，启动润滑度显著提升"],
  PommelStrike: [20, "过牌+1", "抽1→2张，兼顾输出与过牌润滑"],
  Coolheaded: [24, "过牌+1", "抽1→2张，冰霜流主力循环引擎"],
  BladeDance: [22, "产刀+1", "小刀3→4把，同时放大精准、余像与终结技"],
  Accuracy: [22, "刀伤+2", "每把小刀额外伤害4→6，高频连打总伤显著提高"],
  Tactician: [26, "回能翻倍", "弃掉回能1→2，弃牌循环净能量关键阈值"],
  Reflex: [24, "过牌+1", "弃掉抽2→3张，保持弃牌链不断档"],
  Acrobatics: [20, "过牌+1", "抽3→4弃1，提升循环容错与检索深度"],
  Prepared: [22, "滤牌翻倍", "抽1弃1→抽2弃2，0费滤牌与弃牌触发翻倍"],
  MentalFortress: [22, "换姿甲+2", "每次切换姿态格挡4→6，观者防线核心增量"],
  TalkToTheHand: [20, "受击甲+1", "每次攻击格挡2→3，多段攻击收益大幅拉升"],
  Tantrum: [20, "段数+1", "3段→4段且洗回抽牌堆，愤怒爆发核心"],
  Worship: [24, "获得保留", "新增保留词条，可稳定攒齐10真言择机进神格"],
  Afterimage: [22, "获得固有", "首回合必上手，显著降低启动回合战损"],
  InfiniteBlades: [18, "获得固有", "首回合直接启动产刀，长战多产一把"],
  Storm: [20, "获得固有", "首回合开风暴，确保后续能力全部产闪电"],
  Shockwave: [22, "控制+2", "全体虚弱易伤3→5回合，单卡控场覆盖整场战斗"],
  Uppercut: [20, "双控+1", "虚弱易伤各1→2回合，兼顾增伤与减伤"],
  Whirlwind: [22, "群伤+3/X", "每点能量伤害5→8，清场与精英效率极高"],
  Bloodletting: [20, "回能+1", "0费获得2→3能量，爆发回合多打关键牌"],
  Rupture: [24, "力量翻倍", "每次卡牌失血力量+1→+2，自伤流成长翻倍"],
  SpotWeakness: [18, "力量+1", "每次触发力量3→4，长战滚雪球更快"],
  Inflame: [18, "力量+1", "常驻力量2→3，前期低费稳定提伤"],
  Footwork: [20, "敏捷+1", "常驻敏捷2→3，全套防牌收益提升"],
  NoxiousFumes: [20, "叠毒+1", "每回合全体毒2→3，长战总毒量提升50%"],
  BouncingFlask: [20, "次数+1", "随机3毒从3→4次，总叠毒+3并更好破人工制品"],
  Capacitor: [18, "球位+1", "充能球栏位2→3，显著提升冰球防线上限"],
  Electrodynamics: [20, "产球+1", "闪电球2→3枚，群体爆发与清场更稳定"],
  BiasedCognition: [18, "集中+1", "初始集中4→5，速杀或配人工制品收益极高"],
  Skim: [18, "过牌+1", "抽3→4张，高密度过牌引擎"],
  // StS 2 Regent & Necrobinder key upgrades
  Furnace: [24, "铸造加速", "每回合自动铸造量提升，加快君王之剑成型"],
  RefineBlade: [22, "铸造提效", "提升单次铸造数值，缩短挥剑准备周期"],
  Bulwark: [20, "防铸双升", "格挡与铸造同步提高，攻守兼备"],
  SummonForth: [20, "取剑提效", "加快召回与铸造节奏，提高出剑频率"],
  Venerate: [22, "产星提升", "单张产星量提高，直接放大星辰流上限"],
  Radiate: [24, "星伤提升", "每点同回合产星伤害提高，多段全体爆发质变"],
  Genesis: [22, "持续产星", "每回合稳定星辰产出提高，星辰流核心引擎"],
  Haunt: [24, "灵魂增伤", "每打出灵魂触发伤害提高，灵魂流主引擎"],
  CaptureSpirit: [20, "造魂提效", "增加灵魂产出或附带收益，加快消耗堆积累"],
  Countdown: [24, "灾厄加速", "每回合自动施加灾厄量提升，缩短斩杀回合"],
  NoEscape: [22, "灾厄爆发", "灾厄追加倍率/层数提高，定向斩杀核心"],
  Calcify: [24, "指令增伤", "奥斯提每次攻击加成提升，召唤流核心增益"],
  Dirge: [22, "X费提效", "每点费用召唤与灵魂产出提升，双线核心"],
};

export function calculate(run: PlayerDeck) {
  const { hero, target, cards, act } = run;
  const guide = guides[hero][target];
  const lib = library(hero);
  const count = (id: string) => (cards[id]?.[0] || 0) + (cards[id]?.[1] || 0);
  const totalCards = Object.keys(cards).reduce((sum, id) => sum + count(id), 0);
  const bloated = totalCards > guide.range[1];

  function status(s: DeckSlot) {
    const amount = Math.min(
      s.count,
      s.upgraded ? cards[s.id]?.[1] || 0 : count(s.id),
    );
    const alt =
      amount < s.count
        ? s.alternatives.find((x) => count(x.id) > 0)
        : undefined;
    const credit = s.count
      ? (amount +
          (alt ? Math.min(s.count - amount, count(alt.id)) * alt.quality : 0)) /
        s.count
      : 0;
    return {
      state: !s.weight
        ? count(s.id)
          ? "ok"
          : "off"
        : amount === s.count
          ? "ok"
          : alt
            ? "sub"
            : "miss",
      credit,
      alt,
    };
  }

  function progress(slots: DeckSlot[], core = false) {
    let earned = 0,
      possible = 0;
    for (const s of slots) {
      if (!s.weight || (core && !s.min)) continue;
      const available = s.upgraded ? cards[s.id]?.[1] || 0 : count(s.id);
      const weight = core ? s.min : s.weight;
      const coverage = core
        ? Math.min(available, s.min) / s.min
        : status(s).credit;
      earned += weight * coverage;
      possible += weight;
    }
    if (!possible) return 0;
    return earned >= possible
      ? 100
      : Math.min(99, Math.round((earned * 100) / possible));
  }

  const best = guides[hero]
    .map((g, i) => ({ i, value: progress(g.slots) }))
    .sort((a, b) => b.value - a.value)[0];

  function rate(id: string): Recommendation {
    const card = lib[id];
    if (card && (card.type === "Curse" || card.type === "Status")) {
      return { id, score: 0, reason: "诅咒/状态牌会污染抽牌，不要抓取" };
    }

    const slot = guide.slots.find((s) => s.id === id);
    const sub = guide.slots.find(
      (s) =>
        s.alternatives.some((a) => a.id === id) && status(s).state === "miss",
    );

    if (slot && count(id) >= slot.max && !sub) {
      return {
        id,
        score: 8,
        reason: "达到该流派建议上限，继续抓会稀释抽牌",
      };
    }

    if (slot && !slot.weight && count(id) < slot.max && !sub) {
      const early = slot.tier === "过渡";
      const good = progress(guide.slots, true) >= 50;
      const baseScore = early
        ? act === 1
          ? 52
          : 10
        : good && act < 3
          ? 46
          : 28;
      const bloatPenalty = bloated ? 10 : 0;
      return {
        id,
        score: Math.max(8, baseScore - bloatPenalty),
        reason: [
          early
            ? act === 1
              ? "第一幕补临时战力"
              : "过渡期已过"
            : "可选变体，按费用和遗物决定，不占目标位",
          bloatPenalty && "牌组偏厚 −10",
        ]
          .filter(Boolean)
          .join(" · "),
      };
    }

    if (slot?.upgraded && count(id) >= slot.count && (cards[id]?.[1] || 0) < slot.min) {
      return { id, score: 18, reason: "普通版已足，优先在营火升级" };
    }

    if (slot && count(id) < slot.count) {
      const earlyAttack = act === 1 && slot.role === "输出组件";
      // Check specific combo enablers, not merely any acquired core card.
      const setup: Record<string, string[]> = {
        LimitBreak: ["Inflame", "SpotWeakness", "DemonForm", "Flex", "Rupture"],
        Catalyst: ["NoxiousFumes", "DeadlyPoison", "BouncingFlask", "CripplingCloud", "CorpseExplosion", "PoisonedStab"],
        Accelerant: ["NoxiousFumes", "DeadlyPoison", "BouncingFlask", "Snakebite", "CorrosiveWave", "PoisonedStab"],
        BodySlam: ["Barricade", "Impervious", "FlameBarrier", "SecondWind", "Entrench", "PowerThrough"],
        Entrench: ["Barricade", "Impervious", "FlameBarrier", "SecondWind", "ShrugItOff"],
        Radiate: ["Genesis", "Venerate", "Glow", "GatherLight", "SolarStrike", "RoyalGamble"],
        SoulStorm: ["CaptureSpirit", "GraveWarden", "Reave", "Dirge"],
        Accuracy: ["CloakAndDagger", "BladeDance", "InfiniteBlades", "HiddenDaggers"],
        Finisher: ["BladeDance", "CloakAndDagger", "Slice", "Backstab", "EndlessAgony", "HiddenDaggers"],
        HeavyBlade: ["Inflame", "DemonForm", "SpotWeakness", "Flex", "Rupture"],
        Reflex: ["Acrobatics", "DaggerThrow", "CalculatedGamble", "Prepared", "Survivor", "ToolsOfTheTrade"],
        Tactician: ["Acrobatics", "DaggerThrow", "CalculatedGamble", "Prepared", "Survivor", "ToolsOfTheTrade"],
        Rupture: ["Hemokinesis", "Offering", "Bloodletting", "BloodWall", "Combust", "Brutality", "Brand"],
        NoEscape: ["BlightStrike", "NegativePulse", "Countdown", "Deathbringer"],
        TimesUp: ["BlightStrike", "NegativePulse", "Countdown", "Deathbringer"],
        AllForOne: ["Claw", "BeamCell", "GoForTheEyes", "Zap", "Turbo", "BootSequence", "FTL"],
        Brilliance: ["Worship", "Prostrate", "Devotion", "Pray"],
      };
      const premature = Boolean(setup[id] && !setup[id].some((k) => count(k) > 0));
      const discount = status(slot).alt ? 12 : 0;
      const needs = guide.slots.filter((s) => s.min && !count(s.id));
      const missingDefense = () =>
        guide.slots.some((s) => s.role === "防御组件" && s.count) &&
        !guide.slots.some((s) => s.role === "防御组件" && count(s.id) > 0);
      const exposed = slot.role !== "防御组件" && missingDefense() && act >= 2;
      const defend =
        exposed && needs.length && slot.role !== "核心引擎" ? 9 : 0;
      const bloatPenalty = bloated && !slot.min ? 8 : 0;
      const score = Math.max(
        10,
        slot.weight +
          55 +
          (earlyAttack ? 12 : 0) -
          discount -
          defend -
          bloatPenalty -
          (premature ? 32 : 0),
      );
      return {
        id,
        score,
        reason: [
          "补齐" + slot.role + "，权重 " + slot.weight,
          earlyAttack && "第一幕需要伤害 +12",
          defend && "防御未补齐 −9",
          discount && "已有替代 −12",
          bloatPenalty && "牌组偏厚 −8",
          premature && "尚缺启动条件 −32",
        ]
          .filter(Boolean)
          .join(" · "),
      };
    }

    if (sub) {
      const altDef = sub.alternatives.find((a) => a.id === id);
      const baseSub = act === 3 ? 42 : altDef && altDef.quality <= 0.4 ? 46 : 62;
      const bloatPenalty = bloated ? 8 : 0;
      return {
        id,
        score: Math.max(18, baseSub - bloatPenalty),
        reason: [
          "暂代" + sub.role + "（" + (lib[sub.id]?.cn || sub.id) + "），收益打折",
          bloatPenalty && "牌组偏厚 −8",
        ]
          .filter(Boolean)
          .join(" · "),
      };
    }

    if (slot) {
      return { id, score: 12, reason: "已达目标数量" };
    }

    // Check if the reward is a core engine of another archetype for the same hero.
    const corePct = progress(guide.slots, true);
    const pivot = guides[hero].find(
      (g, idx) => idx !== target && g.slots.some((s) => s.id === id && s.min > 0),
    );
    if (pivot && corePct < 70 && act < 3 && count(id) === 0) {
      const score = Math.max(20, (act === 1 ? 46 : 38) - (bloated ? 8 : 0));
      return {
        id,
        score,
        reason: "非当前方案，但属「" + pivot.name + "」核心引擎，可考虑转型",
      };
    }

    // Recognize high-value universal staples (not already owned in excess).
    if (UNIVERSAL_STAPLES.has(id) && count(id) === 0) {
      const score = Math.max(24, (act < 3 ? 45 : 38) - (bloated ? 10 : 0));
      return {
        id,
        score,
        reason: bloated
          ? "通用强力单卡，但当前牌组偏厚，按缺口决定"
          : "通用强力单卡，虽不在预设方案但泛用价值高",
      };
    }

    return {
      id,
      score: 20,
      reason: "未覆盖当前方案缺口",
    };
  }

  function analyzeUpgrade(id: string): UpgradeAdvice {
    const card = lib[id];
    const slot = guide.slots.find((s) => s.id === id);
    const subFor = guide.slots.find((s) =>
      s.alternatives.some((a) => a.id === id),
    );
    const isBasicStrikeDefend =
      /^(Strike|Defend)(Ironclad|Silent|Defect|Regent|Necrobinder)?$/.test(id);

    if (!card || card.type === "Curse" || card.type === "Status") {
      return {
        id,
        score: 0,
        rank: "C",
        tag: "不可升级",
        reason: "诅咒/状态牌无法常规升级",
        urgent: false,
      };
    }

    const removesExhaust =
      card.base.includes("消耗") && !card.plus.includes("消耗");
    const removesEthereal =
      card.base.includes("虚无") && !card.plus.includes("虚无");
    const addsInnate =
      !card.base.includes("固有") && card.plus.includes("固有");
    const addsRetain =
      !card.base.includes("保留") && card.plus.includes("保留");
    const reducesCost = card.delta < 0;
    const keyInfo = KEY_UPGRADES[id];

    const reasons: string[] = [];
    let tag = "数值补强";
    let score = 32;
    let urgent = false;

    if (slot?.upgraded && (cards[id]?.[1] || 0) < slot.min) {
      score += 46;
      urgent = true;
      tag = "流派必升";
      reasons.push("当前流派最低成型要求升级版");
    } else if (slot?.min) {
      score += 24;
      reasons.push("核心引擎位");
    } else if (slot && slot.weight >= 12) {
      score += 16;
      reasons.push("高权重" + slot.role);
    } else if (slot && slot.weight > 0) {
      score += 10;
      reasons.push("流派" + slot.role);
    } else if (subFor) {
      score += 8;
      reasons.push("暂代" + (lib[subFor.id]?.cn || subFor.id));
    } else if (UNIVERSAL_STAPLES.has(id)) {
      score += 14;
      reasons.push("通用高价值单卡");
    }

    if (keyInfo) {
      score += keyInfo[0];
      if (!urgent) tag = keyInfo[1];
      reasons.push(keyInfo[2]);
    } else {
      if (reducesCost) {
        score += 26;
        if (!urgent) tag = "减费质变";
        reasons.push("费用减 1，明显改善出牌节奏");
      }
      if (removesExhaust) {
        score += 26;
        if (!urgent) tag = "移除消耗";
        reasons.push("移除消耗后可整场反复打出");
      }
      if (removesEthereal) {
        score += 22;
        if (!urgent) tag = "移除虚无";
        reasons.push("移除虚无，避免卡手被迫烧掉");
      }
      if (addsRetain) {
        score += 18;
        if (!urgent) tag = "获得保留";
        reasons.push("升级获得保留，可择机配合爆发");
      }
      if (addsInnate) {
        score += 16;
        if (!urgent) tag = "获得固有";
        reasons.push("升级获得固有，首回合稳定启动");
      }
    }

    // Act-aware tempo tuning
    if (act === 1 && card.type === "Attack" && !isBasicStrikeDefend) {
      score += 8;
      reasons.push("第一幕优先提伤打精英");
    } else if (act >= 2 && slot?.role === "防御组件" && !isBasicStrikeDefend) {
      score += 6;
      reasons.push("中后期稳血线");
    }

    // Diminishing returns if we already own an upgraded copy and don't require more
    const upgradedOwned = cards[id]?.[1] || 0;
    if (upgradedOwned > 0 && !(slot?.upgraded && upgradedOwned < slot.min)) {
      score -= 10;
      reasons.push("已有升级版，优先照顾未升核心");
    }

    if (isBasicStrikeDefend) {
      score = Math.min(score, 18);
      tag = "延后/不升";
      reasons.length = 0;
      reasons.push("基础牌营火收益偏低，优先升级功能或核心牌");
    } else if (slot?.tier === "过渡" && act >= 2) {
      score = Math.min(score, 26);
      tag = "过渡慎升";
      reasons.push("已过第一幕，避免把营火投入将被精简的过渡牌");
    } else if (card.base === card.plus && !reducesCost) {
      score = 10;
      tag = "无提升";
      reasons.length = 0;
      reasons.push("升级前后无显著变化");
    }

    score = Math.max(0, Math.min(100, score));
    const rank: UpgradeAdvice["rank"] =
      urgent || score >= 74
        ? "S"
        : score >= 56
          ? "A"
          : score >= 36
            ? "B"
            : "C";

    if (!reasons.length) {
      reasons.push("提升基础数值，无更急核心时可升");
    }

    return {
      id,
      score,
      rank,
      tag,
      reason: reasons.slice(0, 2).join(" · "),
      urgent,
    };
  }

  // Dynamic campfire upgrade recommendations based on player's CURRENT un-upgraded cards
  const upgrades: UpgradeAdvice[] = Object.keys(cards)
    .filter(
      (id) =>
        (cards[id]?.[0] || 0) > 0 &&
        lib[id] &&
        lib[id].type !== "Curse" &&
        lib[id].type !== "Status",
    )
    .map(analyzeUpgrade)
    .sort((a, b) => b.score - a.score);

  // Blueprint upgrade priority tiers for the selected archetype
  const routeUpgrades: UpgradeAdvice[] = guide.slots
    .filter((s) => s.count > 0 && !/^(Strike|Defend)/.test(s.id))
    .map((s) => analyzeUpgrade(s.id))
    .sort((a, b) => b.score - a.score);

  return {
    guide,
    status,
    progress,
    count,
    rate,
    best,
    upgrades,
    routeUpgrades,
    analyzeUpgrade,
  };
}

export function starter(hero: number) {
  const suffix = hero < 4 ? "" : pools[hero - 4];
  const cards: PlayerDeck["cards"] = {
    ["Strike" + suffix]: [[5, 5, 4, 4, 5, 5, 4, 4, 4][hero], 0],
    ["Defend" + suffix]: [[4, 5, 4, 4, 4, 5, 4, 4, 4][hero], 0],
  };
  for (const id of [
    "Bash",
    "Neutralize Survivor",
    "Zap Dualcast",
    "Eruption Vigilance",
    "Bash",
    "Neutralize Survivor",
    "Zap Dualcast",
    "Venerate FallingStar",
    "Bodyguard Unleash",
  ][hero].split(" "))
    cards[id] = [1, 0];
  return cards;
}
