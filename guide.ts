import { builds } from "./builds";
import { legacy } from "./one";
import two from "./two.json";
import type { Archetype, DeckSlot } from "./model";

export const pools = ["Ironclad", "Silent", "Defect", "Regent", "Necrobinder"];
export const heroes = [
  "铁甲战士",
  "静默猎手",
  "故障机器人",
  "观者",
  "铁甲战士",
  "静默猎手",
  "故障机器人",
  "储君",
  "亡灵契约师",
];
export const roles = [
  "核心引擎",
  "输出组件",
  "防御组件",
  "过牌组件",
  "能量组件",
  "功能组件",
  "前期过渡",
];

const notes = [
  `力量流|ASSS|先累积力量，再翻倍。用多段攻击反复结算力量加成，避免零力量时空打翻倍。
消耗流|SSAS|先布置抽牌，再让技能免费。长战留一轮技能防守，最后烧掉手牌。
壁垒叠甲流|SASS|安全回合先保留格挡，再翻倍并撞击。格挡低时优先补盾。
自伤力量流|ABAS|先启动撕裂再失血，血线紧张时停用自伤。
旋风爆发流|ABAB|先增力和回能，再投入全部费用清场。
飞踢无限流|SSBS|消耗杂牌直到抽弃堆只剩两张飞踢，维持易伤并交替打出。防止状态牌卡住抽牌。`,
  `毒流|ASSS|先持续铺毒，等毒量足够再倍增。多目标先清杂兵。
小刀流|SASS|先强化小刀再铺刀，预留手牌空间。
弃牌无限流|SSBS|精简至能反复抽完弃牌堆，交替弃掉回能与抽牌组件。先算净能量再启动。
攻防混合流|AASA|先叠敏捷，再用连续出牌补足格挡。`,
  `冰霜集中流|SSSS|先铺冰球再补集中，球位够用后保留输出球。
黑球流|AABS|把黑球保留在即将激发的一端蓄伤，双放前避免把它挤掉。
零费爪击流|BABB|先打零费牌再回收，爪击过多会挤占防守。
能力雷电流|SABS|先下风暴再连续使用能力，预留启动回合的格挡。`,
  `红蓝无限流|SSSS|升级暴怒，压缩到可全抽，平静后入怒抽二。检查手牌上限和换姿格挡。
真言流|AABS|提前保留崇拜，凑十真言后集中输出。
姿态连击流|SASS|先出连击再换姿回收，结束前退出愤怒。`,
  `力量流|AASA|先加力量再多段攻击，短战避免高费启动。
消耗流|SSAS|先布置消耗收益，再连续打技能，保留终结手牌。
壁垒流|SABS|先保留格挡再撞击，注意敌方破防。
自伤流|AABS|先开撕裂再主动失血，低血量减少自伤。
旋风流|AABA|先强化并回能，再用旋风清场。`,
  `小刀流|SASS|先铺强化再出刀，最后结算攻击次数。
毒流|AASS|先铺毒再加速结算，单体战集中毒量。
弃牌循环流|SSAS|先抽到弃牌收益再弃牌，检查每轮费用和抽牌能否持平。
余像混合流|AASA|先布置能力再连打低费，防止启动回合失血。`,
  `冰霜集中流|SASS|先产冰后提升集中，保留输出球。
零费回收流|AABS|先清空零费牌再回收，避免手满。
雷电能力流|AABS|先铺风暴再打能力，及时激发闪电。
黑球流|AABS|控制球序蓄积黑球，再双放收尾。`,
  `铸造流|SASS|先持续铸造，再召回君王之剑，等伤害够高再挥剑。
星辰流|AASS|本回合先集中产星再打出辐射，最后结算全体伤害。
星剑混合流|AABS|用产星防御争取铸造时间，群战优先扩展剑的目标。`,
  `灵魂流|SASS|先生成灵魂，布置能力后再连续抽牌，等灵魂消耗后再爆发。
灾厄流|AASS|集中叠加灾厄，先算回合末能否击杀再投入防御。
召唤流|AASA|先召唤保护奥斯提，再连续指挥攻击。
召唤灵魂流|AABS|先召唤并生成灵魂，再用灵魂补充手牌。`,
];

// Signature relic per archetype (matching notes order)
const archetypeRelics: string[][] = [
  ["金刚杵 / 硫磺", "枯木树枝 / 卡戎之灰", "卡利珀斯 / 铜制鳞片", "符文立方 / 魔法花", "化学X / 弹珠袋", "日晷 / 弹珠袋"],
  ["异蛇头骨 / 样本瓶", "手里剑 / 苦无", "坚韧绷带 / 涂鸦风筝", "苦无 / 折扇"],
  ["数据磁盘 / 嵌合体", "情感芯片 / 金线缆", "苦无 / 陀螺", "木乃伊之手 / 鸟面瓮"],
  ["紫色莲花 / 日晷", "达摩 / 丹丸", "手里剑 / 紫色莲花"],
  ["金刚杵 / 死神之镰配合", "卡戎之灰 / 消耗遗物", "高格挡遗物", "回复与自伤联动遗物", "额外能量遗物"],
  ["手里剑 / 苦无", "异蛇头骨", "弃牌收益遗物", "苦无 / 低费连打遗物"],
  ["数据磁盘", "零费连打遗物", "能力减费遗物", "充能球触发遗物"],
  ["击剑手册 / 君王之冠", "月之糕点 / 君王之冠", "击剑手册 / 月之糕点"],
  ["葬礼面具 / 大礼帽", "补书刀 / 灾厄遗物", "骨笛 / 奥斯提之缚", "葬礼面具 / 骨笛"],
];

export const guides: Archetype[][] = notes.map((group, h) =>
  group.split("\n").map((line, index) => {
    const [name, rank, plan] = line.split("|");
    const [core, ideal, choices, early, condition, first, second, third, bounds] =
      builds[h][index].split("|");
    if (!bounds || !first || !second || !third || !plan)
      throw Error("流派阶段未对齐 " + name);

    const slots: DeckSlot[] = [];
    const bridge = [
      "Defend",
      "Defend",
      "Defend",
      "Defend",
      "DefendIronclad",
      "DefendSilent",
      "DefendDefect",
      "DefendRegent",
      "DefendNecrobinder",
    ][h];
    const strikeBridge = h < 4 ? "Strike" : "Strike" + pools[h - 4];
    const poolKey = h < 4 ? String(h) : pools[h - 4];
    const inPool = (id: string) => {
      const card = h < 4 ? legacy[h + id] : two[id as keyof typeof two];
      return Boolean(card && card.pool === poolKey);
    };

    // Multi-candidate lower-tier / partial substitutions per card ID.
    // The engine picks the first 1-2 valid candidates in the same hero pool not already in core/ideal.
    const swaps: Record<string, [string, string][]> = {
      Offering:
        h === 0
          ? [
              ["SeeingRed", "只回能，缺抽牌；不会通过掉血联动撕裂。"],
              ["Bloodletting", "稳定产费但缺少抽牌，需另配过牌组件。"],
            ]
          : [["Bloodletting", "回能但缺少三张抽牌，重复失血会压低血线。"]],
      Inflame:
        h === 0
          ? [
              ["SpotWeakness", "需敌人意图攻击才能加力，但可反复成长。"],
              ["DemonForm", "费用更高且慢一轮，长战收益高于燃烧。"],
              ["Flex", "仅本回合临时加力，爆发可用但缺乏常驻收益。"],
            ]
          : [
              ["DemonForm", "慢一轮且启动更贵，长战成长更高。"],
              ["Rupture", "需主动失血来源配合才能稳定加力。"],
            ],
      LimitBreak: [
        ["DemonForm", "每轮固定成长，不能立刻放大当前力量。"],
        ["SpotWeakness", "稳定叠加基础力量，但缺乏翻倍爆发力。"],
      ],
      HeavyBlade: [
        ["SwordBoomerang", "多段吃力量，但随机分配目标。"],
        ["TwinStrike", "费用更低且可指定目标，力量倍率低于重刃。"],
        ["Pummel", "多段高倍率吃力量，但打出后消耗仅限单次爆发。"],
      ],
      SwordBoomerang:
        h === 0
          ? [
              ["TwinStrike", "可指定目标，力量结算次数略少。"],
              ["Pummel", "爆发段数高，但消耗后无法重复打出。"],
            ]
          : [
              ["FightMe", "两次攻击并给双方加力，需留足防御。"],
              ["TwinStrike", "稳定两段可指定目标，上限略低。"],
            ],
      Corruption: [
        ["BurningPact", "能主动消耗并抽牌，但无法让技能免费。"],
        ["SecondWind", "批量烧非攻击牌换格挡，缺少零费节奏。"],
      ],
      DarkEmbrace: [
        ["BattleTrance", "临时补一次过牌，封抽会阻断后续消耗抽牌。"],
        ["BurningPact", "主动烧牌抽牌，无法被动随每次消耗触发。"],
      ],
      FeelNoPain: [
        ["Metallicize", "每回合稳定给格挡，但不随消耗频率成长。"],
        ["SecondWind", "单次批量消耗换盾，非持续能力。"],
      ],
      FiendFire: [
        ["SeverSoul", "同样清手牌打高伤且不消耗自身，但只烧非攻击牌。"],
        ["Carnage", "单张高伤过渡，缺少批量消耗联动。"],
      ],
      Barricade: [
        ["Impervious", "单回合高格挡扛重击，无法让格挡跨回合保留。"],
        ["FlameBarrier", "中额格挡附带反伤，不能跨回合囤甲。"],
      ],
      Entrench: [
        ["Impervious", "直接补大额格挡，缺乏指数翻倍上限。"],
        ["PowerThrough", "低费高格挡但会塞伤口，需配合消耗牌。"],
      ],
      BodySlam: [
        ["Juggernaut", "每次叠甲附带伤害，但目标随机且需先打能力。"],
        [strikeBridge, "仅补固定伤害，无法随格挡成长。"],
      ],
      Impervious: [
        ["FlameBarrier", "格挡量略低，但受击时提供反伤。"],
        ["PowerThrough", "一费高盾但会往手牌塞伤口。"],
        ["GhostlyArmor", "一费十点格挡，虚无但无副作用。"],
      ],
      Rupture:
        h === 0
          ? [
              ["Inflame", "固定力量不再按掉血成长，减少自伤风险。"],
              ["Combust", "同样走自伤收益路线，提供群体直伤而非力量。"],
            ]
          : [
              ["Inferno", "失血改为全体直伤，不再给多段攻击加力。"],
              ["Inflame", "稳定固定加力，无需卖血触发。"],
            ],
      Hemokinesis:
        h === 0
          ? [
              ["BloodForBlood", "低费高伤输出，但不主动扣血，仍需放血触发撕裂。"],
              ["Carnage", "二费高伤过渡，无自伤联动。"],
            ]
          : [
              ["Brand", "能主动扣血和加力，换掉手牌但缺即时伤害。"],
              ["Bloodletting", "提供自伤与回能，但缺少直接伤害。"],
            ],
      Whirlwind: [
        ["Immolate", "固定二费高额群伤，但会塞灼伤且不可投入额外能量。"],
        ["Thunderclap", "能清群并挂易伤，伤害上限较低。"],
        ["Cleave", "一费稳定群伤，缺少 X 费爆发能力。"],
      ],
      Bash: [
        ["Uppercut", "同时给易伤与虚弱，基础易伤层数较短建议先升级。"],
        ["Shockwave", "群体长回合易伤与虚弱，但会消耗。"],
      ],
      Dropkick: [
        ["PommelStrike", "能过牌但不返费，缺第二张飞踢时仍不能无限。"],
        ["Headbutt", "可回收关键牌，但无零费循环属性。"],
      ],
      BattleTrance: [
        ["BurningPact", "需要一点费用并消耗手牌，但不会封锁后续抽牌。"],
        ["PommelStrike", "附带输出与过牌，单次抽牌量较少。"],
      ],
      ShrugItOff: [
        ["GhostlyArmor", "单张格挡更高但虚无且不抽牌。"],
        [bridge, "仅补基础格挡，缺少抽牌。"],
      ],

      // Silent (StS 1 & 2)
      NoxiousFumes: [
        ["CripplingCloud", "立刻全体叠毒加虚弱，但消耗后无法每回合续毒。"],
        ["DeadlyPoison", "只对单一目标生效，无法自动跨回合续毒。"],
      ],
      Catalyst: [
        ["CorpseExplosion", "群体收尾极强，但单体爆发倍增不如催化剂。"],
        ["BouncingFlask", "持续堆高毒层，无法瞬间翻倍斩杀。"],
        ["DeadlyPoison", "低费补毒，缺乏终结倍率。"],
      ],
      Accelerant: [
        ["CorrosiveWave", "靠抽牌持续补毒，但没有直接翻倍结算次数。"],
        ["BouncingFlask", "直接堆高总毒层，爆发速度略慢。"],
      ],
      BouncingFlask:
        h === 1
          ? [
              ["CripplingCloud", "群体挂毒并附带虚弱，单体叠毒总量略低。"],
              ["DeadlyPoison", "固定目标且费用更低，叠毒总量较少。"],
            ]
          : [
              ["Snakebite", "固定目标且费用更低，叠毒总量较少。"],
              ["DeadlyPoison", "低费定向叠毒，总层数略少。"],
            ],
      DeadlyPoison: [
        ["PoisonedStab", "附带直伤但毒量更少，适合第一幕过渡。"],
        ["BouncingFlask", "随机分配且费用更高，单体叠毒上限更高。"],
      ],
      BladeDance: [
        ["CloakAndDagger", "小刀数量较少，换取即刻格挡。"],
        ["InfiniteBlades", "长战每回合稳定供刀，但首回合爆发慢。"],
      ],
      Accuracy: [
        ["Terror", "通过99层易伤放大所有攻击，但对人工制品敌人受限。"],
        ["PhantasmalKiller", "下回合全攻击翻倍，非永久能力但爆发极高。"],
        ["Envenom", "将高频小刀转化为叠毒伤害，启动略慢。"],
      ],
      CloakAndDagger:
        h === 1
          ? [
              ["InfiniteBlades", "每轮持续补刀，但首轮不提供格挡。"],
              ["Blur", "稳定格挡延续，但不提供小刀输出。"],
            ]
          : [
              ["HiddenDaggers", "需要弃牌造刀，不提供格挡。"],
              ["InfiniteBlades", "持续产刀但无防御能力。"],
            ],
      Afterimage: [
        ["Footwork", "强化常规防牌数值，不按出牌次数直接给甲。"],
        ["Deflect", "仅补零费基础格挡，无法随出牌频次成长。"],
      ],
      Footwork: [
        ["WraithForm", "用无实体硬扛多轮高压，但长战会掉敏捷。"],
        ["Blur", "保留格挡到下回合，但不提高每张防牌效率。"],
        ["LegSweep", "高格挡配虚弱稳血线，非永久增益。"],
      ],
      Acrobatics: [
        ["Backflip", "能抽牌补防但没有弃牌触发口。"],
        ["Prepared", "零费滤牌且触发弃牌，但净手牌数不增加。"],
      ],
      Reflex: [
        ["Backflip", "有过牌无弃牌收益，需要另付能量。"],
        ["Expertise", "按手牌空位补牌，不依赖弃牌触发。"],
      ],
      Tactician: [
        ["Adrenaline", "即时回能过牌，但消耗后无法循环。"],
        ["Concentrate", "主动弃牌换能量，不要求被弃掉但亏手牌。"],
      ],
      CalculatedGamble: [
        ["Prepared", "低配滤牌弃牌，过牌深度远低于计算下注。"],
        ["ToolsOfTheTrade", "每回合稳定抽1弃1，无法单回合刷新整手。"],
      ],
      DaggerThrow: [
        ["SneakyStrike", "弃牌后零费高伤，但不自带弃牌与过牌。"],
        ["Survivor", "能弃一张并补盾，但缺少抽牌与输出。"],
      ],
      Blur: [
        ["DodgeAndRoll", "分两回合给甲，适合缺保留格挡时过渡。"],
        ["Deflect", "仅补低费防御，不能把格挡保留到下一轮。"],
      ],
      LegSweep: [
        ["Malaise", "大幅降敌力量并给虚弱，适合应对多段重击但无格挡。"],
        ["DodgeAndRoll", "分两回合格挡，没有虚弱需另补减攻。"],
      ],
      Backflip: [
        ["EscapePlan", "零费抽1有机会给盾，抽牌量较少。"],
        [bridge, "仅补基础格挡，缺少两张过牌。"],
      ],
      Speedster: [
        ["CorrosiveWave", "把本轮过牌收益换成群毒，只持续到本回合末。"],
      ],

      // Defect (StS 1 & 2)
      Defragment:
        h === 2
          ? [
              ["BiasedCognition", "极高即时集中，但每回合掉集中需配人工制品或速杀。"],
              ["Consume", "稳定换取集中，但会消耗球位需配扩容。"],
              ["Loop", "间接放大首球收益，不等同于永久集中。"],
            ]
          : [
              ["Loop", "提高首球触发频次，不等同于永久集中。"],
              ["Capacitor", "增加球位上限，单球效率不变。"],
            ],
      Glacier: [
        ["ColdSnap", "少一枚冰球且无即时格挡，但自带前期伤害。"],
        ["Chill", "群体战零费铺多枚冰球，但消耗且无直接格挡。"],
        ["ReinforcedBody", "按费用直接换高盾，不产充能球。"],
      ],
      Coolheaded: [
        ["Skim", "抽牌量更高，但不生成冰霜球。"],
        ["CompileDriver", "多球种时高效抽牌并补伤，不产冰球。"],
      ],
      ColdSnap: [
        ["Chill", "零费铺冰球，适合多怪战但缺伤害。"],
        ["Leap", "仅补单回合直接格挡，不产冰球。"],
      ],
      Darkness: [
        ["DoomAndGloom", "附带群体伤害并生成黑球，但费用更高。"],
      ],
      Loop: [
        ["Recursion", "保留黑球数值重新生成，无法每回合被动加速。"],
        ["Capacitor", "扩大球位防挤掉黑球，不加速成长。"],
      ],
      Dualcast: [
        ["MultiCast", "可多次激发黑球爆发更高，但耗费 X 能量。"],
        ["Recursion", "仅激发一次但保留黑球成长数值。"],
      ],
      Claw: [
        ["BeamCell", "零费易伤有即时收益，但自身伤害不成长。"],
        ["FTL", "零费直伤加条件抽牌，前期伤害高但无成长性。"],
      ],
      AllForOne: [
        ["Scrape", "一费检索多张零费牌，但会弃掉高费牌。"],
        ["Hologram", "定向捞回单张关键零费牌，吞吐量小于万物一心。"],
      ],
      Hologram:
        h === 2
          ? [
              ["Seek", "直接从抽牌堆检索关键牌，无法回收弃牌堆。"],
              ["Rebound", "将下张打出牌置顶复用，不如全息灵活。"],
            ]
          : [
              ["Reboot", "刷新手牌与抽牌堆，无法定向选回弃牌。"],
              ["Skim", "加快牌库循环速度，无法指定捞回单卡。"],
            ],
      Storm: [
        ["Electrodynamics", "直接铺闪电并转群体伤害，不依赖能力连打。"],
        ["StaticDischarge", "受击触发闪电球，被动度更高。"],
      ],
      BallLightning: [
        ["Zap", "只产闪电球，缺少立即攻击伤害。"],
        ["Tempest", "一次性倾泻能量铺闪电，但会消耗。"],
      ],
      EchoForm: [
        ["Amplify", "低费复制下一张能力牌，但无法每回合泛用双打。"],
        ["Loop", "低费稳定放大首球收益，曲线更平滑。"],
      ],

      // Watcher (StS 1)
      Rushdown: [
        ["EmptyMind", "退出姿态时抽牌，无法在进怒瞬间循环抽2。"],
        ["WheelKick", "高伤附带抽2，但费用偏高无法形成零费循环。"],
      ],
      InnerPeace: [
        ["FearNoEvil", "需敌人意图攻击才能进平静，无法主动过牌。"],
        ["Tranquility", "保留进平静过渡顺手，但消耗后不可循环。"],
        ["Meditate", "稳定进平静并保留关键牌，但会直接结束回合。"],
      ],
      Eruption: [
        ["Tantrum", "一费多段进怒且洗回抽牌堆，上限极高但非初始自带。"],
        ["Indignation", "一费进怒或挂全体易伤，无直接攻击伤害。"],
        ["Crescendo", "零费保留进怒，但消耗后无法反复使用。"],
      ],
      MentalFortress: [
        ["TalkToTheHand", "依赖攻击带标记的目标给甲，换姿本身不给格挡。"],
        ["LikeWater", "回合结束处于平静稳定给甲，不吃高频换姿。"],
        ["Halt", "愤怒下零费高格挡，非持续能力。"],
      ],
      TalkToTheHand: [
        ["Wallop", "愤怒下打高伤直接换大盾，但费用较高。"],
        ["WaveOfTheHand", "群体挂虚弱降低战损，不直接提供格挡。"],
      ],
      Scrawl: [
        ["EmptyMind", "退出姿态补牌，吞吐量小于潦草急就。"],
        ["Sanctity", "补甲并条件抽2，泛用性略逊。"],
      ],
      Worship: [
        ["Pray", "真言量略低，换来一张后续过牌洞见。"],
        ["Blasphemy", "单张直接进神格爆发斩杀，但必须当回合结束战斗。"],
      ],
      Prostrate: [
        ["Worship", "一次获得更多真言，但需两费且无格挡。"],
        ["Pray", "一费给真言加洞见，同样缺少即时格挡。"],
      ],
      Devotion: [
        ["Worship", "一次补五点真言，没有跨回合自动成长。"],
        ["Pray", "每轮主动补真言与抽牌，启动更快。"],
      ],
      Brilliance: [
        ["Ragnarok", "神格下多段爆发极高，但三费偏卡手。"],
        ["Wallop", "神格下伤害与格挡双丰收，总伤害略低。"],
        ["EmptyFist", "低费扎实输出并可退出姿态。"],
      ],
      Tantrum: [
        ["Eruption", "升级后一费进怒，段数少且不洗回抽牌堆。"],
        ["SimmeringFury", "下回合自动进怒加抽牌，节奏延迟一轮。"],
      ],
      FearNoEvil: [
        ["InnerPeace", "稳定进平静或过牌，但缺少直接伤害。"],
        ["Tranquility", "保留随时进平静，消耗后不可复用。"],
      ],
      FlurryOfBlows: [
        ["Weave", "需配合预见回收而非姿态切换，思路不同。"],
        ["EmptyFist", "输出扎实并退姿态，无法自动回手。"],
      ],
      Wallop: [
        ["Protect", "稳定保留与高额格挡，但无伤害输出。"],
        ["ThirdEye", "低费格挡兼预见滤牌，盾量略低。"],
      ],

      // Regent (StS 2)
      Furnace: [
        ["RefineBlade", "立即铸造并准备回能，缺失每轮自动铸造。"],
        ["Arsenal", "走无色/武器库增益路线，无法直接铸造君王之剑。"],
      ],
      Bulwark: [
        ["RefineBlade", "铸造并准备下回合能量，但没有本轮格挡。"],
        ["CloakOfStars", "低费补格挡，但不推进铸造进度。"],
      ],
      SummonForth: [
        ["RefineBlade", "只补铸造，无法把君王之剑召回手中。"],
        ["CosmicIndifference", "可辅助调整手牌与过牌，不直接取剑。"],
      ],
      RefineBlade: [
        ["WroughtInWar", "兼顾攻击与铸造，但缺少下回合额外能量。"],
      ],
      WroughtInWar: [
        ["GatherLight", "改为防守产星，不再铸造或打伤害。"],
        ["CelestialMight", "纯前期输出过渡，不提供铸造。"],
      ],
      Parry: [
        ["ParticleWall", "立刻用星换防御，无法让挥剑同时架盾。"],
        ["CloakOfStars", "稳定防御过渡，无联动增益。"],
      ],
      Venerate: [
        ["GatherLight", "产星略少，但换取即刻格挡稳血线。"],
        ["Glow", "产星并抽牌，单次产星量较低但更润滑。"],
      ],
      Radiate: [
        ["BlackHole", "改为每次星辰变动触发伤害，需预先打出能力。"],
        ["AstralPulse", "固定群伤不吃同回合产星次数，消耗星辰。"],
      ],
      GatherLight: [
        ["CloakOfStars", "纯防御过渡，不提供星辰产出。"],
        ["Glow", "产星并过牌，缺少即时格挡。"],
      ],
      Genesis: [
        ["ShiningStrike", "每次需主动攻击产星，置顶可能影响下一抽。"],
        ["ChildOfTheStars", "花星换格挡偏防守，无法自动产星。"],
      ],

      // Necrobinder (StS 2)
      Haunt: [
        ["SoulStorm", "一次性消耗堆灵魂爆发，失去逐张抽灵魂触发。"],
        ["DevourLife", "偏向灵魂与生命/召唤联动，直接伤害较慢。"],
      ],
      CaptureSpirit: [
        ["Reave", "攻击同时生成灵魂，更适合前期抢节奏。"],
        ["GraveWarden", "防御并生成灵魂，输出略弱。"],
      ],
      GraveWarden: [
        ["Reave", "仍可造灵魂，但放弃格挡。"],
        ["Defy", "纯防守过渡，不生成灵魂。"],
      ],
      SoulStorm: [
        ["DeathMarch", "同样吃抽牌/回合运作打伤害，但不吃灵魂消耗堆。"],
        ["BansheesCry", "群体输出终结，不依赖灵魂堆叠。"],
      ],
      Countdown: [
        ["NegativePulse", "即时全体灾厄并补格挡，没有每回合自动叠层。"],
        ["Deathbringer", "群挂灾厄与虚弱，非持续能力。"],
      ],
      NoEscape: [
        ["Deathbringer", "大面积补灾厄与虚弱，单体爆发弱于无处可逃。"],
        ["BlightStrike", "低费直伤加灾厄，爆发倍数较低。"],
      ],
      NegativePulse: [
        ["Deathbringer", "能施加全体灾厄和虚弱，但没有即刻格挡。"],
        ["Shroud", "偏向灾厄防线，缺少直接叠灾厄手段。"],
      ],
      TimesUp: [
        ["DeathMarch", "稳定单体伤害终结，不按当前灾厄结算。"],
      ],
      Calcify: [
        ["Spur", "直接强化奥斯提血量/战力，非永久指令加伤。"],
        ["BoneShards", "直接消耗奥斯提打群体爆发，风险更高。"],
      ],
      Bodyguard: [
        ["Afterlife", "能召唤但打出后消耗，长战不能反复保护。"],
        ["PullAggro", "兼具召唤与防御，但费用节奏不同。"],
      ],
      Fetch: [
        ["Cleanse", "辅助过牌与节奏，无法触发奥斯提攻击。"],
      ],
      Dirge: [
        ["CaptureSpirit", "低费稳定造灵魂，不带召唤效果。"],
        ["PullAggro", "稳定补充召唤与格挡，不产灵魂。"],
      ],
    };

    const functions: Record<string, number> = {};
    const byRole = [
      "",
      "HeavyBlade SwordBoomerang BodySlam FiendFire Dropkick Whirlwind TwinStrike Uppercut BladeDance Catalyst Finisher Claw AllForOne Radiate SoulStorm TimesUp Unleash Rattle Brilliance FlurryOfBlows",
      "Footwork ShrugItOff TrueGrit SecondWind FlameBarrier Impervious Disarm Defend Backflip LegSweep Blur DodgeAndRoll PiercingWail Deflect CloakAndDagger Glacier ColdSnap BootSequence ChargeBattery Leap ThirdEye Halt Protect TalkToTheHand Wallop MentalFortress GraveWarden Bodyguard PullAggro Bulwark Glitterstream GatherLight ParticleWall Shroud Defy NegativePulse",
      "PommelStrike BattleTrance BurningPact DarkEmbrace Acrobatics Reflex Prepared CalculatedGamble Coolheaded Skim Scrape Seek CutThroughFate Scrawl EmptyMind Prophesize Glow Fetch",
      "Offering Bloodletting Adrenaline Tactician Turbo DoubleEnergy Invoke Venerate RoyalGamble",
      "Bash Headbutt Hologram Loop Capacitor Defragment Rushdown InnerPeace Vault Shockwave Tranquility SummonForth SeekingEdge Calcify Spur",
    ];
    byRole.forEach((ids, i) => ids.split(" ").forEach((id) => (functions[id] = i)));

    const mainIds = new Set(
      (core + " " + ideal).split(" ").map((x) => x.split(/[+*]/)[0]),
    );
    const usedAlts = new Set<string>();

    for (const [i, group] of [core, ideal, choices, early].entries()) {
      for (const token of group.split(" ")) {
        const [id, n] = token.replace("+", "").split("*");
        const existing = slots.find((s) => s.id === id);
        if (existing) {
          if (i <= 1) {
            existing.count += Number(n) || 1;
            existing.max = Math.max(existing.max, existing.count);
          }
          continue;
        }
        const amount = Number(n) || 1;
        const source = h < 4 ? legacy[h + id] : two[id as keyof typeof two];
        if (!source || source.pool !== poolKey)
          throw Error("错误卡池 " + h + " / " + id);
        const role =
          roles[
            i === 0
              ? 0
              : i === 3
                ? 6
                : id.startsWith("Defend")
                  ? 2
                  : (functions[id] ?? (source.type === "Attack" ? 1 : 5))
          ];
        const tier = (["核心", "优质", "替代", "过渡"] as const)[i];
        const optional = i >= 2;
        const weight =
          i === 0
            ? 24
            : i === 1
              ? role === roles[2] || role === roles[3]
                ? 12
                : 8
              : 0;

        const alternatives: DeckSlot["alternatives"] = [];
        if (!optional && swaps[id]) {
          for (const [altId, gap] of swaps[id]) {
            if (alternatives.length >= 2) break;
            if (
              altId === id ||
              mainIds.has(altId) ||
              usedAlts.has(altId) ||
              !inPool(altId)
            )
              continue;
            usedAlts.add(altId);
            alternatives.push({
              id: altId,
              quality:
                altId.startsWith("Defend") || altId.startsWith("Strike")
                  ? 0.35
                  : 0.6,
              gap,
            });
          }
        }

        slots.push({
          id,
          role,
          tier,
          upgraded: token.includes("+"),
          count: optional ? 0 : amount,
          min: i === 0 ? amount : 0,
          max: id.startsWith("Defend")
            ? amount
            : amount > 1
              ? amount + 1
              : i === 3
                ? amount
                : source.type === "Power" ||
                    [
                      "Bash",
                      "Dualcast",
                      "Zap",
                      "Adrenaline",
                      "Offering",
                      "EchoForm",
                      "Vault",
                      "Scrawl",
                      "CalculatedGamble",
                      "LimitBreak",
                      "Catalyst",
                      "Rushdown",
                      "Eruption",
                    ].includes(id)
                  ? 1
                  : 2,
          weight,
          alternatives,
        });
      }
    }

    for (const slot of [...slots]) {
      for (const a of slot.alternatives) {
        if (slots.some((x) => x.id === a.id)) continue;
        slots.push({
          id: a.id,
          role: slot.role,
          count: 0,
          min: 0,
          max: 1,
          tier: "替代",
          weight: 0,
          upgraded: false,
          alternatives: [],
        });
      }
    }

    const size = slots.reduce((sum, s) => sum + s.count, 0);
    const [low, high] = bounds.split("-").map(Number);
    const range: [number, number] = [Math.min(low, size), Math.max(high, size)];
    const stages = [first, second, third];

    return {
      name,
      rank,
      plan,
      slots,
      condition,
      stages,
      size,
      range,
      relic: {
        version: h < 4 ? 1 : 2,
        name: archetypeRelics[h]?.[index] || "按实战遗物灵活调整",
      },
    };
  }),
);
