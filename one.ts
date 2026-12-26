import type { Card } from "./model";

export const legacy: Record<string, Card & { pool: string }> = {};

const sets = [
  // 0: 铁甲战士 Ironclad (75 cards: 3 Basic + 20 Common + 36 Uncommon + 16 Rare)
  `Bash 痛击 2初攻 伤害8→10，易伤2→3
Anger 愤怒 0白攻 伤害6→8，将一张复制品加入弃牌堆
Armaments 武装 1白技 格挡5，本场战斗升级手牌1张，升级全手牌升级
BodySlam 全身撞击 1白攻 造成等于当前格挡的伤害，升级减费
Clash 交锋 0白攻 手牌全为攻击牌时才能打出，伤害14→18
Cleave 顺劈斩 1白攻 全体伤害8→11
Clothesline 金刚臂 2白攻 伤害12→14，虚弱2→3
Flex 活动肌肉 0白技 本回合力量2→4，回合结束失去等量力量
Havoc 破灭 1白技 打出抽牌堆顶一张牌并将其消耗，升级减费
Headbutt 头槌 1白攻 伤害9→12，将弃牌堆一张牌放到抽牌堆顶
HeavyBlade 重刃 2白攻 伤害14，力量加成倍率3→5
IronWave 铁斩波 1白攻 格挡5→7，伤害5→7
PerfectedStrike 完美打击 2白攻 伤害6，牌组每有一张含“打击”的牌额外造成2→3点伤害
PommelStrike 剑柄打击 1白攻 伤害9→10，抽1→2
ShrugItOff 耸肩无视 1白技 格挡8→11，抽1
SwordBoomerang 飞剑回旋镖 1白攻 随机造成3点伤害，次数3→4
Thunderclap 闪电霹雳 1白攻 全体伤害4→7，全体易伤1
TrueGrit 坚毅 1白技 格挡7→9，随机消耗一张手牌，升级可选消耗
TwinStrike 双重打击 1白攻 造成5→7点伤害两次
Warcry 战吼 0白技 抽1→2，将一张手牌放到抽牌堆顶，消耗
WildStrike 狂野打击 1白攻 伤害12→17，向抽牌堆洗入一张伤口
BattleTrance 战斗专注 0蓝技 抽3→4，本回合不能再抽牌
BloodForBlood 血债血偿 4蓝攻 伤害18→22，本战每次失去生命减1费，升级减费
Bloodletting 放血 0蓝技 失去3生命，获得2→3能量
BurningPact 燃烧契约 1蓝技 消耗1张手牌，抽2→3
Carnage 残杀 2蓝攻 虚无，伤害20→28
Combust 自燃 1蓝能 回合结束失去1生命，全体伤害5→7
DarkEmbrace 黑暗之拥 2蓝能 每消耗一张牌抽1张，升级减费
Disarm 缴械 1蓝技 目标失去力量2→3，消耗
Dropkick 飞身踢 1蓝攻 伤害5→8，目标易伤则获得1能量并抽1
DualWield 双重存在 1蓝技 复制手牌中一张攻击或能力牌1→2张加入手牌
Entrench 巩固 2蓝技 当前格挡翻倍，升级减费
Evolve 进化 1蓝能 每抽到一张状态牌抽1→2张牌
FeelNoPain 无惧疼痛 1蓝能 每消耗一张牌获得格挡3→4
FireBreathing 吐火 1蓝能 每抽到状态或诅咒牌对全体造成6→10点伤害
FlameBarrier 火焰屏障 2蓝技 格挡12→16，本回合受攻击反伤4→6
GhostlyArmor 幽灵铠甲 1蓝技 虚无，格挡10→13
Hemokinesis 御血术 1蓝攻 失去2生命，伤害15→20
InfernalBlade 地狱之刃 1蓝技 加入一张随机攻击牌，本回合免费，消耗，升级减费
Inflame 燃烧 1蓝能 获得力量2→3
Intimidate 威吓 0蓝技 全体虚弱1→2，消耗
Metallicize 金属化 1蓝能 回合结束获得格挡3→4
PowerThrough 硬撑 1蓝技 向手牌加入2张伤口，获得格挡15→20
Pummel 连续拳 1蓝攻 伤害2，次数4→5，消耗
Rage 狂怒 0蓝技 本回合每打出一张攻击牌获得格挡3→5
Rampage 暴走 1蓝攻 伤害8，本战每次打出伤害增加5→8
RecklessCharge 鲁莽冲锋 0蓝攻 伤害7→10，向抽牌堆洗入一张晕眩
Rupture 撕裂 1蓝能 每当卡牌导致失去生命，获得力量1→2
SearingBlow 灼热攻击 2蓝攻 伤害12→16，可无限次升级
SecondWind 重振精神 1蓝技 消耗手牌所有非攻击牌，每张获得格挡5→7
SeeingRed 盛怒 1蓝技 获得2能量，消耗，升级减费
Sentinel 哨卫 1蓝技 格挡5→8，被消耗时获得2→3能量
SeverSoul 断魂斩 2蓝攻 消耗手牌所有非攻击牌，伤害16→22
Shockwave 震荡波 2蓝技 全体虚弱与易伤各3→5，消耗
SpotWeakness 观察弱点 1蓝技 若目标意图攻击，获得力量3→4
Uppercut 上勾拳 2蓝攻 伤害13，虚弱和易伤各1→2
Whirlwind 旋风斩 X蓝攻 全体伤害5→8，重复X次
Barricade 壁垒 3金能 回合开始不再失去格挡，升级减费
Berserk 狂暴 0金能 获得易伤2→1，每回合开始获得1能量
Bludgeon 重锤 3金攻 伤害32→42
Brutality 残暴 0金能 回合开始失去1生命并抽1张牌，升级固有
Corruption 腐化 3金能 所有技能牌耗能变为0且打出后消耗，升级减费
DemonForm 恶魔形态 3金能 每回合开始获得力量2→3
DoubleTap 双发 1金技 本回合下1→2张攻击牌打出两次
Exhume 发掘 1金技 从消耗堆选择一张牌加入手牌，消耗，升级减费
Feed 狂宴 1金攻 伤害10→12，斩杀非爪牙敌人时最大生命增加3→4，消耗
FiendFire 恶魔之焰 2金攻 消耗所有手牌，每张造成伤害7→10，消耗
Immolate 祭献 2金攻 全体伤害21→28，向弃牌堆加入一张灼伤
Impervious 岿然不动 2金技 格挡30→40，消耗
Juggernaut 势不可挡 2金能 每当获得格挡时，对随机敌人造成伤害5→7
LimitBreak 突破极限 1金技 当前力量翻倍，升级移除消耗
Offering 祭品 0金技 失去6生命，获得2能量，抽3→5，消耗
Reaper 死神镰刀 2金攻 全体伤害4→5，按未被格挡伤害回复生命，消耗`,

  // 1: 静默猎手 Silent (75 cards: 4 Basic + 19 Common + 33 Uncommon + 19 Rare)
  `Neutralize 中和 0初攻 伤害3→4，虚弱1→2
Survivor 生存者 1初技 格挡8→11，弃1
Acrobatics 杂技 1白技 抽3→4，弃1
Backflip 后空翻 1白技 格挡5→8，抽2
Bane 灾祸 1白攻 伤害7→10，若目标中毒再造成一次相同伤害
BladeDance 刀刃之舞 1白技 向手牌加入小刀3→4
CloakAndDagger 斗篷与匕首 1白技 格挡6，向手牌加入小刀1→2
DaggerSpray 匕首雨 1白攻 全体伤害4→6，重复两次
DaggerThrow 投掷匕首 1白攻 伤害9→12，抽1弃1
DeadlyPoison 致命毒药 1白技 给予中毒5→7
Deflect 偏折 0白技 格挡4→7
DodgeAndRoll 闪躲翻滚 1白技 本回合与下回合各获得格挡4→6
FlyingKnee 飞膝 1白攻 伤害8→11，下回合多1能量
Outmaneuver 声东击西 1白技 下回合获得2→3能量
PiercingWail 尖啸 1白技 本回合全体敌人力量减6→8，消耗
PoisonedStab 涂毒刺击 1白攻 伤害6→8，中毒3→4
Prepared 早有准备 0白技 抽1→2，弃1→2
QuickSlash 迅捷斩 1白攻 伤害8→12，抽1
Slice 切割 0白攻 伤害6→9
SneakyStrike 隐秘打击 2白攻 伤害12→16，若本回合弃过牌获得2能量
SuckerPunch 偷袭 1白攻 伤害7→9，虚弱1→2
Accuracy 精准 1蓝能 小刀伤害增加4→6
AllOutAttack 全力攻击 1蓝攻 全体伤害10→14，随机弃1张手牌
Backstab 背刺 0蓝攻 固有，伤害11→15，消耗
Blur 残影 1蓝技 格挡5→8，下回合开始不失去格挡
BouncingFlask 弹跳药瓶 2蓝技 随机施加3层中毒，次数3→4
CalculatedGamble 计算下注 0蓝技 弃掉所有手牌再抽等量牌，升级移除消耗
Caltrops 铁蒺藜 1蓝能 每次受到攻击时对攻击者反伤3→5
Catalyst 催化剂 1蓝技 目标中毒翻2→3倍，消耗
Choke 勒脖 2蓝攻 伤害12，本回合每打出一张牌目标失去3→5生命
Concentrate 专注 0蓝技 弃3→2张手牌，获得2能量
CripplingCloud 致残毒云 2蓝技 全体中毒4→7并虚弱2，消耗
Dash 冲刺 2蓝攻 格挡10→13，伤害10→13
Distraction 声东击西计 1蓝技 加入一张随机技能牌，本回合免费，消耗，升级减费
EndlessAgony 无尽苦痛 0蓝攻 抽到此牌时复制一张加入手牌，伤害4→6，消耗
EscapePlan 逃脱计划 0蓝技 抽1，若抽到技能牌获得格挡3→5
Eviscerate 内脏切除 3蓝攻 伤害7→9三次，本回合每弃1张牌减1费
Expertise 独门技术 1蓝技 抽牌直至手牌达到6→7张
Finisher 终结技 1蓝攻 本回合每打出过一次攻击，造成伤害6→8一次
Flechettes 飞镖 1蓝攻 手牌中每有一张技能牌，造成伤害4→6一次
Footwork 灵动步法 1蓝能 获得敏捷2→3
HeelHook 脚跟勾 1蓝攻 伤害5→8，若目标虚弱则获得1能量并抽1
InfiniteBlades 无限刀刃 1蓝能 每回合开始加入1把小刀，升级固有
LegSweep 扫腿 2蓝技 格挡11→14，虚弱2→3
MasterfulStab 精湛刺击 0蓝攻 伤害12→16，本战每失去生命1次费用加1
NoxiousFumes 毒雾 1蓝能 每回合开始全体中毒2→3
Predator 猎杀者 2蓝攻 伤害15→20，下回合多抽2张
Reflex 本能反应 -蓝技 不能被打出，被弃掉时抽2→3张牌
RiddleWithHoles 弹孔满身 2蓝攻 伤害3→4五次
Setup 部署 1蓝技 将一张手牌放到抽牌堆顶并使其下一次打出免费，升级减费
Skewer 串刺 X蓝攻 伤害7→10，重复X次
Tactician 战术大师 -蓝技 不能被打出，被弃掉时获得1→2能量
Terror 恐怖 1蓝技 给予99层易伤，消耗，升级减费
WellLaidPlans 计划妥当 1蓝能 回合结束最多保留1→2张手牌
AThousandCuts 凌迟 2金能 每打出一张牌对全体造成伤害1→2
Adrenaline 肾上腺素 0金技 获得1→2能量，抽2，消耗
Afterimage 余像 1金能 每打出一张牌获得1点格挡，升级固有
Alchemize 炼制药水 1金技 获得一瓶随机药水，消耗，升级减费
BulletTime 子弹时间 3金技 本回合不能再抽牌，本回合手牌耗能变为0，升级减费
Burst 爆发 1金技 本回合下1→2张技能牌打出两次
CorpseExplosion 尸爆术 2金技 中毒6→9，目标死亡时对全体造成等于其最大生命的伤害
DieDieDie 死吧死吧死吧 1金攻 全体伤害13→17，消耗
Doppelganger 幻影 X金技 下回合多抽X→X+1张并多获得X→X+1能量，消耗
Envenom 涂毒 2金能 每次造成未被格挡的攻击伤害施加1中毒，升级减费
GlassKnife 玻璃刀 1金攻 伤害8→12两次，本战每次打出伤害减2
GrandFinale 华丽收场 0金攻 抽牌堆为空时才能打出，全体伤害50→60
Malaise 萎靡 X金技 目标失去X→X+1力量并获得X→X+1虚弱，消耗
Nightmare 梦魇 3金技 选择一张手牌，下回合将3张复制加入手牌，消耗，升级减费
PhantasmalKiller 幻影杀手 1金技 下回合所有攻击伤害翻倍，升级减费
StormOfSteel 钢铁风暴 1金技 弃掉所有手牌，每张加入一张小刀（升级为小刀+）
ToolsOfTheTrade 必备工具 1金能 每回合开始抽1弃1，升级减费
Unload 倾泻 1金攻 伤害14→18，弃掉手牌中所有非攻击牌
WraithForm 幽魂形态 3金能 获得2→3层无实体，每回合结束失去1敏捷`,

  // 2: 故障机器人 Defect (75 cards: 4 Basic + 18 Common + 36 Uncommon + 17 Rare)
  `Zap 电击 1初技 生成1个闪电充能球，升级减费
Dualcast 双重释放 1初技 激发最右侧充能球两次，升级减费
BallLightning 球状闪电 1白攻 伤害7→10，生成1个闪电充能球
Barrage 弹幕 1白攻 每个充能球造成伤害4→6
BeamCell 光束射线 0白攻 伤害3→4，易伤1→2
ChargeBattery 充电 1白技 格挡7→10，下回合多1能量
Claw 爪击 0白攻 伤害3→5，本战所有爪击伤害增加2
ColdSnap 寒流 1白攻 伤害6→9，生成1个冰霜充能球
CompileDriver 编译冲击 1白攻 伤害7→10，每种不同充能球抽1张牌
Coolheaded 冷静头脑 1白技 生成1个冰霜充能球，抽1→2
GoForTheEyes 眼部攻击 0白攻 伤害3→4，目标意图攻击时虚弱1→2
Hologram 全息影像 1白技 格挡3→5，从弃牌堆选一张加入手牌，升级移除消耗
Leap 飞跃 1白技 格挡9→12
Rebound 弹回 1白攻 伤害9→12，本回合下一张打出的牌放到抽牌堆顶
Recursion 递归 1白技 激发最右侧充能球并重新生成该球，升级减费
Stack 堆栈 1白技 获得等于弃牌堆牌数（升级额外+3）的格挡
SteamBarrier 蒸汽屏障 0白技 格挡6→8，本战每次打出格挡减1
Streamline 精简 2白攻 伤害15→20，本战每次打出耗能减1
SweepingBeam 扫荡射线 1白攻 全体伤害6→9，抽1
Turbo 超频能量 0白技 获得2→3能量，向弃牌堆加入一张虚空
Aggregate 汇集 1蓝技 抽牌堆每有4→3张牌获得1能量
AutoShields 自动护盾 1蓝技 若当前无格挡，获得格挡11→15
Blizzard 暴风雪 1蓝攻 本战每生成过1个冰霜球，对全体造成伤害2→3
BootSequence 启动流程 0蓝技 固有，格挡10→13，消耗
Bullseye 靶心 1蓝攻 伤害8→11，锁定2→3
Capacitor 扩容 1蓝能 增加2→3个充能球栏位
Chaos 混沌 1蓝技 生成1→2个随机充能球
Chill 冰寒 0蓝技 场上有多少敌人就生成多少冰霜球，消耗，升级固有
Consume 耗尽 2蓝技 获得2→3点集中，减少1个充能球栏位
Darkness 漆黑 1蓝技 生成1个黑暗充能球，升级后触发所有黑暗球被动
Defragment 碎片整理 1蓝能 获得集中1→2
DoomAndGloom 厄运与阴霾 2蓝攻 全体伤害10→14，生成1个黑暗充能球
DoubleEnergy 双倍能量 1蓝技 当前能量翻倍，消耗，升级减费
Equilibrium 平衡 2蓝技 格挡13→16，本回合保留所有手牌
FTL 超光速 0蓝攻 伤害5→6，若本回合打出牌数少于3→4张则抽1
ForceField 力场 4蓝技 格挡12→16，本战每打出过1张能力牌减1费
Fusion 核聚变 2蓝技 生成1个等离子充能球，升级减费
GeneticAlgorithm 遗传算法 1蓝技 格挡1，本局每次打出永久增加2→3点格挡，消耗
Glacier 冰川 2蓝技 格挡7→10，生成2个冰霜充能球
Heatsinks 散热片 1蓝能 每打出一张能力牌抽1→2张牌
HelloWorld 你好世界 1蓝能 每回合开始加入一张随机普通牌，升级固有
Loop 循环 1蓝能 每回合开始触发最右侧充能球被动1→2次
Melter 熔化 1蓝攻 移除目标全部格挡，伤害10→14
Overclock 超频 0蓝技 抽2→3张牌，向弃牌堆加入一张灼伤
Recycle 回收 1蓝技 消耗一张手牌，获得等于其耗能的能量，升级减费
ReinforcedBody 强化机身 X蓝技 获得格挡7→9，重复X次
Reprogram 重编程 1蓝技 失去1→2集中，获得1→2力量与1→2敏捷
RipAndTear 撕裂抓击 1蓝攻 随机造成伤害7→9两次
Scrape 刮削 1蓝攻 伤害7→10，抽4→5，弃掉抽到的非零费牌
SelfRepair 自我修复 1蓝能 战斗结束回复7→10点生命
Skim 快速检索 1蓝技 抽3→4
StaticDischarge 静电释放 1蓝能 每次受到未被格挡攻击伤害时生成1→2个闪电球
Storm 风暴 1蓝能 每打出一张能力牌生成1个闪电球，升级固有
Sunder 裂解 3蓝攻 伤害24→32，若斩杀目标获得3能量
Tempest 暴风雨 X蓝技 生成X→X+1个闪电充能球，消耗
WhiteNoise 白噪声 1蓝技 加入一张随机能力牌，本回合免费，消耗，升级减费
AllForOne 万物一心 2金攻 伤害10→14，将弃牌堆所有0费牌放回手牌
Amplify 增幅 1金技 本回合下1→2张能力牌打出两次
BiasedCognition 偏差认知 1金能 获得集中4→5，此后每回合开始失去1集中
Buffer 缓冲 2金能 阻止下1→2次生命值损失
CoreSurge 核心电涌 1金攻 伤害11→15，获得1层人工制品，消耗
CreativeAI 创造性AI 3金能 每回合开始加入一张随机能力牌，升级减费
EchoForm 回响形态 3金能 每回合第一张打出的牌生效两次，升级移除虚无
Electrodynamics 电动力学 2金能 闪电充能球攻击全体，生成2→3个闪电球
Fission 核裂变 0金技 移除（升级改为激发）所有充能球，每个回1能抽1，消耗
Hyperbeam 超能光束 2金攻 全体伤害26→34，失去3点集中
MachineLearning 机器学习 1金能 每回合开始多抽1张牌，升级固有
MeteorStrike 陨石打击 5金攻 伤害24→30，生成3个等离子充能球
MultiCast 多重释放 X金技 激发最右侧充能球X→X+1次
Rainbow 彩虹 2金技 依次生成闪电、冰霜、黑暗各1个，升级移除消耗
Reboot 重启 0金技 洗回手牌与弃牌堆再抽4→6张，消耗
Seek 搜寻 0金技 从抽牌堆选择1→2张牌加入手牌，消耗
ThunderStrike 雷霆打击 3金攻 本战每生成过1个闪电球，随机造成伤害7→9一次`,

  // 3: 观者 Watcher (75 cards: 4 Basic + 19 Common + 35 Uncommon + 17 Rare)
  `Eruption 暴怒 2初攻 伤害9，进入愤怒姿态，升级减费
Vigilance 警惕 2初技 格挡8→12，进入平静姿态
BowlingBash 保龄重击 1白攻 场上每有一名敌人，造成伤害7→10一次
Consecrate 祝圣 0白攻 全体伤害5→8
Crescendo 渐强 1白技 保留，进入愤怒姿态，消耗，升级减费
CrushJoints 碾压关节 1白攻 伤害8→10，若上一张打出技能牌则易伤1→2
CutThroughFate 斩破命运 1白攻 伤害7→9，预见2→3，抽1
EmptyBody 虚无之躯 1白技 格挡7→10，退出姿态
EmptyFist 化拳为空 1白攻 伤害9→14，退出姿态
Evaluate 评估 1白技 格挡6→10，将一张洞见洗入抽牌堆
FlurryOfBlows 疾风连击 0白攻 伤害4→6，每次切换姿态从弃牌堆回到手牌
FlyingSleeves 拂袖 1白攻 保留，伤害4→6两次
FollowUp 追击 0白攻 伤害7→11，若上一张打出攻击牌则获得1能量
Halt 停顿 0白技 格挡3→4，处于愤怒姿态时额外获得6→9格挡
JustLucky 侥幸 0白攻 预见1→2，格挡2→3，伤害3→4
PressurePoints 点穴 1白技 给予8→11层印记，所有带印记敌人失去等同印记的生命
Prostrate 五体投地 0白技 获得真言2→3，格挡4
Protect 护身 2白技 保留，格挡12→16
SashWhip 抽打 1白攻 伤害8→10，若上一张打出攻击牌则虚弱1→2
ThirdEye 天眼 1白技 格挡7→9，预见3→5
Tranquility 宁静 1白技 保留，进入平静姿态，消耗，升级减费
BattleHymn 战歌 1蓝能 每回合开始向手牌加入一张惩恶，升级固有
CarveReality 刻划现实 1蓝攻 伤害6→10，向手牌加入一张惩恶
Collect 收集 X蓝技 接下来X→X+1回合开始获得一张奇迹+，消耗
Conclude 结末 1蓝攻 全体伤害12→16，结束当前回合
DeceiveReality 欺瞒现实 1蓝技 格挡4→7，向手牌加入一张安全
EmptyMind 空明 1蓝技 抽2→3，退出姿态
Fasting 斋戒 2蓝能 获得3→4力量与3→4敏捷，每回合减少1能量
FearNoEvil 不惧妖邪 1蓝攻 伤害8→11，目标意图攻击则进入平静姿态
ForeignInfluence 异域影响 0蓝技 三选一加入其他职业攻击牌（升级本回合免费），消耗
Foresight 远见 1蓝能 每回合开始预见3→4
Indignation 义愤 1蓝技 若在愤怒姿态则全体易伤3→5，否则进入愤怒姿态
InnerPeace 内心宁静 1蓝技 若在平静姿态则抽3→4，否则进入平静姿态
LikeWater 如水 1蓝能 若回合结束处于平静姿态，获得格挡5→7
Meditate 冥想 1蓝技 从弃牌堆选1→2张牌保留，进入平静，结束回合
MentalFortress 精神堡垒 1蓝能 每次切换姿态获得格挡4→6
Nirvana 涅槃 1蓝能 每次预见获得格挡3→4
Perseverance 坚忍 1蓝技 保留，格挡5→7，每次被保留格挡增加2→3
Pray 祈祷 1蓝技 获得真言3→4，将一张洞见洗入抽牌堆
ReachHeaven 登天 2蓝攻 伤害10→15，将一张贯穿暴力洗入抽牌堆
Rushdown 猛虎下山 1蓝能 每次进入愤怒姿态抽2张牌，升级减费
Sanctity 圣洁 1蓝技 格挡6→9，若上一张打出技能牌则抽2
SandsOfTime 时光之沙 4蓝攻 保留，伤害20→26，每次被保留耗能减1
SignatureMove 招牌技 2蓝攻 手牌中唯一攻击牌时可打出，伤害30→40
SimmeringFury 沸腾怒火 1蓝技 下回合开始进入愤怒并多抽2→3张牌
Study 研习 2蓝能 回合结束将一张洞见洗入抽牌堆，升级减费
Swivel 旋转 2蓝技 格挡8→11，本回合下一张攻击牌免费
TalkToTheHand 以手拒之 1蓝攻 伤害5→7，目标每次受攻击使你获得格挡2→3，消耗
Tantrum 暴跳 1蓝攻 伤害3重复3→4次，进入愤怒姿态，洗回抽牌堆
Wallop 猛击 2蓝攻 伤害9→12，获得等于造成未被格挡伤害的格挡
WaveOfTheHand 挥手 1蓝技 本回合每获得格挡时对全体施加1→2虚弱
Weave 编织 0蓝攻 伤害4→6，每次预见从弃牌堆回到手牌
WheelKick 旋风踢 2蓝攻 伤害15→20，抽2
WindmillStrike 风车打击 2蓝攻 保留，伤害7→10，每次被保留伤害增加4→5
Worship 崇拜 2蓝技 获得真言5，升级保留
WreathOfFlame 火焰花环 1蓝技 下一张攻击牌伤害增加5→8
Alpha 阿尔法 1金技 将一张贝塔洗入抽牌堆，消耗，升级固有
Blasphemy 亵渎 1金技 进入神格姿态，下回合开始死亡，消耗，升级保留
Brilliance 光辉 1金攻 伤害12→16，附加本战获得的总真言数
ConjureBlade 召唤利刃 X金技 将一张X→X+1段攻击的驱逐者洗入抽牌堆，消耗
DeusExMachina 机械降神 -金技 不能被打出，抽到时加入2→3张奇迹并消耗自身
DevaForm 天人形态 3金能 每回合获得递增能量（初始1），升级移除虚无
Devotion 虔信 1金能 每回合开始获得真言2→3
Establishment 创立 1金能 每当一张牌被保留，本战耗能减1，升级固有
Judgment 审判 1金技 若目标生命不高于30→40，直接使其生命归零
LessonLearned 汲取教训 2金攻 伤害10→13，斩杀非爪牙敌人时永久升级牌组随机一张牌，消耗
MasterReality 掌控现实 1金能 战斗中临时生成的牌自动升级，升级减费
Omniscience 全知 4金技 从抽牌堆选一张牌打出两次并消耗，消耗，升级减费
Ragnarok 诸神黄昏 3金攻 随机造成5→6点伤害5→6次
Scrawl 潦草急就 1金技 抽牌直至手牌满10张，消耗，升级减费
SpiritShield 灵魂护盾 2金技 手牌中每有一张其他牌获得格挡3→4
Vault 瞒天过海 3金技 结束回合后再进行一次你的回合，消耗，升级减费
Wish 许愿 3金技 三选一：护甲3→4、力量3→4或金币25→30，消耗`,
];

const sharedSets: [string, string][] = [
  [
    "Colorless",
    `BandageUp 包扎 0蓝技 回复4→6点生命，消耗
Blind 致盲 0蓝技 给予（升级为全体）虚弱2
DarkShackles 黑暗镣铐 0蓝技 本回合目标力量减9→15，消耗
DeepBreath 深呼吸 0蓝技 将弃牌堆洗入抽牌堆，抽1→2
Discovery 发现 1蓝技 三选一加入随机牌且本回合免费，升级移除消耗
DramaticEntrance 闪亮登场 0蓝攻 固有，全体伤害8→12，消耗
Enlightenment 开悟 0蓝技 本回合（升级为本战）手牌耗能降至最多1
Finesse 灵巧 0蓝技 格挡2→4，抽1
FlashOfSteel 钢铁闪光 0蓝攻 伤害3→6，抽1
Forethought 预谋 0蓝技 将1张（升级为任意张）手牌放到抽牌堆底并免费一次
GoodInstincts 良好直觉 0蓝技 格挡6→9
Impatience 急躁 0蓝技 若手牌无攻击牌，抽2→3
JackOfAllTrades 万事通 0蓝技 加入1→2张随机无色牌，消耗
Madness 疯狂 1蓝技 随机使一张手牌本战耗能变为0，消耗，升级减费
MindBlast 心灵震爆 2蓝攻 固有，伤害等于抽牌堆牌数，升级减费
Panacea 灵丹妙药 0蓝技 获得1→2层人工制品，消耗
PanicButton 紧急按钮 0蓝技 格挡30→40，接下来2回合不能从卡牌获得格挡，消耗
Purity 纯化 0蓝技 消耗最多3→5张手牌，消耗
SwiftStrike 迅捷打击 0蓝攻 伤害7→10
Trip 绊倒 0蓝技 给予（升级为全体）易伤2
Apotheosis 神化 2金技 本场战斗升级你的所有卡牌，消耗，升级减费
Chrysalis 结茧 2金技 洗入3→5张本战0费随机技能牌，消耗
HandOfGreed 贪婪之手 2金攻 伤害20→25，斩杀非爪牙敌人获得20→25金币
Magnetism 磁力 2金能 每回合开始加入一张随机无色牌，升级减费
MasterOfStrategy 战略大师 0金技 抽3→4，消耗
Mayhem 混乱 2金能 每回合开始自动打出抽牌堆顶一张牌，升级减费
Metamorphosis 蜕变 2金技 洗入3→5张本战0费随机攻击牌，消耗
Panache 华丽 0金能 单回合每打出5张牌对全体造成伤害10→14
SadisticNature 施虐本性 0金能 每施加一次负面效果对目标造成伤害5→7
SecretTechnique 秘密技法 0金技 从抽牌堆选一张技能牌加入手牌，升级移除消耗
SecretWeapon 秘密武器 0金技 从抽牌堆选一张攻击牌加入手牌，升级移除消耗
TheBomb 炸弹 2金技 3回合后对全体造成伤害40→50
ThinkingAhead 未雨绸缪 0金技 抽2，将一张手牌放回抽牌堆顶，升级移除消耗
Transmutation 嬗变 X金技 加入X张本回合免费的无色牌（升级为已升级），消耗
Violence 暴力 0金技 从抽牌堆随机将3→4张攻击牌加入手牌，消耗`,
  ],
  [
    "Curse",
    `AscendersBane 进阶之灾 -初诅 不能被打出，虚无，无法从牌组移除
Clumsy 笨拙 -初诅 不能被打出，虚无
CurseOfTheBell 铃铛的诅咒 -初诅 不能被打出，无法从牌组移除
Doubt 疑虑 -初诅 不能被打出，回合结束仍在手牌则获得1虚弱
Injury 受伤 -初诅 不能被打出
Necronomicurse 死灵诅咒 -初诅 不能被打出，无法移除且被消耗时回到手牌
Normality 凡庸 -初诅 不能被打出，在手牌时本回合最多打出3张牌
Pain 疼痛 -初诅 不能被打出，在手牌时每打出一张其他牌失去1生命
Parasite 寄生 -初诅 不能被打出，移除时失去3点最大生命
Regret 悔恨 -初诅 不能被打出，回合结束按手牌数量失去生命
Shame 羞耻 -初诅 不能被打出，回合结束仍在手牌则获得1脆弱
Writhe 苦恼 -初诅 固有，不能被打出`,
  ],
  [
    "Status",
    `Burn 灼伤 -初状 不能被打出，回合结束仍在手牌则受到2点伤害
Dazed 晕眩 -初状 不能被打出，虚无
Slimed 黏液 1初状 消耗
Void 虚空 -初状 不能被打出，抽到时失去1能量，虚无
Wound 伤口 -初状 不能被打出`,
  ],
];

const SPECIAL_EN: Record<string, string> = {
  FTL: "FTL",
  CreativeAI: "Creative AI",
  AThousandCuts: "A Thousand Cuts",
  AllOutAttack: "All-Out Attack",
  AutoShields: "Auto-Shields",
  MultiCast: "Multi-Cast",
  DieDieDie: "Die Die Die",
  AscendersBane: "Ascender's Bane",
};

const EXHAUST_OR_ETHEREAL_REMOVED: Record<string, string> = {
  LimitBreak: "消耗",
  CalculatedGamble: "消耗",
  Hologram: "消耗",
  Rainbow: "消耗",
  Discovery: "消耗",
  SecretTechnique: "消耗",
  SecretWeapon: "消耗",
  ThinkingAhead: "消耗",
  EchoForm: "虚无",
  DevaForm: "虚无",
};

function parseCard(pool: string, line: string): Card & { pool: string } {
  const [id, cn, code, ...rest] = line.split(" ");
  const base = rest.join(" ");
  const initial = base.split("，升级")[0].replace(/，$/, "");
  const flag = EXHAUST_OR_ETHEREAL_REMOVED[id];
  const normal =
    initial
      .replace(/→(?:X\+1|\d+)/g, "")
      .replace(/（升级[^）]*）/g, "") + (flag ? "，" + flag : "");
  let improved = base
    .replace(/(?:X|\d+)→/g, "")
    .replace(/，升级(移除消耗|减费|移除虚无)/g, "")
    .replace("强化手牌一张，升级强化全部手牌", "强化全部手牌")
    .replace("本场战斗升级手牌1张，升级全手牌升级", "本场战斗升级所有手牌")
    .replace("随机消耗一张手牌，升级可选消耗", "选择并消耗一张手牌")
    .replace("，升级固有", "，固有")
    .replace("，升级保留", "，保留")
    .replace("（升级为小刀+）", "，小刀改为升级版")
    .replace("（升级额外+3）", "+3")
    .replace("移除（升级改为激发）", "激发")
    .replace("（升级本回合免费）", "，本回合免费")
    .replace("（升级为全体）", "全体")
    .replace("（升级为本战）", "本战")
    .replace("（升级为任意张）", "任意张")
    .replace("（升级为已升级）", "且为升级版");
  if (id === "Darkness") {
    improved = "生成1个黑暗充能球，并触发所有黑暗充能球被动";
  }
  const en =
    SPECIAL_EN[id] ||
    id.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
  const rarityMap: Record<string, string> = {
    初: "Basic",
    白: "Common",
    蓝: "Uncommon",
    金: "Rare",
  };
  const typeMap: Record<string, string> = {
    攻: "Attack",
    技: "Skill",
    能: "Power",
    诅: "Curse",
    状: "Status",
  };
  return {
    id,
    cn,
    en,
    pool,
    // Match two.json convention: -2 = X cost, -1 = Unplayable
    cost: code[0] === "X" ? -2 : code[0] === "-" ? -1 : +code[0],
    delta: base.includes("升级减费") ? -1 : 0,
    rarity: pool === "Curse" ? "Curse" : pool === "Status" ? "Status" : rarityMap[code[1]] || "Common",
    type: typeMap[code[2]] || "Skill",
    base: normal,
    plus: improved,
  };
}

sets.forEach((set, i) => {
  const pool = String(i);
  for (const line of [
    "Strike 打击 1初攻 伤害6→9",
    "Defend 防御 1初技 格挡5→8",
    ...set.trim().split("\n"),
  ]) {
    const card = parseCard(pool, line.trim());
    legacy[pool + card.id] = card;
  }
});

for (const [pool, block] of sharedSets) {
  for (const line of block.trim().split("\n")) {
    const card = parseCard(pool, line.trim());
    legacy[pool + card.id] = card;
  }
}
