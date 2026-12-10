// P3R 暗影图鉴：以「弱点 → 抗性 → 打法」为核心的重点敌人速查。
// 属性中文写法：火/冰/电/风/光/暗；物理单列为斩击/打击/贯通。

export const elementOrder=['火','冰','电','风','光','暗'];

export const groups=[
  {id:'story',name:'主线 BOSS',desc:'满月作战与终局强敌。日程中的满月节点会自动挂上对应攻略链接。'},
  {id:'guardian',name:'守卫 BOSS',desc:'推进塔尔塔罗斯层数时必经的守卫，通常有明确属性弱点。'},
  {id:'monad',name:'蒙纳多强敌',desc:'深层蒙纳多与终盘挑战，优先准备即死、神通法与回复手段。'},
  {id:'elite',name:'精英 / 稀有暗影',desc:'金手、精英骰子与沙系、猎杀者。会逃跑或抗性古怪，重点是「几回合内解决」和「别打错属性」。'}
];

const sources={
  fullMoon:['Game8 · 全满月 BOSS 属性表','https://game8.co/games/Persona-3-Reload/archives/440373'],
  guardians:['Game8 · 塔尔塔罗斯守卫表','https://game8.co/games/Persona-3-Reload/archives/440374'],
  emperorEmpress:['Game8 · 皇帝/皇后打法','https://game8.co/games/Persona-3-Reload/archives/441889'],
  beastWheel:['Game8 · 11F 守卫打法','https://game8.co/games/Persona-3-Reload/archives/443252'],
  venomous:['Game8 · 99F 守卫打法','https://game8.co/games/Persona-3-Reload/archives/443660'],
  ragingTurret:['Game8 · 126F 守卫打法','https://game8.co/games/Persona-3-Reload/archives/443887'],
  castles:['Game8 · 171F 蒙纳多 BOSS','https://game8.co/games/Persona-3-Reload/archives/445277'],
  comeback:['Game8 · 230F 守卫打法','https://game8.co/games/Persona-3-Reload/archives/554797'],
  musha:['Game8 · 255F 蒙纳多 BOSS','https://game8.co/games/Persona-3-Reload/archives/471975'],
  rareHands:['IGN · 稀有手系弱点','https://www.ign.com/wikis/persona-3-reload/Treasure_Hand_-_Weakness_and_Strategy'],
  luxuryHand:['IGN · 荣华之手打法','https://www.ign.com/wikis/persona-3-reload/Luxury_Hand_-_Weakness_and_Strategy'],
  silentBook:['Game8 · 117F 蒙纳多三连战','https://game8.co/games/Persona-3-Reload/archives/443752'],
  scornfulDice:['Game8 · 218F 斥责骰子','https://game8.co/games/Persona-3-Reload/archives/445314'],
  reaper:['Game8 · 猎杀者打法','https://game8.co/games/Persona-3-Reload/archives/440401'],
  voidShadow:['IGN · 虚无之影打法','https://www.ign.com/wikis/persona-3-reload/Shadow_of_the_Void_Boss_Guide'],
  tartarusTable:['哔哩哔哩Wiki · 塔尔塔罗斯暗影表','https://wiki.biligame.com/persona/P3R/塔尔塔罗斯']
};

export const enemies=[
  // ── 主线 / 满月 BOSS ──────────────────────────────────────────────
  {
    id:'priestess',name:'女教皇',en:'Priestess',group:'story',level:10,
    where:'5月9日 · 岩户台站',scheduleDates:['5.9'],
    weak:[],resist:[],nulls:['冰'],repel:[],drain:[],
    threat:'倒计时',
    tactics:['没有稳定属性弱点，别为了找弱点反复换人；直接用火/电/风与物理集火。','由加莉的风、顺平的物理与真田的电最顺手，风花负责分析。','战斗有倒计时提示，优先保证输出与回复，不要在无效属性上浪费回合。'],
    team:'由加莉 + 顺平 + 真田',source:'fullMoon'
  },
  {
    id:'emperor',name:'皇帝',en:'Emperor',group:'story',level:16,
    where:'6月8日 · 塔尔塔罗斯',scheduleDates:['6.8'],
    weak:['火','冰','电','风'],resist:[],nulls:[],repel:[],drain:[],
    threat:'属性轮换 · 无效化',
    tactics:['会用「范式转换」改变属性耐性，同一时间通常只有一个弱点，其余属性被无效。','每回合让风花用高级分析确认当前弱点，再切换对应属性攻击。','主角带多属性技能面具；全队打弱点触发总攻击比硬拼更高效。'],
    team:'主角（多属性）+ 顺平 + 真田',source:'emperorEmpress'
  },
  {
    id:'empress',name:'皇后',en:'Empress',group:'story',level:16,
    where:'6月8日 · 塔尔塔罗斯',scheduleDates:['6.8'],
    weak:['斩击','打击','贯通'],resist:[],nulls:['火','冰','电','风'],repel:[],drain:[],
    threat:'元素无效 · 物理弱点',
    tactics:['四属性大多被无效，但物理攻击是主要突破口。','顺平与真田的物理技、主角的物理面具可以稳定打出倒地。','和皇帝一起打时先确认风花的分析结果，优先用总攻击收掉低血线的一体。'],
    team:'顺平 + 真田 + 主角（物理）',source:'emperorEmpress'
  },
  {
    id:'hierophant',name:'教皇',en:'Hierophant',group:'story',level:24,
    where:'7月7日 · 昭和川大道',scheduleDates:['7.7'],
    weak:[],resist:[],nulls:['光','暗'],repel:[],drain:[],
    threat:'光暗无效 · 恐惧',
    tactics:['光与暗无效，别带纯即死流；用冰/电/风与物理输出。','恐惧异常会打乱节奏，带解除异常的道具或让风花及时提醒。','先清掉杂兵再集中输出，避免恐惧叠加后崩盘。'],
    team:'主角（冰/电）+ 顺平 + 由加莉',source:'fullMoon'
  },
  {
    id:'lovers',name:'恋人',en:'Lovers',group:'story',level:25,
    where:'7月7日 · 昭和川大道',scheduleDates:['7.7'],
    weak:['冰'],resist:['贯通'],nulls:['火'],repel:[],drain:[],
    threat:'火无效 · 贯通耐性',
    tactics:['火无效且贯通耐性，优先用冰属性打弱点。','主角带冰系面具主攻，由加莉管回复，风花负责分析；别用火与贯通。','打倒后立刻触发总攻击，减少它释放异常与增益的机会。'],
    team:'主角（冰）+ 由加莉（回复）+ 风花（分析）',source:'fullMoon'
  },
  {
    id:'tank-form',name:'战车形态暗影',en:'Tank-Form Shadow',group:'story',level:34,
    where:'8月6日 · 地下基地',scheduleDates:['8.6'],
    weak:[],resist:['斩击','打击','贯通','火','冰','电','风','光','暗'],repel:[],drain:[],
    threat:'全属性耐性 · 装填 · 分身',
    tactics:['几乎所有属性都耐性，先用神通法削耐性再输出。','提示「装填」时全员防御，硬吃高伤炮击非常危险。','残血会分身，需要同时击杀；留神通法或万能伤害收尾。'],
    team:'主角（神通法）+ 埃癸斯 + 风花',source:'fullMoon'
  },
  {
    id:'chariot',name:'战车',en:'Chariot',group:'story',level:34,
    where:'8月6日 · 地下基地',scheduleDates:['8.6'],
    weak:['火','冰','电','风'],resist:['斩击','打击','贯通'],repel:[],drain:[],
    threat:'物理耐性 · 属性输出',
    tactics:['物理耐性高，改用火/冰/电/风魔法。','顺平火、真田电、由加莉风，主角补冰，轮转就能打穿四种弱点。','与战车形态暗影同日，先把回复道具与SP留到后半段。'],
    team:'顺平（火）+ 真田（电）+ 由加莉（风）',source:'fullMoon'
  },
  {
    id:'justice',name:'正义',en:'Justice',group:'story',level:34,
    where:'8月6日 · 地下基地',scheduleDates:['8.6'],
    weak:[],resist:['火','冰','电','风','光','暗'],repel:[],drain:[],
    threat:'魔法耐性 · 物理输出',
    tactics:['魔法被耐性，物理攻击更有效。','真田、顺平、埃癸斯的物理技可以稳定造成伤害。','它行动前会蓄力，留意风花提示，必要时用防御或减攻应对。'],
    team:'真田（打击）+ 顺平（斩击）+ 埃癸斯（贯通）',source:'fullMoon'
  },
  {
    id:'hermit',name:'隐者',en:'Hermit',group:'story',level:41,
    where:'9月5日 · 桐叶购物中心',scheduleDates:['9.5'],
    weak:['火','冰'],resist:[],nulls:['电','风','暗'],repel:[],drain:[],
    threat:'充电 · 电风暗无效',
    tactics:['电、风、暗无效，切火/冰或物理输出。','提示充电时集中火力打断节奏，不要分散打杂兵。','带解除异常道具；它的异常与持续伤害会拖垮后期。'],
    team:'顺平（火）+ 主角（冰）+ 风花（分析）',source:'fullMoon'
  },
  {
    id:'fortune',name:'命运',en:'Fortune',group:'story',level:48,
    where:'10月4日 · 岩户台站',scheduleDates:['10.4'],
    weak:['打击','电'],resist:[],nulls:[],repel:[],drain:['火','冰','风','光'],
    threat:'吸收火冰风光 · 弱点电击',
    tactics:['火/冰/风/光会被吸收，千万别用这些属性回血。','真田的电击与打击系输出最稳，主角用电系面具补伤害。','风花分析后全员转电击，倒地总攻击是主要输出窗口。'],
    team:'真田（电）+ 主角（电）+ 风花',source:'fullMoon'
  },
  {
    id:'strength',name:'力量',en:'Strength',group:'story',level:48,
    where:'10月4日 · 岩户台站',scheduleDates:['10.4'],
    weak:['火','冰','电','风'],resist:['斩击','贯通'],repel:['打击'],drain:[],
    threat:'反射打击 · 魔法弱点',
    tactics:['打击会被反射，改用魔法或斩击/贯通。','四属性都能打弱点，按队伍现有技能灵活切换。','和命运同日，先打力量还是命运都行；按手上的SP决定顺序。'],
    team:'顺平（火）+ 真田（电）+ 由加莉（风）',source:'fullMoon'
  },
  {
    id:'jin-takaya',name:'真田隆哉与辰巳',en:'Jin & Takaya',group:'story',level:53,
    where:'11月3日 · 月光桥',scheduleDates:['11.3'],
    weak:[],resist:[],nulls:[],repel:['火','暗'],drain:[],
    threat:'火/暗反射 · 两场连战',
    tactics:['火与暗会被反射，改用冰/电/风或物理。','先清小怪，再集中打本体；两场战斗之间注意补SP与异常。','真田与辰巳同场时优先压制回复与增益，避免被持久战拖死。'],
    team:'主角（冰/电）+ 由加莉 + 真田',source:'fullMoon'
  },
  {
    id:'hanged-man',name:'倒吊人',en:'Hanged Man',group:'story',level:54,
    where:'11月3日 · 月光桥',scheduleDates:['11.3'],
    weak:['斩击','火','冰','电','风'],resist:['打击'],nulls:[],repel:['暗'],drain:[],
    threat:'暗反射 · 打击耐性',
    tactics:['暗属性被反射，别用冥界/暗属性即死。','斩击与四属性都能打弱点，电击/冰系最方便。','作为11月3日第二场，先保留神通法与回复道具再进。'],
    team:'主角（电/冰）+ 顺平 + 风花',source:'fullMoon'
  },
  {
    id:'jin-final',name:'真田隆哉（终局）',en:'Jin Shirato',group:'story',level:74,
    where:'1月31日 · 塔尔塔罗斯',scheduleDates:['1.31','1月中下旬'],
    weak:[],resist:[],nulls:[],repel:['风'],drain:[],
    threat:'风反射 · 终盘连战',
    tactics:['风被反射，使用火/冰/电或物理输出。','终局连续战斗，开打前备足全员回复与SP道具。','优先用神通法压血线，避免战斗拖长导致资源耗尽。'],
    team:'主角（神通法）+ 全队均衡',source:'fullMoon'
  },
  {
    id:'takaya-final',name:'辰巳（终局）',en:'Takaya Sakaki',group:'story',level:75,
    where:'1月31日 · 塔尔塔罗斯',scheduleDates:['1.31','1月中下旬'],
    weak:[],resist:[],nulls:[],repel:['光'],drain:['暗'],
    threat:'光反射 · 暗吸收',
    tactics:['光被反射、暗被吸收，用火/冰/电/风或物理。','它偏好回复与异常，发现增益就优先打断。','终盘阶段保留神通法给高血线敌人，不要浪费在小怪身上。'],
    team:'主角（多属性）+ 风花 + 真田',source:'fullMoon'
  },
  {
    id:'nyx-avatar',name:'尼克斯化身',en:'Nyx Avatar',group:'story',level:76,
    where:'1月31日 · 塔尔塔罗斯顶端',scheduleDates:['1.31','1月中下旬'],
    weak:[],resist:[],nulls:[],repel:[],drain:[],
    threat:'无属性弱点 · 多形态',
    tactics:['没有常规属性弱点，靠神通法、万能伤害与稳定输出推进。','各形态机制不同，风花的分析要经常看；不要固守单一属性。','开战前把人格全书、技能卡与回复道具备齐，留一个存档方便重试。'],
    team:'主角（神通法）+ 埃癸斯 + 风花',source:'fullMoon'
  },

  // ── 塔尔塔罗斯守卫 ────────────────────────────────────────────────
  {
    id:'ruthless-ice-raven',name:'冷酷冰鸦',en:'Ruthless Ice Raven',group:'guardian',level:4,
    where:'Thebel · 5F',scheduleDates:['4.22'],
    weak:['火'],resist:['风'],nulls:[],repel:[],drain:[],
    threat:'早期火弱点',
    tactics:['弱火，顺平或主角的火系面具可以打出倒地。','风被耐性，别用风属性刷伤害。','作为第一场守卫，打完记得用 Shuffle Time 补面具与技能卡。'],
    team:'顺平（火）+ 主角',source:'guardians'
  },
  {
    id:'barbaric-beast-wheel',name:'野蛮兽轮',en:'Barbaric Beast Wheel',group:'guardian',level:7,
    where:'Thebel · 11F',scheduleDates:['4.22'],
    weak:['风'],resist:['火'],nulls:[],repel:[],drain:[],
    threat:'本体弱风 · 手弱火',
    tactics:['本体弱风，主角用风属性打倒地。','随行的魔法手弱火，顺平用火快速清掉。','把本体和手都打倒后再触发总攻击，效率最高。'],
    team:'主角（风）+ 顺平（火）',source:'beastWheel'
  },
  {
    id:'swift-axle',name:'迅捷轮轴',en:'Swift Axle',group:'guardian',level:9,
    where:'Thebel · 17F',scheduleDates:['4.22'],
    weak:['电'],resist:['风'],nulls:[],repel:[],drain:[],
    threat:'前期电弱点',
    tactics:['弱电，真田或电系面具可以直接打弱点。','风被耐性，改用物理补刀。','4月22日会顺路打到，提前带好电系技能省时间。'],
    team:'真田（电）+ 主角',source:'guardians'
  },
  {
    id:'will-o-wisp-raven',name:'鬼火渡鸦',en:"Will O' Wisp Raven",group:'guardian',level:12,
    where:'Arqa · 28F',scheduleDates:['5.23'],
    weak:['火'],resist:['风'],nulls:[],repel:[],drain:['冰'],
    threat:'吸收冰 · 弱点火',
    tactics:['冰会被吸收，千万别用冰系输出或回血。','弱火，用火属性打倒地触发总攻击。','5月23日推进到43F时会经过，顺手解决即可。'],
    team:'顺平（火）+ 由加莉（风）',source:'guardians'
  },
  {
    id:'heretic-magus',name:'异端术师',en:'Heretic Magus',group:'guardian',level:13,
    where:'Arqa · 35F',scheduleDates:['5.23'],
    weak:['电'],resist:['风'],nulls:[],repel:[],drain:[],
    threat:'弱点电击',
    tactics:['弱电，真田的电击是最佳选择。','风被耐性，用火/冰或物理补伤害。','打完记得存档，35F之后进入下一区块前还有剧情。'],
    team:'真田（电）+ 主角（火/冰）',source:'guardians'
  },
  {
    id:'servant-tower',name:'仆从之塔',en:'Servant Tower',group:'guardian',level:18,
    where:'Arqa · 47F',scheduleDates:['6.23'],
    weak:['暗'],resist:['冰','风'],nulls:['火','光'],repel:['电'],drain:[],
    threat:'电反射 · 暗弱点',
    tactics:['电会被反射，光与火无效；用暗属性打弱点。','没有暗属性时，用物理或神通法绕过耐性。','6月23日推进到69F时会遇到，提前准备暗系面具。'],
    team:'主角（暗）+ 物理输出',source:'guardians'
  },
  {
    id:'venomous-magus',name:'剧毒术师',en:'Venomous Magus',group:'guardian',level:36,
    where:'Yabbashah · 99F',
    weak:['电'],resist:[],nulls:['火','风'],repel:[],drain:[],
    threat:'中毒 · 火风无效',
    tactics:['弱电，用真田或电系面具打倒地。','会施加中毒，带解毒道具或让由加莉用解除异常技能。','火与风无效，别用这两种属性浪费回合。'],
    team:'真田（电）+ 由加莉（解除异常）',source:'venomous'
  },
  {
    id:'five-fingers',name:'五指之疫',en:'Five Fingers of Blight',group:'guardian',level:36,
    where:'Yabbashah · 99F',
    weak:['暗'],resist:[],nulls:['冰'],repel:[],drain:[],
    threat:'给本体加增益 · 弱暗',
    tactics:['五指只弱暗且无效冰，用暗属性或神通法优先清掉。','它们会给剧毒术师加增益、给我方上减益，先处理能显著降低压力。','清完小怪再集火本体，更容易稳定触发总攻击。'],
    team:'主角（暗）+ 神通法',source:'venomous'
  },
  {
    id:'bloody-maria',name:'血腥圣母',en:'Bloody Maria',group:'guardian',level:37,
    where:'Tziah · 105F',
    weak:['贯通'],resist:[],nulls:['火','冰','电','风'],repel:[],drain:[],
    threat:'四属性无效 · 贯通弱点',
    tactics:['四属性无效，建议用物理贯通输出。','埃癸斯的贯通技最合适，真田用打击补伤害。','与处刑之冠同层，先解决会吸风的那体再慢慢打。'],
    team:'埃癸斯（贯通）+ 真田（打击）',source:'guardians'
  },
  {
    id:'executioners-crown',name:'处刑之冠',en:"Executioner's Crown",group:'guardian',level:37,
    where:'Tziah · 105F',
    weak:['火'],resist:[],nulls:['光'],repel:[],drain:['风'],
    threat:'吸收风 · 弱点火',
    tactics:['弱火，风会被吸收，别用风属性。','光无效，用火属性打倒地后接总攻击。','和血腥圣母同层，队伍里同时带贯通与火最稳。'],
    team:'顺平（火）+ 真田（打击）',source:'guardians'
  },
  {
    id:'imposing-skyscraper',name:'威严摩天楼',en:'Imposing Skyscraper',group:'guardian',level:39,
    where:'Tziah · 112F',
    weak:[],resist:['贯通'],nulls:[],repel:[],drain:['风'],
    threat:'吸收风 · 贯通耐性',
    tactics:['风会被吸收，贯通也耐性；用火/冰/电或斩击、打击。','它防御很高，先上攻击增益再用神通法压血。','112F附近宝箱与失踪者较多，打完记得继续推进。'],
    team:'顺平（火）+ 由加莉（风）+ 风花（分析）',source:'guardians'
  },
  {
    id:'rampaging-sand',name:'暴走沙尘',en:'Rampaging Sand',group:'guardian',level:43,
    where:'Tziah · 125F',
    weak:['打击'],resist:['火','冰','电','风'],nulls:[],repel:[],drain:[],
    threat:'四属性耐性 · 打击弱点',
    tactics:['四属性耐性，改用打击系物理。','只有真田的打击技能触发弱点，其他人别在无效属性上浪费回合。','先解除自身减益，再打弱点触发总攻击。'],
    team:'真田（打击）+ 顺平（火）',source:'guardians'
  },
  {
    id:'raging-turret',name:'狂暴炮台',en:'Raging Turret',group:'guardian',level:43,
    where:'Tziah · 126F',
    weak:['风'],resist:[],nulls:['斩击'],repel:[],drain:[],
    threat:'子弹预告 · 自我增益 · 斩击无效',
    tactics:['弱风，用风属性打倒地；斩击无效，别浪费回合在斩击上。','看子弹数判断行动：3发是增益、2发是蓄力重击、1发是全体热浪；对应防御或解除增益。','防御很高，先上攻防增益再开神通法。'],
    team:'主角（风）+ 风花 + 真田',source:'ragingTurret'
  },

  // ── 蒙纳多 / 终盘 ─────────────────────────────────────────────────
  {
    id:'haunted-castle',name:'幽灵城堡',en:'Haunted Castle',group:'monad',level:55,
    where:'Tziah · 171F 深层蒙纳多',scheduleDates:['10.8'],
    weak:['光'],resist:['斩击','打击','火','风'],nulls:['暗'],repel:[],drain:[],
    threat:'即死弱点光',
    tactics:['弱光，有 Hama/Hamaon 基本可以一击解决。','没有即死技能时用 Kouha/Kouga 打倒地接总攻击。','血量很高，随身带复活道具防止被高伤收走。'],
    team:'主角（光）+ 风花',source:'castles'
  },
  {
    id:'spiritual-castle',name:'灵体城堡',en:'Spiritual Castle',group:'monad',level:55,
    where:'Tziah · 171F 深层蒙纳多',scheduleDates:['10.8'],
    weak:['暗'],resist:['斩击','打击','冰','电'],nulls:['光'],repel:[],drain:[],
    threat:'即死弱点暗',
    tactics:['弱暗，Mudo/Mudoon 可以大幅缩短战斗。','没有即死技能时用 Eiha/Eiga 打倒地。','与幽灵城堡同层，光/暗技能各准备一套最稳。'],
    team:'主角（暗）+ 风花',source:'castles'
  },
  {
    id:'comeback-castle',name:'复仇城堡',en:'Comeback Castle',group:'monad',level:74,
    where:'Adamah · 230F',
    weak:[],resist:['火','冰'],nulls:[],repel:['斩击'],drain:[],
    threat:'反射斩击 · 中毒',
    tactics:['斩击会被反射，改用打击/贯通或魔法。','会施加中毒，由加莉或解毒道具要准备好。','终盘守卫防御高，先上增益再开神通法。'],
    team:'主角（神通法）+ 由加莉',source:'comeback'
  },
  {
    id:'foot-soldier',name:'步兵暗影',en:'Foot Soldier',group:'monad',level:74,
    where:'Adamah · 230F',
    weak:['火'],resist:['打击'],nulls:['冰'],repel:['贯通'],drain:['光'],
    threat:'弱火 · 反射贯通',
    tactics:['弱火，顺平负责打弱点。','贯通被反射，光会被吸收；不要用这两类攻击。','与复仇城堡同场，先集火小怪降低压力。'],
    team:'顺平（火）+ 由加莉',source:'comeback'
  },
  {
    id:'mage-soldier',name:'魔术兵',en:'Mage Soldier',group:'monad',level:74,
    where:'Adamah · 230F',
    weak:['贯通'],resist:['电'],nulls:['风'],repel:['火'],drain:['暗'],
    threat:'弱贯通 · 反射火',
    tactics:['弱贯通，埃癸斯或真田的贯通技最合适。','火被反射、暗被吸收，改用火以外的属性或物理。','优先解决魔术兵，避免它持续施法拖长战斗。'],
    team:'埃癸斯（贯通）+ 真田',source:'comeback'
  },
  {
    id:'musha-squad',name:'武者小队',en:'Musha Squad',group:'monad',level:75,
    where:'Adamah · 255F 深层蒙纳多',
    weak:['冰','风'],resist:[],nulls:[],repel:['斩击','打击','火','电','暗'],drain:['光','冰','风'],
    threat:'两名弱冰风 · 全体反斩击 · 两名吸冰风',
    tactics:['四名武者分两波：两名弱冰/风，另两名无弱点并吸收冰/风；全体都反射斩击，另分别反射打击、火、电、暗。','范围冰/风会给无弱点的两名回血，只用单体技能点名，或改用神通法做群体输出。','先点名弱冰/风的两个逐个击破，再处理吸收属性的剩下两名。'],
    team:'主角（单体冰/风）+ 神通法',source:'musha'
  },
  {
    id:'silent-book',name:'沉默之书',en:'Silent Book',group:'monad',level:39,
    where:'Yabbashah · 117F 深层蒙纳多',scheduleDates:['8.20'],
    weak:['风'],resist:[],nulls:['冰'],repel:[],drain:[],
    threat:'给同伴上增益 · 冰无效',
    tactics:['弱风，由加莉的 Garula 一击就能打倒地；冰属性无效，别用冰系浪费回合。','它会不断给铂金骰子上攻防速增益，优先用神通法或风系速杀。','117F 深层蒙纳多的末箱固定给恶魔塔罗牌与艾因之书，打完记得开箱。'],
    team:'由加莉（风）+ 神通法',source:'silentBook'
  },
  {
    id:'shadow-of-void',name:'虚无之影',en:'Shadow of the Void',group:'monad',level:75,
    where:'Adamah · 255F 深层蒙纳多',
    weak:[],resist:[],nulls:[],repel:[],drain:[],
    threat:'每回合自回 300 · 中毒',
    tactics:['没有弱点也没有耐性，拼的是输出速度：每回合它自回约 300 HP，伤害必须压过回复。','会全体中毒，带全体解毒或让由加莉用 Amrita Shower；中毒后立刻处理。','保持攻防增益与减益常驻，神通法不要留，残血阶段它会大幅自愈。'],
    team:'由加莉（回复）+ 埃癸斯 + 顺平',source:'voidShadow'
  },
  {
    id:'scornful-dice',name:'斥责骰子',en:'Scornful Dice',group:'guardian',level:66,
    where:'Harabah · 218F',
    weak:[],resist:[],nulls:[],repel:[],drain:['斩击','打击','贯通'],
    threat:'物理全吸收 · 愤怒',
    tactics:['斩击/打击/贯通全部被吸收，只用魔法与神通法，普攻都不要点。','会给全队上愤怒，愤怒状态下队友会自动普攻给它回血，必须立刻用 Me Patra / Amrita Shower 解除。','先减攻防再输出，由加莉的 Tranquility 提升魔法伤害后集中爆发。'],
    team:'由加莉 + 风花 + 主角（魔法）',source:'scornfulDice'
  },

  // ── 精英 / 稀有暗影 ───────────────────────────────────────────────
  {
    id:'wealth-hand',name:'财富之手',en:'Wealth Hand',group:'elite',level:5,
    where:'Thebel · 1—26F 随机稀有',
    weak:['打击'],resist:[],nulls:[],repel:[],drain:[],
    threat:'3 回合逃跑 · 高回避',
    tactics:['弱打击，真田的 Bash 或主角打击系面具打倒地后接总攻击。','回避很高，先上 Sukunda 或让队友分散索敌，避免它直接跑掉。','击杀给约 250—300 EXP 与世界硬币（卖 1000 日元），前期最划算的刷级对象。'],
    team:'真田（打击）+ 主角',source:'rareHands'
  },
  {
    id:'treasure-hand',name:'宝藏之手',en:'Treasure Hand',group:'elite',level:12,
    where:'Arqa · 28—42F 随机稀有',
    weak:['光'],resist:[],nulls:[],repel:[],drain:[],
    threat:'3 回合逃跑 · 弱光',
    tactics:['弱光，用独角兽或大天使的 Kouha 打倒地；此时队友还没有光系技能，主角要自带。','没有耐性，倒地后总攻击即可，别拖到第三回合。','掉落奇数硬币（卖 2500 日元），经验约 900。'],
    team:'主角（光）+ 任意输出',source:'rareHands'
  },
  {
    id:'precious-hand',name:'秘藏之手',en:'Precious Hand',group:'elite',level:19,
    where:'Arqa · 43—75F 随机稀有',
    weak:['暗'],resist:[],nulls:[],repel:[],drain:[],
    threat:'3 回合逃跑 · 弱暗',
    tactics:['弱暗，Eiha / Maeiha 打倒地最省事，有 Mudoon 也可以直接赌即死。','血量比前两种手更高，但依然不会攻击，全力输出就行。','掉落奇数硬币，经验约 2000，是中期补等级的好目标。'],
    team:'主角（暗）+ 虎狼丸',source:'rareHands'
  },
  {
    id:'supreme-hand',name:'至高之手',en:'Supreme Hand',group:'elite',level:27,
    where:'Yabbashah · 76—117F 随机稀有',
    weak:[],resist:[],nulls:['火','冰','电','风','光','暗'],repel:[],drain:[],
    threat:'全魔法无效 · 无弱点',
    tactics:['六属性魔法全部无效，只用物理与万能；主角带 Megido 或高打击面具。','没有弱点，靠暴击与总攻击提速，三回合内杀不掉就会跑。','掉落鄙俗之金币，经验约 4000。'],
    team:'顺平 + 真田 + 主角（万能）',source:'rareHands'
  },
  {
    id:'invaluable-hand',name:'稀世之手',en:'Invaluable Hand',group:'elite',level:35,
    where:'Yabbashah · 77—91F 随机稀有',
    weak:['暗'],resist:[],nulls:[],repel:[],drain:[],
    threat:'自我加速 · 弱暗',
    tactics:['第一只会主动施法的金手，会给自己 Sukukaja，命中不够时很容易连续 miss。','先用 Sukunda 降回避，再以暗属性打倒地接总攻击。','掉落鄙俗之金币，经验约 6000。'],
    team:'主角（暗）+ 由加莉（Sukunda）',source:'rareHands'
  },
  {
    id:'opulent-hand',name:'全盛之手',en:'Opulent Hand',group:'elite',level:42,
    where:'Tziah · 119—144F 随机稀有',
    weak:['打击'],resist:[],nulls:[],repel:[],drain:[],
    threat:'700 HP · 会贴物理反射 · 弱打击',
    tactics:['弱打击，但它会给自己贴 Tetrakarn（物理反射），看到反射罩就停手。','反射期间改用魔法或神通法磨血，罩子消失后再用打击收尾。','也会给自己 Sukukaja，命中不稳时先降回避。'],
    team:'真田（打击）+ 主角（神通法）',source:'rareHands'
  },
  {
    id:'luxury-hand',name:'荣华之手',en:'Luxury Hand',group:'elite',level:58,
    where:'Harabah · 173—198F 随机稀有',
    weak:[],resist:['斩击','打击','贯通'],nulls:['火','冰','电','风','光','暗'],repel:[],drain:[],
    threat:'物理耐性 · 全魔法无效',
    tactics:['没有弱点：物理耐性、六属性魔法全无效，常规输出几乎打不动。','用神通法（无视耐性）、万能伤害或耐性破坏技能，三种手段任选。','血量只有 290，爆发够就能一回合带走；拖久了它照样会跑。'],
    team:'主角（神通法）+ 万能输出',source:'luxuryHand'
  },
  {
    id:'miracle-hand',name:'奇迹之手',en:'Miracle Hand',group:'elite',level:64,
    where:'Adamah · 深层随机稀有',
    weak:[],resist:[],nulls:[],repel:[],drain:['斩击','打击','贯通','火','冰','电','风','光','暗'],
    threat:'全属性吸收',
    tactics:['八个属性全部吸收，任何常规攻击都会给它回血，普攻也不行。','只靠万能伤害与神通法；没有万能手段时直接放弃，别浪费回合。','它照样会逃跑，遇到就先确认队伍有没有万能/神通法再开打。'],
    team:'主角（万能/神通法）',source:'rareHands'
  },
  {
    id:'glorious-hand',name:'荣光之手',en:'Glorious Hand',group:'elite',level:70,
    where:'Adamah · 深层随机稀有',
    weak:[],resist:[],nulls:[],repel:['斩击','打击','贯通','火','冰','电','风','光','暗'],
    threat:'全属性反射',
    tactics:['八个属性全部反射，打它等于打自己，绝对不能上常规技能。','只用万能伤害与神通法，辅助位专心回复与增益。','反射伤害会直接反死脆皮，开打前把 HP 补满。'],
    team:'主角（万能/神通法）+ 回复位',source:'rareHands'
  },
  {
    id:'terror-dice',name:'恐怖骰子',en:'Terror Dice',group:'elite',level:22,
    where:'Arqa · 随机精英',
    weak:['光'],resist:[],nulls:[],repel:[],drain:[],
    threat:'高血量 · 弱光',
    tactics:['812 HP 在同期偏高，但弱光，Hama 系即死或 Kouha 打倒地都能快速解决。','会散播恐惧，带解除异常或让风花提醒，别让队友逃跑。','和普通骰子同场时先杀它，避免战线被拖长。'],
    team:'主角（光）+ 风花',source:'tartarusTable'
  },
  {
    id:'obsessive-sand',name:'执念之沙',en:'Obsessive Sand',group:'elite',level:69,
    where:'Adamah · 随机精英',
    weak:[],resist:[],nulls:[],repel:[],drain:[],
    threat:'2000 HP · 无弱点',
    tactics:['没有弱点，血量高达 2000，属于终盘最耐磨的杂兵之一。','先上攻防增益与减益，再用神通法压血；不要指望弱点总攻击。','会给自己加防，发现防御提升就用 Dekaja 拆掉再输出。'],
    team:'主角（神通法）+ 真田',source:'tartarusTable'
  },
  {
    id:'infinite-sand',name:'无尽之沙',en:'Infinite Sand',group:'elite',level:67,
    where:'Adamah · 随机精英',
    weak:['斩击','打击','贯通'],resist:[],nulls:[],repel:[],drain:[],
    threat:'物理弱点 · 元素抗性',
    tactics:['三个物理属性都能打弱点，埃癸斯、顺平、真田轮流上就能连续倒地。','深层蒙纳多的个体元素全无效、只弱打击，进门前先看清是哪一种。','血量偏高，建议在它行动前就打出总攻击。'],
    team:'埃癸斯（贯通）+ 顺平（斩击）',source:'tartarusTable'
  },
  {
    id:'reaper',name:'猎杀者',en:'The Reaper',group:'elite',level:null,
    where:'塔尔塔罗斯 / 时间深渊 · 停留 3—4 分钟后出现',
    weak:[],resist:[],nulls:[],repel:[],drain:[],
    threat:'等级与血量未知 · 每回合多次行动',
    tactics:['没有弱点也没有耐性，纯拼输出与续航；等级与血量官方未公开，练到能稳定撑过连续两轮再挑战。','每回合能行动多次并会连续攻击弱点，务必保持减攻、防御增益与满血。','开场先用风花的神通法拿增益，再全队神通法爆发；有 Armageddon 可以直接 9999 收掉。','击败掉落血腥纽扣（卖 10 万日元），也是伊丽莎白委托之一；不想打就换层或走传送器。'],
    team:'虎狼丸（火）+ 真田（打击）+ 由加莉（回复）',source:'reaper'
  }
];

export const enemiesById=new Map(enemies.map(e=>[e.id,e]));

export function enemySources(enemy){
  const raw=enemy.source;
  if(Array.isArray(raw))return raw;
  return sources[raw]||sources.guardians;
}

export function allSources(){
  return Object.values(sources);
}
