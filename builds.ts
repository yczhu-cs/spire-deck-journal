// Each row is one independent route. Columns: minimum, remaining ideal,
// optional swaps, early picks, operating check, act 1 / 2 / 3, total range.
// Suffix *N sets the example count, + denotes a required upgrade in the engine.
export const builds = [
[
"Inflame LimitBreak HeavyBlade|SwordBoomerang ShrugItOff*2 PommelStrike*2 Offering BattleTrance FlameBarrier TrueGrit Disarm Headbutt Bash Defend*2|SpotWeakness DemonForm TwinStrike Uppercut BurningPact Impervious|Anger IronWave|先有常驻力量再翻倍。力量不足时只按基础伤害规划重刃，长战优先升级翻倍。|多段攻击配一张稳定加力|寻找翻倍和群防，精英前补虚弱|用头槌回收已升级的翻倍，力量遗物可替掉一张启动牌|15-23",
"Corruption DarkEmbrace FeelNoPain TrueGrit|FiendFire BurningPact*2 SecondWind ShrugItOff*3 Impervious Offering PommelStrike*2 Disarm Bash Defend*3|BattleTrance Headbutt FlameBarrier Shockwave|Anger IronWave|至少有四张可烧的技能且能在烧完前结束战斗。能力本身打出不算消耗。|先靠坚毅和防御技能控血|启动两种消耗收益，补主动烧牌|核算剩余技能能撑几轮，再决定腐化出手时机|17-29",
"Barricade Entrench BodySlam ShrugItOff*2|Impervious FlameBarrier*2 TrueGrit SecondWind Offering PommelStrike BattleTrance BurningPact BodySlam Defend*3|FeelNoPain Disarm Armaments Headbutt|IronWave Anger|至少有两次独立叠甲机会，先让格挡跨回合，再用巩固。费用紧时优先升级撞击。|先抓能同时攻防的牌，避免先拿两张撞击|补一次高格挡和壁垒启动费|格挡可持续保留后才加第二张巩固或撞击|15-24",
"Rupture Hemokinesis Bloodletting SwordBoomerang|Offering ShrugItOff*2 PommelStrike*2 HeavyBlade FlameBarrier Disarm BattleTrance TrueGrit Bash Defend*2|Inflame LimitBreak TwinStrike Impervious|Anger Headbutt|撕裂在场后，至少两种牌能主动失血。受敌人攻击不算，不能把卖血当防御。|先用御血术换战损优势|有两处失血来源再拿撕裂，补防守|无回复时减少放血，换固定力量与多段|16-23",
"Whirlwind Inflame Bloodletting|Flex Offering BattleTrance ShrugItOff*2 PommelStrike*2 Headbutt FlameBarrier Uppercut SwordBoomerang TrueGrit Defend*2|SpotWeakness HeavyBlade Shockwave LimitBreak|Anger TwinStrike|能在强化后留至少三费给旋风。单体战用多段补伤，不能每轮空防。|先升级旋风，未见旋风就拿双段|补能量与抽牌，保留单体易伤|有额外能量遗物时减一张自伤回能，优先压缩启动轮|14-22",
"Dropkick*2 Bash|TrueGrit*2 BurningPact*2 SecondWind ShrugItOff PommelStrike Offering Shockwave Defend|Uppercut Thunderclap BattleTrance Disarm|Anger Headbutt|先破人工制品再挂易伤。循环外的牌必须能留在手里或被烧掉，净能量与抽牌都不能为负。战斗专注会封抽，时间吞噬者会打断。|用痛击配第一张飞身踢，保留正常防御|找第二张飞身踢和可控消耗，不为删牌放弃生存|开循环前清状态并留两次攻击所需手位，必要时改多轮击杀|9-16"
],
[
"NoxiousFumes Catalyst BouncingFlask|DeadlyPoison Footwork Backflip*2 LegSweep PiercingWail*2 Acrobatics Adrenaline WellLaidPlans Blur Burst Neutralize Survivor Defend*3|DodgeAndRoll Deflect CalculatedGamble Afterimage|DaggerThrow DaggerSpray|单体能在两轮内叠起毒并保留催化剂。对多敌先处理随机分毒问题，毒雾启动慢。|先拿即时毒和匕首雨|补群毒、防御与保留，升级催化剂|爆发配催化终结，已有足量毒源就停抓|17-26",
"BladeDance*2 Accuracy|CloakAndDagger*2 Afterimage Finisher Backflip*2 Acrobatics Adrenaline Footwork PiercingWail LegSweep Neutralize Survivor Defend*2|InfiniteBlades Burst CalculatedGamble Deflect|DaggerThrow DaggerSpray|每轮能空出至少三个手位，先打小刀再继续造刀。面对荆棘先算反伤。|先拿刀刃之舞再拿精准|群战补尖啸，连打后用终结技收尾|有手里剑或苦无时优先补过牌，减少重复强化|15-24",
"Acrobatics+*2 Tactician+ Reflex+ CalculatedGamble+|Prepared*2 DaggerThrow Backflip Adrenaline Afterimage Neutralize Survivor|Deflect Footwork PiercingWail Blur|DaggerSpray CloakAndDagger|弃掉回能和过牌收益，计算下注必须升级才能重复。抽弃堆能抽空、每圈回费覆盖杂技且有输出才称无限，防止十张手牌上限卡住。|先拿投掷匕首与杂技，拒绝无弃牌口的收益牌|补过牌弃牌配对，优先升级计算下注|检查每圈伤害和防守，塞牌战改用短循环|10-17",
"Afterimage Footwork BladeDance Backflip|CloakAndDagger*2 Blur DodgeAndRoll Acrobatics*2 Adrenaline LegSweep Deflect PiercingWail Neutralize Survivor Defend*2|Accuracy Finisher Burst WellLaidPlans|DaggerThrow DaggerSpray|余像按出牌次数挡，敏捷强化牌面格挡。必须同时有低费连续动作和直接格挡。|用刀和斗篷应对小怪|余像配抽牌，敏捷配残影|输出不足转精准，格挡溢出就少拿一张防牌|16-25"
],
[
"Defragment Glacier Coolheaded ColdSnap|Defragment Capacitor Loop Coolheaded Hologram ChargeBattery BallLightning Dualcast Zap Skim BootSequence EchoForm Defend*2|BiasedCognition Seek Recursion Turbo|BeamCell Leap|能持续补冰且集中为正，至少有一个稳定伤害来源。球位不能多到填不满。|先拿寒流、冰川和球状闪电|补集中与冷静头脑，再考虑扩容|集中足够时增加激发频率，缺伤害留闪电|15-24",
"Darkness Loop Dualcast|Glacier*2 Coolheaded*2 ChargeBattery Hologram Defragment Skim Seek BootSequence Recursion ColdSnap Defend*2|DoubleEnergy Turbo EchoForm Capacitor|BallLightning Leap|能让黑暗球连续成长两轮，并可控制最右球的位置。双放前先检查最低生命目标。|先靠冰霜和攻击度过精英|用循环加快黑球成长，递归留住伤害|精简多余产球，确保高伤黑球能命中首领|14-22",
"Claw*2 AllForOne Hologram+|BeamCell GoForTheEyes Scrape Coolheaded*2 Glacier Turbo ChargeBattery Seek Skim BootSequence Zap+|DoubleEnergy ColdSnap Defragment Recursion|BallLightning Leap|弃牌堆要有两张以上值得回收的零费牌，万物一心打出时保留手牌空间。|先补实际伤害，不连续拿爪击|补全息和零费虚弱、易伤|手牌拥挤时减爪击，能力不足时留冰川|13-21",
"Storm Defragment Loop BallLightning|EchoForm Capacitor WhiteNoise Electrodynamics Glacier Coolheaded*2 Turbo Hologram Skim ChargeBattery BootSequence Zap Dualcast|BiasedCognition Seek DoubleEnergy ColdSnap|BeamCell Leap|风暴后至少有两张可打能力，产球能触发激发。单电动力学也能处理群怪。|先用闪电球打伤害|能力密度够了再铺风暴，补群攻|回响优先复制集中或冰川，卡费就删高费能力|16-25"
],
[
"Rushdown InnerPeace Eruption+|MentalFortress TalkToTheHand Scrawl CutThroughFate EmptyMind Vigilance|FearNoEvil Halt Vault Tranquility|EmptyFist FlurryOfBlows|平静和愤怒入口各一费，猛虎下山已启动且能抽回两张；要求非循环手牌最多八张，打出后能抽回两张。紫色莲花可让警惕回费持平，防时间吞噬者。|先升级暴怒，保留出怒手段|平静和抽牌齐后再大幅删牌|每次入怒要能返还两牌，换姿格挡不足时先补防|6-12",
"Worship Prostrate*2 Brilliance|Devotion Protect Wallop CutThroughFate*2 Scrawl TalkToTheHand Vigilance Eruption EmptyFist ThirdEye Defend*2|Vault Tranquility CarveReality DevaForm|FlurryOfBlows Halt|先累计十真言并预留攻击牌。神格只有一回合，提前保留高伤攻击。|保持红蓝基础，先抓即战输出|补低费真言和保留，避免同轮空过|虔诚已能跨回合供给时，减少高费崇拜|14-22",
"MentalFortress FearNoEvil Tantrum FlurryOfBlows|Eruption Vigilance InnerPeace TalkToTheHand CutThroughFate*2 Halt EmptyFist Scrawl Wallop Rushdown Defend*2|Tranquility Vault EmptyMind ThirdEye|CarveReality Protect|每轮至少一次进怒和一次安全退出。敌人不攻击时不能依赖不惧妖邪返蓝。|先升级暴怒，用空拳退出|补精神堡垒和连击，尽量不用费用高的平静|回收疾风前先打出手里的副本，遇反伤控制次数|12-20"
],

[
"Inflame SwordBoomerang*2|DemonForm TwinStrike ShrugItOff*2 PommelStrike*2 Offering BattleTrance FlameBarrier BurningPact Uppercut Bash DefendIronclad*2|Whirlwind OneTwoPunch TrueGrit IronWave Bloodletting Headbutt|Anger Thunderclap|稳定加力后用多段输出，不等一代的力量翻倍。长战能抽到第二轮攻击才值得慢启动。|先抓可指定目标的多段，避免随机分伤|精英前备群伤，再追加长期力量|按能量决定是否留恶魔形态，缺速杀时复制攻击|15-23",
"Corruption DarkEmbrace FeelNoPain BurningPact|FiendFire SecondWind ShrugItOff*3 PommelStrike*2 Offering FlameBarrier TrueGrit Bash DefendIronclad*3|Impervious Bloodletting BattleTrance IronWave Headbutt|Anger TwinStrike|消耗一张技能能补抽与格挡，至少备四张可消耗技能。先打收益能力再开腐化。|先拿可控消耗和防守|补抽牌收益，再用免费技能抢节奏|长战预留第二轮防御，技能不足时延后启动|16-28",
"Barricade Impervious BodySlam|FlameBarrier*2 ShrugItOff*3 SecondWind TrueGrit PommelStrike*2 Offering BurningPact BodySlam Bash DefendIronclad*3|FeelNoPain BloodWall Armaments BattleTrance|IronWave Anger|靠高格挡跨回合存盾，再按当前格挡攻击。此版不按一代的巩固翻倍规划。|先建立格挡和独立伤害|补高额格挡，能安全启动再抓壁垒|有余甲才加第二张撞击，缺盾改走消耗防御|16-25",
"Rupture Hemokinesis BloodWall SwordBoomerang|Bloodletting ShrugItOff*2 PommelStrike*2 FlameBarrier TwinStrike Offering BurningPact Bash DefendIronclad*3|Inferno Inflame Whirlwind Headbutt TrueGrit|Anger IronWave|同一轮主动失血后多段结算力量。必须能挡住敌人当轮攻击，否则停止卖血。|先抓御血术，观察回复来源|补主动扣血防守与力量收益|长战可转持续自伤能力，低血线换固定加力|15-24",
"Whirlwind Bloodletting Inflame|Offering OneTwoPunch BattleTrance PommelStrike*2 ShrugItOff*2 FlameBarrier BurningPact Uppercut Bash DefendIronclad*2|DemonForm SwordBoomerang TwinStrike Headbutt Impervious|Anger Thunderclap|易伤和力量能在旋风之前打出，至少有一个净回能手段。先留防守费再给 X。|群战先补旋风，单体靠痛击|用回能拉高攻击次数，补抽牌找同轮组合|若常有余费，才拿攻击复打或第二张旋风|14-22"
],
[
"BladeDance Accuracy CloakAndDagger|HiddenDaggers Finisher Afterimage Backflip*2 Acrobatics Adrenaline PiercingWail Footwork LegSweep Neutralize Survivor DefendSilent*2|InfiniteBlades PhantomBlades Burst Reflex Tactician|DaggerThrow DaggerSpray|本版刀刃之舞会消耗，必须另有产刀口或可靠的首轮击杀；先出刀再结算本回合攻击次数。|过渡靠弃牌造刀和单体攻击|补精准及可重复刀源，检查消耗后续航|裁掉多余终结，长战保留持续产刀组件|14-24",
"NoxiousFumes Accelerant BouncingFlask|DeadlyPoison*2 Footwork Backflip*2 Acrobatics Adrenaline LegSweep PiercingWail*2 Blur WellLaidPlans Neutralize Survivor DefendSilent*2|CorrosiveWave Burst Envenom Prepared PoisonedStab|DaggerSpray DaggerThrow|要有单体毒和持续毒。触媒增加毒的触发次数，本版不按催化剂直接翻倍。|用即时毒解决单体，群体靠攻击|保护启动回合，补群体毒或群体减攻|叠毒已足时优先补抽防，不空抓第二张触媒|17-26",
"Acrobatics*2 Tactician Reflex DaggerThrow|CalculatedGamble Prepared*2 Backflip*2 Adrenaline Speedster PiercingWail Neutralize Survivor DefendSilent*2|ToolsOfTheTrade HiddenDaggers CorrosiveWave EscapePlan Deflect|DaggerSpray Dash|奇巧要能被弃出。逐轮对照费用和净抽，计算下注消耗前不可依赖它永久循环。|先拿主动弃牌口和攻击|有奇巧再加弃牌频率，补回能|选抽牌伤害或中毒收束，防止手满吞抽|13-21",
"Afterimage Footwork CloakAndDagger Backflip|BladeDance*2 Blur DodgeAndRoll Deflect*2 Acrobatics*2 Adrenaline LegSweep PiercingWail Neutralize Survivor DefendSilent*2|Accuracy Finisher ToolsOfTheTrade HiddenDaggers InfiniteBlades|DaggerSpray DaggerThrow|随机低费密度不够时靠直接格挡。余像提供频次收益，敏捷负责强化牌面格挡。|补前期刀和虚弱|用抽牌衔接低费，避免重复拿启动牌|有连打遗物优先拿过牌，否则补终结伤害|16-24"
],
[
"Defragment Glacier Coolheaded ColdSnap|Hailstorm Defragment Capacitor Coolheaded Loop ChargeBattery*2 Hologram Skim BootSequence Turbo Dualcast DefendDefect*2|EchoForm BallLightning Rainbow WhiteNoise Leap|BeamCell SweepingBeam|至少能稳定生成两枚冰霜球并保留冰霜球到回合结束。冰雹风暴负责把防守转成群伤。|先补寒流和保底输出|集中和冰川优先于扩容|有足够球位时改抓冷静头脑和过牌，保持冰霜球|16-25",
"Claw*2 AllForOne Hologram+|BeamCell GoForTheEyes Scrape Coolheaded*2 Glacier ChargeBattery BootSequence Turbo Skim Zap+|Reboot ColdSnap Defragment Leap DoubleEnergy|BallLightning SweepingBeam|先将关键零费牌打入弃牌堆，能用回收再次打出。全息升级后才适合反复回收。|用独立零费攻击起手，保留格挡|补回收和减益，不盲目多拿爪击|全息优先捞回收牌，手满前打掉零费牌|13-21",
"Storm BallLightning Defragment EchoForm|WhiteNoise Loop Capacitor Glacier Coolheaded*2 BootSequence Turbo Skim Hologram ChargeBattery Zap Dualcast|Voltaic DoubleEnergy Rainbow Reboot Hailstorm|SweepingBeam ColdSnap|风暴之后至少还有两张能力可打，不能依赖随机能力稳定产伤。先补闪电再考虑重放。|先用球状闪电和电击|拿集中和能力密度，缺防御先拿冰|统计已生成闪电再决定爆发时机，注意挤球|16-25",
"Darkness Loop Dualcast|Glacier*2 Coolheaded*2 Hologram ChargeBattery Skim BootSequence Defragment Capacitor Turbo ColdSnap DefendDefect*2|Rainbow MultiCast Reboot EchoForm DoubleEnergy|BallLightning Leap|能把黑球停在最右位并主动激发，先处理杂兵再集中黑球。缺成长时间就转冰霜。|先靠寒流和球状闪电|留费双重释放，过早扩容会延迟球序|将循环留给黑球，低血目标会吸走爆发|15-23"
],
[
"Furnace Bulwark SummonForth|RefineBlade*2 SeekingEdge Conqueror Parry WroughtInWar Prophesize PhotonCut Glitterstream*2 FallingStar DefendRegent*2|SwordSage Glow Venerate GatherLight RoyalGamble|SolarStrike ShiningStrike|能铸造、召回并打出剑。先看剑的位置，再决定是否需要召回；双伤效果留在出剑回合。|先抓带攻击或格挡的铸造|补召回和过牌，群战找剑的群伤改造|能稳定取剑后先做双伤和防御，不重复囤召回|14-22",
"Venerate*2 Radiate GatherLight|Genesis BlackHole Glow*2 SolarStrike Comet Prophesize Glitterstream*2 FallingStar ParticleWall PhotonCut DefendRegent*2|RoyalGamble GammaBlast ShiningStrike Stardust LunarBlast|WroughtInWar CrescentSpear|同一轮至少两次产星，再打辐射。上回合库存可以支付星费，却不增加本轮辐射段数。|先拿产星防守和低星费输出|集中同轮产星，补一张群伤|有星费终结时才增加产星密度，避免库存闲置|15-24",
"RefineBlade GatherLight Bulwark Radiate|Genesis SeekingEdge SummonForth Venerate Glow PhotonCut*2 Parry Prophesize FallingStar Glitterstream DefendRegent*2|Furnace BlackHole Conqueror SwordSage RoyalGamble|SolarStrike WroughtInWar|产星轮用辐射清场，铸造轮靠剑处理高血单体。两路都要有产出，不能只堆两类增益。|先抓带防御的产星和铸造|分别补清场与取剑，优先缺的方向|根据实际星收入减星费牌或增铸造，留抽牌串联|16-25"
],
[
"Haunt CaptureSpirit GraveWarden|SoulStorm Reave*2 GraveWarden Bodyguard PullAggro Invoke Dirge DeathMarch Defy Fetch DefendNecrobinder*2|GlimpseBeyond Dredge Graveblast Eradicate Afterlife|BlightStrike Snap|先有两处灵魂来源，打出灵魂触发纠缠，消耗堆积累后再用灵魂风暴。打出的灵魂不是普通抓牌目标。|先用造魂攻击和防守|补纠缠与能量，留费用给抽到的牌|先过灵魂再结算伤害，未见能力就用消耗堆终结|14-23",
"Countdown NoEscape NegativePulse*2|TimesUp Shroud BlightStrike*2 Deathbringer GraveWarden*2 Invoke Bodyguard PullAggro Defy Fetch DefendNecrobinder*2|DeathMarch Graveblast Dredge Reave CaptureSpirit|Snap Reap|至少一种持续和一种定向灾厄。先把目标堆过十层再追加无处可逃，不能把延迟斩杀当即时防御。|先拿能直接打伤害的灾厄牌|群战补负能量脉冲与群体减攻，单体补追击|先计算存活线，再决定立即按灾厄打伤害或继续防守|16-25",
"Calcify Bodyguard*2 Fetch Unleash|PullAggro*2 Rattle Snap Invoke GraveWarden*2 Spur Reanimate Defy DefendNecrobinder*2|Afterlife Graveblast Dredge Dirge NegativePulse|BlightStrike Reave|保住奥斯提的生命值再下指令。取回首次抽牌，连打后用多段指令，敌方重击后先重召。|先拿召唤和防御合一卡|补指令次数，钙化后集中攻击|有保留时把爆发留给高生命召唤轮，避免刚召唤就牺牲|15-24",
"Dirge Haunt Fetch Bodyguard|CaptureSpirit SoulStorm PullAggro*2 GraveWarden*2 Invoke Calcify Rattle Spur Unleash Defy DefendNecrobinder*2|Reanimate Reave Graveblast Dredge DeathMarch|BlightStrike Snap|挽歌至少投入两费，确保灵魂和召唤都有收益。抽到灵魂先过牌，再让奥斯提攻击。|先建召唤防线，不抢昂贵联动|补产魂与抽牌伤害，挽歌前预留回能|偏召唤就多拿指令，偏灵魂就补纠缠，不同时扩张两端|16-26"
]
]
