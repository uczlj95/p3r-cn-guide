// P3R 暗影图鉴：以「弱点 → 抗性 → 打法」为核心的重点敌人速查。
// 属性中文写法：火/冰/电/风/光/暗；物理单列为斩击/打击/贯通。

export const elementOrder=['火','冰','电','风','光','暗'];

export const groups=[
  {id:'story',name:'主线 BOSS',desc:'满月作战、剧情战与终局强敌。日程中的对应节点会自动挂上攻略链接。'},
  {id:'guardian',name:'守卫 BOSS',desc:'推进塔尔塔罗斯层数时必经的守卫；有的弱点明确，有的只能靠物理、万能或神通法硬拼。'},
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
  bronzeDice:['Game8 · 117F 第1波 青铜骰子＆低语宝冠','https://game8.co/games/Persona-3-Reload/archives/443699'],
  ironDice:['Game8 · 117F 第2波 铁骰子＆沉默之书','https://game8.co/games/Persona-3-Reload/archives/443745'],
  platinumDice:['Game8 · 117F 第3波 白金骰子三连战','https://game8.co/games/Persona-3-Reload/archives/443752'],
  silentBook:['Game8 · 117F 蒙纳多三连战','https://game8.co/games/Persona-3-Reload/archives/443752'],
  cowardlyMaya:['Game8 · 91F 胆小玛雅','https://game8.co/games/Persona-3-Reload/archives/443552'],
  rampageDrive:['Game8 · 91F 暴走驱动器三体','https://game8.co/games/Persona-3-Reload/archives/443571'],
  dogmaticTower:['Game8 · 143F 教条之塔＆不道德之蛇','https://game8.co/games/Persona-3-Reload/archives/444435'],
  naturalDancer:['Game8 · 143F 自然舞者','https://game8.co/games/Persona-3-Reload/archives/444499'],
  vehementIdol:['Game8 · 143F 狂热偶像','https://game8.co/games/Persona-3-Reload/archives/444520'],
  minotaurII:['Game8 · 171F 牛头怪II','https://game8.co/games/Persona-3-Reload/archives/445274'],
  intrepidKnight:['Game8 · 171F 勇猛骑士＆变化遗物','https://game8.co/games/Persona-3-Reload/archives/445284'],
  deviousMaya:['Game8 · 197F 诡诈玛雅＆爱欲之蛇','https://game8.co/games/Persona-3-Reload/archives/472013'],
  fourBalances:['Game8 · 197F 四天秤','https://game8.co/games/Persona-3-Reload/archives/472251'],
  phantomMaster:['Game8 · 225F 幻影大师＆病态之书','https://game8.co/games/Persona-3-Reload/archives/472478'],
  fiveHands:['Game8 · 225F 五色之手','https://game8.co/games/Persona-3-Reload/archives/472585'],
  hallowedTurret:['Game8 · 255F 神圣炮台','https://game8.co/games/Persona-3-Reload/archives/471948'],
  scornfulDice:['Game8 · 218F 斥责骰子','https://game8.co/games/Persona-3-Reload/archives/445314'],
  reaper:['Game8 · 猎杀者打法','https://game8.co/games/Persona-3-Reload/archives/440401'],
  voidShadow:['IGN · 虚无之影打法','https://www.ign.com/wikis/persona-3-reload/Shadow_of_the_Void_Boss_Guide'],
  tartarusTable:['哔哩哔哩Wiki · 塔尔塔罗斯暗影表','https://wiki.biligame.com/persona/P3R/塔尔塔罗斯'],
  dotesports:['Dot Esports · 塔尔塔罗斯守卫弱点表','https://dotesports.com/persona/news/all-tartarus-bosses-in-persona-3-reload-and-how-to-beat-them'],
  gorilla:['P3R攻略wiki（日）· 守卫弱点与推荐等级','https://persona3.gorillawiki.jp/entry/104'],
  chidori:['Game8 · 千鸟打法','https://game8.co/games/Persona-3-Reload/archives/471918']
};

export const enemies=[
  // ── 主线 / 满月 BOSS ──────────────────────────────────────────────
  {
    id:'priestess',name:'女教皇',en:'Priestess',group:'story',level:10,
    where:'5月9日 · 岩户台站',scheduleDates:['5.9'],
    weak:[],resist:[],nulls:['冰'],repel:[],drain:[],
    threat:'倒计时',
    tactics:['没有稳定属性弱点，别为了找弱点反复换人；直接用火/电/风与物理集火。','由加莉的风、顺平的物理与火最顺手；冰属性会被无效，别浪费回合。','战斗有倒计时提示，优先保证输出与回复，不要在无效属性上浪费回合。'],
    team:'由加莉 + 顺平 + 主角（火/物理）',source:'fullMoon'
  },
  {
    id:'emperor',name:'皇帝',en:'Emperor',group:'story',level:16,
    where:'6月8日 · 塔尔塔罗斯',scheduleDates:['6.8'],
    weak:['火','冰','电','风'],resist:['斩击'],nulls:['打击','贯通','光','暗'],repel:[],drain:[],
    threat:'范式转换 · 每次仅一个元素弱点 · 物理/光暗无效',
    tactics:['会用「范式转换」改变属性耐性：四属性轮流成为唯一弱点，其余元素被无效。','每回合让美鹤用分析确认当前弱点，再切换对应属性攻击；斩击被耐性，打击/贯通与光暗无效。','主角带多属性技能面具；全员打同一个弱点触发总攻击比硬拼更高效。'],
    team:'主角（多属性）+ 顺平 + 真田',source:'emperorEmpress'
  },
  {
    id:'empress',name:'皇后',en:'Empress',group:'story',level:16,
    where:'6月8日 · 塔尔塔罗斯',scheduleDates:['6.8'],
    weak:['斩击','打击','贯通'],resist:[],nulls:['火','冰','电','风','光','暗'],repel:[],drain:[],
    threat:'范式转换 · 六属性无效 · 物理弱点轮换',
    tactics:['六属性魔法全部无效，但物理攻击是主要突破口；斩击/打击/贯通同样会随「范式转换」轮换，每次只暴露一个弱点。','顺平与真田的物理技、主角的物理面具可以稳定打出倒地；看美鹤的分析结果切换物理属性。','和皇帝一起打时优先用总攻击收掉低血线的一体。'],
    team:'顺平 + 真田 + 主角（物理）',source:'emperorEmpress'
  },
  {
    id:'hierophant',name:'教皇',en:'Hierophant',group:'story',level:24,
    where:'7月7日 · 白川大道',scheduleDates:['7.7'],
    weak:[],resist:[],nulls:['光','暗'],repel:[],drain:[],
    threat:'光暗无效 · 恐惧',
    tactics:['光与暗无效，别带纯即死流；用冰/电/风与物理输出。','恐惧异常会打乱节奏，带解除异常的道具或让由加莉用 Patra 及时处理。','它会用 Makouga 打光属性群攻，带光耐性/无效面具，并用减攻减防稳住输出节奏。'],
    team:'主角（冰/电）+ 顺平 + 由加莉',source:'fullMoon'
  },
  {
    id:'lovers',name:'恋人',en:'Lovers',group:'story',level:25,
    where:'7月7日 · 白川大道',scheduleDates:['7.7'],
    weak:[],resist:['贯通','电'],nulls:['火'],repel:[],drain:[],
    threat:'火无效 · 贯通/电耐性 · 频繁魅惑',
    tactics:['没有属性弱点；火无效、贯通与电耐性，用冰/风/物理输出。','主角带冰/风面具主攻，由加莉管回复，风花负责分析；别用火、贯通与电。','它会用范围魅惑让我方倒戈，带解魅惑道具或让由加莉及时处理；倒地后立刻总攻击缩短战斗。'],
    team:'主角（冰）+ 由加莉（回复）+ 风花（分析）',source:'fullMoon'
  },
  {
    id:'tank-form',name:'战车形态暗影',en:'Tank-Form Shadow',group:'story',level:34,
    where:'8月6日 · 地下基地',scheduleDates:['8.6'],
    weak:[],resist:['斩击','打击','贯通','火','冰','电','风','光','暗'],nulls:[],repel:[],drain:[],
    threat:'全属性耐性 · 装填 · 分身',
    tactics:['几乎所有属性都耐性，先用神通法削耐性再输出。','提示「装填」时全员防御，硬吃高伤炮击非常危险。','残血会分身，需要同时击杀；留神通法或万能伤害收尾。'],
    team:'主角（神通法）+ 埃癸斯 + 风花',source:'fullMoon'
  },
  {
    id:'chariot',name:'战车',en:'Chariot',group:'story',level:34,
    where:'8月6日 · 地下基地',scheduleDates:['8.6'],
    weak:[],resist:['斩击','打击','贯通'],nulls:[],repel:[],drain:[],
    threat:'物理耐性 · 无属性弱点',
    tactics:['物理伤害被耐性，改用火/冰/电/风魔法输出；它没有属性弱点，靠伤害硬打。','顺平火、真田电、由加莉风，主角补冰；用增益与减防提高魔法伤害。','与战车形态暗影同日，先把回复道具与SP留到后半段。'],
    team:'顺平（火）+ 真田（电）+ 由加莉（风）',source:'fullMoon'
  },
  {
    id:'justice',name:'正义',en:'Justice',group:'story',level:34,
    where:'8月6日 · 地下基地',scheduleDates:['8.6'],
    weak:[],resist:['火','冰','电','风','光','暗'],nulls:[],repel:[],drain:[],
    threat:'魔法耐性 · 物理输出',
    tactics:['魔法被耐性，物理攻击更有效。','真田、顺平、埃癸斯的物理技可以稳定造成伤害。','它行动前会蓄力，留意风花提示，必要时用防御或减攻应对。'],
    team:'真田（打击）+ 顺平（斩击）+ 埃癸斯（贯通）',source:'fullMoon'
  },
  {
    id:'hermit',name:'隐者',en:'Hermit',group:'story',level:41,
    where:'9月5日 · 桐叶购物中心',scheduleDates:['9.5'],
    weak:[],resist:[],nulls:['电','风','暗'],repel:[],drain:[],
    threat:'充电 · 电/风/暗无效 · 无弱点',
    tactics:['没有属性弱点，电、风、暗无效；用火/冰与物理输出。','它只会用电属性攻击，由加莉与埃癸斯弱电别带；真田电耐性最稳，配雷属性饰品。','看到「Initiate Charging」就用神通法或中高威力技能打断，充能成功后会打出毁灭性电击。'],
    team:'顺平（火）+ 真田（电耐性）+ 主角（冰）',source:'fullMoon'
  },
  {
    id:'fortune',name:'命运',en:'Fortune',group:'story',level:48,
    where:'10月4日 · 岩户台站',scheduleDates:['10.4'],
    weak:['打击','电'],resist:[],nulls:[],repel:[],drain:['火','冰','风','光'],
    threat:'吸收火冰风光 · 弱点打击/电击',
    tactics:['火/冰/风/光会被吸收，千万别用这些属性回血。','真田的电击与打击系输出最稳，主角用电系面具补伤害。','风花分析后全员转电击，倒地总攻击是主要输出窗口。'],
    team:'真田（电）+ 主角（电）+ 风花',source:'fullMoon'
  },
  {
    id:'strength',name:'力量',en:'Strength',group:'story',level:48,
    where:'10月4日 · 岩户台站',scheduleDates:['10.4'],
    weak:[],resist:['斩击','贯通'],nulls:[],repel:['打击'],drain:[],
    threat:'反射打击 · 无属性弱点',
    tactics:['打击会被反射，斩击与贯通也被耐性；改用火/冰/电/风魔法或万能。','它没有属性弱点，靠增益后的高威力魔法与神通法硬打。','和命运同日，先把SP留给两场；命运吸火冰风光，注意别用错属性。'],
    team:'顺平（火）+ 真田（电）+ 由加莉（风）',source:'fullMoon'
  },
  {
    id:'jin-takaya',name:'白户阵与榊贵隆也',en:'Jin & Takaya',group:'story',level:53,
    where:'11月3日 · 月光桥',scheduleDates:['11.3'],
    weak:[],resist:[],nulls:[],repel:['火','暗','光'],drain:['暗'],
    threat:'白户阵反射火/暗 · 榊贵隆也反射光、吸收暗',
    tactics:['白户阵反射火与暗，榊贵隆也反射光、吸收暗；用冰/电/风或物理。','先集火白户阵，他会给榊贵隆也叠增益；两人都没有属性弱点，靠暴击与总攻击推进。','榊贵隆也会放光暗即死，带 Homunculus 或光暗耐性面具；同一晚还有倒吊人战，留好SP与回复。'],
    team:'主角（冰/电）+ 由加莉 + 真田',source:'fullMoon'
  },
  {
    id:'hanged-man',name:'倒吊人',en:'Hanged Man',group:'story',level:54,
    where:'11月3日 · 月光桥',scheduleDates:['11.3'],
    weak:[],resist:['打击'],nulls:['火'],repel:['暗'],drain:[],
    threat:'火无效 · 暗反射 · 无弱点',
    tactics:['没有属性弱点；火无效、暗反射、打击耐性，用冰/电/风/光与贯通输出。','它会召唤三座小像，按左（弱打击）、中（弱斩击）、右（弱贯通）清掉后才能打本体。','看到它用「Grim Transcendence」叠增益就用 Dekaja 拆掉，别让下一次攻击吃到强化。'],
    team:'主角（电/冰）+ 顺平 + 风花',source:'fullMoon'
  },
  {
    id:'chidori',name:'千鸟',en:'Chidori Yoshino',group:'story',level:56,
    where:'11月22日 · 塔尔塔罗斯外',scheduleDates:['11.22'],
    weak:[],resist:[],nulls:[],repel:[],drain:['火'],
    threat:'火焰吸收 · 神经斩混乱 · 剧情战',
    tactics:['火属性会被吸收，别用火；主要威胁是 Maragidyne（火）与 Neuro Slash（斩击+混乱）。','先完成顺平 11 月羁绊剧场并送花，战斗只需撑过数回合就会自动结束。','未完成羁绊剧场时正常击破：带火/斩耐性防具与解混乱道具，由加莉负责回复。'],
    team:'虎狼丸（火无效）+ 由加莉（回复）+ 埃癸斯',source:'chidori'
  },
  {
    id:'jin-final',name:'白户阵（终局）',en:'Jin Shirato',group:'story',level:74,
    where:'1月31日 · 塔尔塔罗斯',scheduleDates:['1.31','1月中下旬'],
    weak:[],resist:[],nulls:[],repel:['火','暗'],drain:[],
    threat:'火/暗反射 · 终盘连战',
    tactics:['火与暗会被反射，改用冰/电/风或物理。','终局连续战斗，开打前备足全员回复与SP道具。','优先用神通法压血线，避免战斗拖长导致资源耗尽。'],
    team:'主角（神通法）+ 全队均衡',source:'fullMoon'
  },
  {
    id:'takaya-final',name:'榊贵隆也（终局）',en:'Takaya Sakaki',group:'story',level:75,
    where:'1月31日 · 塔尔塔罗斯',scheduleDates:['1.31','1月中下旬'],
    weak:[],resist:[],nulls:[],repel:['光'],drain:['暗'],
    threat:'光反射 · 暗吸收',
    tactics:['光被反射、暗被吸收，用火/冰/电/风或物理。','第2回合起会用 Soul Drain 抽干SP，魔法输出别全压上；用物理与神通法更稳。','会放 Mamudoon 与 Ghastly Wail，带 Homunculus 与解恐惧手段；虎狼丸免疫暗最稳。'],
    team:'主角（多属性/物理）+ 埃癸斯 + 由加莉（解异常）',source:'fullMoon'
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
    weak:['电'],resist:['斩击','打击','风'],nulls:[],repel:[],drain:[],
    threat:'前期电弱点 · 物理耐性',
    tactics:['弱电，主角带 Zio 系面具打弱点；4月22日时真田还没入队，别指望他。','斩击、打击和风都被耐性，别用物理或风属性补刀。','4月22日会顺路打到，提前带好电系技能省时间。'],
    team:'主角（电）+ 由加莉/顺平',source:'guardians'
  },
  {
    id:'will-o-wisp-raven',name:'鬼火渡鸦',en:"Will O' Wisp Raven",group:'guardian',level:12,
    where:'Arqa · 28F',scheduleDates:['5.23'],
    weak:['冰'],resist:['风'],nulls:[],repel:[],drain:['火'],
    threat:'吸收火 · 弱冰 · 风耐性',
    tactics:['火会被吸收，千万别用火属性输出或回血。','弱冰，用冰属性打倒地触发总攻击；同场的雷鹰弱风与贯通，先清小怪。','5月23日推进到43F时会经过，顺手解决即可。'],
    team:'主角（冰）+ 由加莉（风）',source:'guardians'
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
    id:'disturbing-dice',name:'动乱之骰',en:'Disturbing Dice',group:'guardian',level:17,
    where:'Arqa · 36F',scheduleDates:['5.23'],
    weak:[],resist:['火'],nulls:[],repel:[],drain:[],
    threat:'给全队上暴击增益 · 火耐性',
    tactics:['没有弱点、火耐性，用物理/冰/电/风稳定输出。','它会用 Revolution 提高双方暴击，暴击后伤害很高，注意保持血量。','先清两名「杀戮双子」（弱电/光、耐暗），再集中打本体。'],
    team:'真田（电）+ 主角（冰/风）',source:'gorilla'
  },
  {
    id:'clairvoyant-relic',name:'看破之雕像',en:'Clairvoyant Relic',group:'guardian',level:18,
    where:'Arqa · 42F',scheduleDates:['5.23'],
    weak:[],resist:[],nulls:['光','暗'],repel:[],drain:[],
    threat:'无弱点 · 会看破我方弱点',
    tactics:['没有弱点、光暗无效；它会先分析并专打我方的弱点属性。','主角带能抗住火/冰/电/风的多种面具，队友也尽量补抗性。','用物理与万能稳定输出，被降防后及时用 Dekunda。'],
    team:'主角（多属性）+ 美鹤（分析）',source:'gorilla'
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
    id:'lascivious-lady',name:'淫奔贵妇',en:'Lascivious Lady',group:'guardian',level:22,
    where:'Arqa · 54F',scheduleDates:['6.23'],
    weak:[],resist:[],nulls:['火','冰','电','风','光','暗'],repel:[],drain:[],
    threat:'全魔法无效 · 魅惑/混乱/动摇',
    tactics:['六属性魔法全部无效，只用物理与万能；普攻也可以。','先清「放荡巨灵」（弱风），它会给自己上攻击增益并打乱节奏。','本体频繁施加魅惑、混乱与动摇，带全体解异常或让由加莉及时处理。'],
    team:'由加莉（风/解异常）+ 真田（打击）+ 顺平',source:'gorilla'
  },
  {
    id:'fleetfooted-cavalry',name:'疾驰骑兵',en:'Fleetfooted Cavalry',group:'guardian',level:23,
    where:'Arqa · 60F',scheduleDates:['6.23'],
    weak:[],resist:[],nulls:['光','暗'],repel:[],drain:['风'],
    threat:'吸收疾风 · 光暗无效 · 长期战',
    tactics:['风会被吸收、光暗无效，没有弱点；用物理/火/冰/电与万能磨血。','它会用 Maha-sukunda 降我方命中回避，并以贯通连射压制；先给自己上命中与防御增益。','这是 6 月前的持久战，备足回复与 SP 道具再进。'],
    team:'真田 + 埃癸斯 + 由加莉（回复）',source:'gorilla'
  },
  {
    id:'ochlocratic-sand',name:'众愚沙漏',en:'Ochlocratic Sand',group:'guardian',level:30,
    where:'Yabbashah · 77F',scheduleDates:['8.4'],
    weak:['冰'],resist:['光','暗'],nulls:['电','风'],repel:['火'],drain:[],
    threat:'火反射 · 电风无效 · 三体',
    tactics:['只有冰是弱点；火会反射，电与风无效，别打错属性。','三体同场，用范围冰魔法逐个打倒地，再总攻击。','光暗被耐性，即死流不划算；物理可作为副输出。'],
    team:'主角（冰）+ 由加莉 + 风花',source:'gorilla'
  },
  {
    id:'arcanist-decapitator',name:'禁术师断头',en:'Arcanist Decapitator',group:'guardian',level:32,
    where:'Yabbashah · 82F',scheduleDates:['8.4'],
    weak:[],resist:[],nulls:['冰','风'],repel:[],drain:[],
    threat:'冰风无效 · 双监督者护卫',
    tactics:['没有弱点、冰风无效；用火/电与物理/万能。','先打「热之监督者」与「天之监督者」：前者弱电/风，后者弱火/冰。','本体魔法多样，优先用减攻与回复顶住第一轮，再逐个清护卫。'],
    team:'主角（火/电）+ 真田 + 风花',source:'gorilla'
  },
  {
    id:'tome-of-atrophy',name:'衰退禁书',en:'Tome of Atrophy',group:'guardian',level:34,
    where:'Yabbashah · 90F',scheduleDates:['8.4'],
    weak:['火'],resist:[],nulls:['电'],repel:[],drain:[],
    threat:'弱火 · 电无效 · 群体减益',
    tactics:['弱火、电无效，用火属性优先打掉它。','它会用 Maha-tarunda/sukunda/rakunda 连续削弱全队，打完记得用 Dekunda 清理。','与「逸脱死刑囚」两连战，先解决禁书再打死刑囚。'],
    team:'顺平（火）+ 真田 + 风花',source:'gorilla'
  },
  {
    id:'deviant-convict',name:'逸脱死刑囚',en:'Deviant Convict',group:'guardian',level:34,
    where:'Yabbashah · 90F',scheduleDates:['8.4'],
    weak:[],resist:[],nulls:[],repel:[],drain:[],
    threat:'无弱点 · 蓄力物理',
    tactics:['没有弱点也没有耐性，纯拼输出与续航。','它会用 Charge 后接金刚发破等群体物理，看到蓄力就让全队防御或上减攻。','先杀衰退禁书，再集中物理/万能打它；保留神通法收尾。'],
    team:'埃癸斯（贯通）+ 顺平（斩击）+ 由加莉',source:'gorilla'
  },
  {
    id:'controlling-partner',name:'束缚伙伴',en:'Controlling Partner',group:'guardian',level:35,
    where:'Yabbashah · 91F',scheduleDates:['8.4'],
    weak:[],resist:[],nulls:['斩击','打击','光','暗'],repel:[],drain:[],
    threat:'物理/光暗无效 · 给同伴回血',
    tactics:['斩击、打击、光、暗无效；用贯通/火/冰/电/风。','它会不断给「依存伙伴」回血与加攻，优先集火束缚伙伴。','两名同场，先控住依存伙伴（弱贯通），再转火本体。'],
    team:'埃癸斯（贯通）+ 真田（电）+ 主角',source:'gorilla'
  },
  {
    id:'dependent-partner',name:'依存伙伴',en:'Dependent Partner',group:'guardian',level:35,
    where:'Yabbashah · 91F',scheduleDates:['8.4'],
    weak:['贯通'],resist:[],nulls:['火','冰','电','风','光','暗'],repel:[],drain:[],
    threat:'弱贯通 · 全魔法无效 · 魔法反射',
    tactics:['六属性魔法全部无效，只有贯通是弱点；用埃癸斯或真田的贯通技。','它会给自己上 Makarakarn（魔法反射），看到反射罩就停魔法。','与束缚伙伴互相回血，优先打断回血再逐个击破。'],
    team:'埃癸斯（贯通）+ 真田（打击）',source:'gorilla'
  },
  {
    id:'venomous-magus',name:'剧毒术师',en:'Venomous Magus',group:'guardian',level:36,
    where:'Yabbashah · 99F',scheduleDates:['8.20'],
    weak:['电'],resist:[],nulls:['火','风'],repel:[],drain:[],
    threat:'中毒 · 火风无效',
    tactics:['弱电，用真田或电系面具打倒地。','会施加中毒，带解毒道具或让由加莉用解除异常技能。','火与风无效，别用这两种属性浪费回合。'],
    team:'真田（电）+ 由加莉（解除异常）',source:'venomous'
  },
  {
    id:'five-fingers',name:'五指之疫',en:'Five Fingers of Blight',group:'guardian',level:36,
    where:'Yabbashah · 99F',scheduleDates:['8.20'],
    weak:['暗'],resist:[],nulls:['冰'],repel:[],drain:[],
    threat:'给本体加增益 · 弱暗',
    tactics:['五指只弱暗且无效冰，用暗属性或神通法优先清掉。','它们会给剧毒术师加增益、给我方上减益，先处理能显著降低压力。','清完小怪再集火本体，更容易稳定触发总攻击。'],
    team:'主角（暗）+ 神通法',source:'venomous'
  },
  {
    id:'bloody-maria',name:'血腥圣母',en:'Bloody Maria',group:'guardian',level:37,
    where:'Yabbashah · 105F',scheduleDates:['8.20'],
    weak:['贯通'],resist:[],nulls:['火','冰','电','风','光','暗'],repel:[],drain:[],
    threat:'全魔法无效 · 贯通弱点',
    tactics:['六属性魔法全部无效，建议用物理贯通输出。','埃癸斯的贯通技最合适，真田用打击补伤害。','与处刑之冠同层，先解决会吸风的那体再慢慢打。'],
    team:'埃癸斯（贯通）+ 真田（打击）',source:'guardians'
  },
  {
    id:'executioners-crown',name:'处刑之冠',en:"Executioner's Crown",group:'guardian',level:37,
    where:'Yabbashah · 105F',scheduleDates:['8.20'],
    weak:['火'],resist:[],nulls:['光'],repel:[],drain:['风'],
    threat:'吸收风 · 弱点火',
    tactics:['弱火，风会被吸收，别用风属性。','光无效，用火属性打倒地后接总攻击。','和血腥圣母同层，队伍里同时带贯通与火最稳。'],
    team:'顺平（火）+ 真田（打击）',source:'guardians'
  },
  {
    id:'imposing-skyscraper',name:'威严摩天楼',en:'Imposing Skyscraper',group:'guardian',level:39,
    where:'Yabbashah · 112F',scheduleDates:['8.20'],
    weak:[],resist:['贯通','风'],nulls:[],repel:[],drain:['电'],
    threat:'吸收电 · 贯通/风耐性',
    tactics:['电会被吸收，贯通与风也被耐性；用火/冰或斩击、打击。','它防御很高，先上攻击增益再用神通法压血。','112F附近宝箱与失踪者较多，打完记得继续推进。'],
    team:'顺平（火）+ 由加莉（风）+ 风花（分析）',source:'guardians'
  },
  {
    id:'rampaging-sand',name:'暴走沙尘',en:'Rampaging Sand',group:'guardian',level:43,
    where:'Tziah · 125F',scheduleDates:['9.11'],
    weak:['打击'],resist:['火','冰','电','风'],nulls:[],repel:[],drain:[],
    threat:'四属性耐性 · 打击弱点',
    tactics:['四属性耐性，改用打击系物理。','只有真田的打击技能触发弱点，其他人别在无效属性上浪费回合。','先解除自身减益，再打弱点触发总攻击。'],
    team:'真田（打击）+ 顺平（火）',source:'guardians'
  },
  {
    id:'heartless-relic',name:'无情雕像',en:'Heartless Relic',group:'guardian',level:45,
    where:'Tziah · 125F',scheduleDates:['9.11'],
    weak:['电'],resist:['光','暗'],nulls:[],repel:[],drain:[],
    threat:'弱电 · 团队增益 · 万能伤害',
    tactics:['弱电，真田的电击可以稳定打倒地；光暗被耐性，别用即死。','它会给自己和同伴上攻防增益，并用 Megido 打万能伤害，优先用 Dekaja 拆增益。','与两只暴走沙尘同场，先解决弱打击的沙尘，再集中电击收掉本体。'],
    team:'真田（电）+ 风花（分析）',source:'gorilla'
  },
  {
    id:'raging-turret',name:'狂暴炮台',en:'Raging Turret',group:'guardian',level:43,
    where:'Tziah · 126F',scheduleDates:['9.11'],
    weak:['风'],resist:[],nulls:['斩击'],repel:[],drain:[],
    threat:'子弹预告 · 自我增益 · 斩击无效',
    tactics:['弱风，用风属性打倒地；斩击无效，别浪费回合在斩击上。','看子弹数判断行动：3发是增益、2发是蓄力重击、1发是全体热浪；对应防御或解除增益。','防御很高，先上攻防增益再开神通法。'],
    team:'主角（风）+ 风花 + 真田',source:'ragingTurret'
  },
  {
    id:'terminal-table',name:'终端之桌',en:'Terminal Table',group:'guardian',level:44,
    where:'Tziah · 132F',scheduleDates:['9.11'],
    weak:[],resist:[],nulls:['打击'],repel:[],drain:['光'],
    threat:'光吸收 · 即死 · 无弱点',
    tactics:['光会被吸收，别用光属性；它会放 Hamaon 即死，主角带光无效/反射面具。','没有弱点，用斩击与贯通集火，或神通法绕过耐性。','被降防后立刻用 Dekunda 解除，别让即死与减益叠在一起。'],
    team:'主角（光无效）+ 顺平（斩击）+ 埃癸斯（贯通）',source:'dotesports'
  },
  {
    id:'jotun-of-authority',name:'独裁百手巨人',en:'Jotun of Authority',group:'guardian',level:50,
    where:'Tziah · 136F',scheduleDates:['9.11'],
    weak:['冰'],resist:[],nulls:['火'],repel:[],drain:['斩击'],
    threat:'斩击吸收 · 双手辅助',
    tactics:['斩击会被吸收，改用冰/电/打击或魔法。','先处理双手：盲从左手弱火（光反射）、肃清右手弱电（暗反射），清完再集中冰属性打本体。','双手会给我方上减益，及时用 Dekunda 清理。'],
    team:'主角（冰/火/电）+ 真田',source:'gorilla'
  },
  {
    id:'isolated-castle',name:'丧失孤城',en:'Isolated Castle',group:'guardian',level:51,
    where:'Tziah · 143F',scheduleDates:['9.11'],
    weak:[],resist:[],nulls:['火','冰','电','风','光','暗'],repel:[],drain:[],
    threat:'全魔法无效 · 物理硬拼',
    tactics:['六属性魔法全部无效，只用物理与万能。','会用 Concentrate 后的 -dyne 魔法与 Mad Assault，保持攻防增益与回复。','没有弱点，靠暴击、神通法与 Charge 后的物理大招推进。'],
    team:'顺平（斩击）+ 埃癸斯（贯通）+ 真田（打击）',source:'gorilla'
  },
  {
    id:'pagoda-of-disaster',name:'天灾楼阁',en:'Pagoda of Disaster',group:'guardian',level:53,
    where:'Tziah · 151F',scheduleDates:['10.8'],
    weak:['打击'],resist:[],nulls:[],repel:[],drain:['电','风'],
    threat:'电风吸收 · 打击弱点',
    tactics:['电与风会被吸收，改用打击或火/冰。','先清两本「迫害禁书」（弱暗、吸冰），再集火本体。','本体没有群体高压技能，稳扎稳打即可。'],
    team:'真田（打击）+ 主角（暗）',source:'gorilla'
  },
  {
    id:'dancing-beast-wheel',name:'剑舞兽车轮',en:'Dancing Beast Wheel',group:'guardian',level:53,
    where:'Tziah · 155F',scheduleDates:['10.8'],
    weak:[],resist:['光'],nulls:['冰'],repel:[],drain:[],
    threat:'冰无效 · 物理连击',
    tactics:['冰无效、光耐性，改用火/电/风/暗或物理。','会连续使用斩击/打击的群体技能并上 Heat Riser，注意防御与减攻。','没有弱点，优先保命，靠神通法与增益后的物理输出磨血。'],
    team:'顺平 + 真田 + 由加莉（回复）',source:'gorilla'
  },
  {
    id:'demented-knight',name:'禁忌狂骑士',en:'Demented Knight',group:'guardian',level:54,
    where:'Tziah · 161F',scheduleDates:['10.8'],
    weak:['风'],resist:[],nulls:['贯通','火'],repel:[],drain:[],
    threat:'两名 · 风弱点 · 魔法强化',
    tactics:['两名骑士都弱风，用范围风属性同时打倒地，再总攻击。','贯通与火无效，别用这两类攻击；它们会 Concentrate 后放 Eigaon。','优先用多段风魔法压低两名血线，避免被逐个击破。'],
    team:'由加莉（风）+ 主角（风）+ 风花',source:'gorilla'
  },
  {
    id:'cruel-greatsword',name:'暴虐大剑',en:'Cruel Greatsword',group:'guardian',level:55,
    where:'Tziah · 170F',scheduleDates:['10.8'],
    weak:['光'],resist:[],nulls:['斩击','暗'],repel:[],drain:[],
    threat:'斩击/暗无效 · 蛇群辅助',
    tactics:['斩击与暗无效，用光、火/冰/电/风或打击。','先清「不条理大蛇」（弱冰、吸火），它们会放毒与魅惑。','本体弱光，Kouga 系与光系神通法最稳。'],
    team:'主角（光/冰）+ 由加莉',source:'gorilla'
  },
  {
    id:'invigorated-gigas',name:'亢奋巨灵',en:'Invigorated Gigas',group:'guardian',level:55,
    where:'Tziah · 171F',scheduleDates:['10.8'],
    weak:[],resist:['冰'],nulls:['光','暗'],repel:[],drain:[],
    threat:'光暗无效 · 自我强化',
    tactics:['光暗无效、冰耐性，用火/电/风或物理。','会用 Heat Riser 与 Revolution 强化自身与暴击，及时用 Dekaja 拆增益。','没有弱点，保持减攻与回复，靠神通法收尾。'],
    team:'顺平（火）+ 真田（电）+ 风花',source:'gorilla'
  },
  {
    id:'cultist-of-the-storm',name:'风暴教祖',en:'Cultist of the Storm',group:'guardian',level:57,
    where:'Harabah · 179F',scheduleDates:['11.21'],
    weak:['暗'],resist:['火'],nulls:['打击'],repel:[],drain:[],
    threat:'弱暗 · 强力疾风',
    tactics:['弱暗，用 Eiga/Eigaon 或暗系神通法打倒地。','打击无效、火耐性；它会用 Concentrate 后的 Garudyne 群攻，注意风耐性。','没有回复手段，速战速决可减少群体风伤压力。'],
    team:'主角（暗）+ 由加莉（风耐性）',source:'gorilla'
  },
  {
    id:'merciless-judge',name:'无情裁判官',en:'Merciless Judge',group:'guardian',level:58,
    where:'Harabah · 184F',scheduleDates:['11.21'],
    weak:[],resist:['电'],nulls:['斩击','打击','冰'],repel:[],drain:[],
    threat:'无弱点 · 冰群体魔法 · 与大剑同场',
    tactics:['没有弱点，斩击/打击/冰无效、电耐性，用火/风/暗或万能。','先打「执行大剑」（弱火），避免它持续放电；别用光/电打大剑。','裁判官会放冰系群体魔法，先上减攻与冰耐性再打。'],
    team:'主角（万能/火）+ 由加莉',source:'gorilla'
  },
  {
    id:'executive-greatsword',name:'执行大剑',en:'Executive Greatsword',group:'guardian',level:58,
    where:'Harabah · 184F',scheduleDates:['11.21'],
    weak:['火'],resist:[],nulls:[],repel:['光'],drain:['电'],
    threat:'弱火 · 光反射 · 电吸收',
    tactics:['弱火，用火属性优先击破；光会反射、电会吸收，绝对别用。','它会用光属性的「神之审判」把我方 HP 减半，速度解决最稳。','击破后再转火裁判官。'],
    team:'顺平（火）+ 真田（电）',source:'gorilla'
  },
  {
    id:'chaos-panzer',name:'混沌战车',en:'Chaos Panzer',group:'guardian',level:64,
    where:'Harabah · 188F',scheduleDates:['11.21'],
    weak:[],resist:[],nulls:['火','风'],repel:['光'],drain:[],
    threat:'光反射 · 火风无效 · 护卫',
    tactics:['光会被反射、火风无效，用物理/电/冰/暗或万能。','先清两名「怨恨监视者」（弱斩击、电耐性、暗无效），再打本体。','本体物理伤害很高，保持防御增益与减攻。'],
    team:'顺平（斩击）+ 埃癸斯 + 由加莉',source:'dotesports'
  },
  {
    id:'necromachinery',name:'亡灵机械',en:'Necromachinery',group:'guardian',level:64,
    where:'Harabah · 193F',scheduleDates:['11.21'],
    weak:[],resist:[],nulls:['斩击','电'],repel:['光'],drain:[],
    threat:'光反射 · 斩击/电无效',
    tactics:['斩击与电无效、光反射，用打击、贯通、火/冰/风/暗或万能。','没有弱点，靠神通法与万能伤害推进。','它会用光属性技能，带光耐性/无效面具，先上 Sylphid Aura 再开打。'],
    team:'埃癸斯（贯通）+ 真田（打击）+ 风花',source:'dotesports'
  },
  {
    id:'icebreaker-lion',name:'破冰狮子',en:'Icebreaker Lion',group:'guardian',level:66,
    where:'Harabah · 203F',scheduleDates:['12.19'],
    weak:['火'],resist:['暗'],nulls:['打击','冰'],repel:[],drain:[],
    threat:'弱火 · 打击/冰无效',
    tactics:['弱火，用火属性集中输出；打击与冰无效，别浪费回合。','先击破同场的「不幸丘比特」，它会反射光、吸收火。','狮子本身伤害高，保持回复与减攻。'],
    team:'顺平（火）+ 埃癸斯（贯通）',source:'dotesports'
  },
  {
    id:'luckless-cupid',name:'不幸丘比特',en:'Luckless Cupid',group:'guardian',level:66,
    where:'Harabah · 203F',scheduleDates:['12.19'],
    weak:['电'],resist:[],nulls:[],repel:['光'],drain:['火'],
    threat:'弱电 · 光反射 · 火吸收',
    tactics:['弱电，先用真田的雷击击破；光会反射、火会吸收，别用。','它会给「破冰狮子」上增益，优先处理。','击破后再转火狮子。'],
    team:'真田（电）+ 主角',source:'dotesports'
  },
  {
    id:'blazing-middle-sibling',name:'燃烧次兄',en:'Blazing Middle Sibling',group:'guardian',level:69,
    where:'Harabah · 212F',scheduleDates:['12.19'],
    weak:['冰'],resist:[],nulls:[],repel:['火'],drain:[],
    threat:'弱冰 · 火反射 · 三兄妹',
    tactics:['弱冰，用 Bufudyne 等冰系技能集中打它。','火会被反射，别用火属性。','三兄妹同场，先解决次兄与幼弟，最后处理长兄。'],
    team:'主角（冰）+ 美鹤',source:'dotesports'
  },
  {
    id:'deadly-eldest-sibling',name:'死亡长兄',en:'Deadly Eldest Sibling',group:'guardian',level:69,
    where:'Harabah · 212F',scheduleDates:['12.19'],
    weak:[],resist:[],nulls:[],repel:['暗'],drain:['冰','风'],
    threat:'无弱点 · 吸冰风 · 恐惧',
    tactics:['没有弱点，冰与风会被吸收、暗会反射；用物理与万能。','它会给全队上恐惧，带 Me Patra / Amrita Shower 及时解除。','用 Deathbound 等群体物理同时压低三兄妹，再逐个收尾。'],
    team:'埃癸斯（贯通）+ 顺平（斩击）',source:'dotesports'
  },
  {
    id:'voltaic-youngest-sibling',name:'雷电幼弟',en:'Voltaic Youngest Sibling',group:'guardian',level:69,
    where:'Harabah · 212F',scheduleDates:['12.19'],
    weak:['风'],resist:[],nulls:[],repel:['电'],drain:[],
    threat:'弱风 · 电反射 · 三兄妹',
    tactics:['弱风，用 Garudyne 等风系技能打倒地。','电会被反射，别用雷属性。','先与燃烧次兄一起清掉，再集火死亡长兄。'],
    team:'由加莉（风）+ 主角',source:'dotesports'
  },
  {
    id:'scornful-dice',name:'斥责骰子',en:'Scornful Dice',group:'guardian',level:70,
    where:'Harabah · 218F',scheduleDates:['12.19'],
    weak:[],resist:[],nulls:[],repel:[],drain:['斩击','打击','贯通'],
    threat:'物理全吸收 · 愤怒',
    tactics:['斩击/打击/贯通全部被吸收，只用魔法与神通法，普攻都不要点。','会给全队上愤怒，愤怒状态下队友会自动普攻给它回血，必须立刻用 Me Patra / Amrita Shower 解除。','先减攻防再输出，由加莉的 Tranquility 提升魔法伤害后集中爆发。'],
    team:'由加莉 + 风花 + 主角（魔法）',source:'scornfulDice'
  },
  {
    id:'minotaur-nulla',name:'牛头怪·无',en:'Minotaur Nulla',group:'guardian',level:71,
    where:'Harabah · 225F',scheduleDates:['12.19'],
    weak:[],resist:['光'],nulls:['电'],repel:['打击'],drain:[],
    threat:'打击反射 · 电无效 · 自我强化',
    tactics:['打击会被反射、电无效、光耐性，用斩击/贯通/火/冰/风/暗或万能。','它会用 Heat Riser 强化自身，及时 Dekaja 或 Debilitate。','先 Charge 再用 Brave Blade 等斩击大招，效率最高。'],
    team:'埃癸斯（贯通）+ 风花',source:'dotesports'
  },
  {
    id:'obsessive-sand',name:'执念之沙',en:'Obsessive Sand',group:'guardian',level:73,
    where:'Adamah · 230F',scheduleDates:['1月中下旬'],
    weak:[],resist:['火','冰','电','风','光','暗'],nulls:[],repel:[],drain:[],
    threat:'全魔法耐性 · 自我全回复',
    tactics:['六属性魔法全部被耐性，只用物理与万能。','它会用 Diarahan 回满血，必须用 Charge + Brave Blade / 神通法在回复前爆发。','先上攻防增益与减攻，避免被拖进长期消耗。'],
    team:'顺平（斩击）+ 埃癸斯（贯通）+ 真田（打击）',source:'dotesports'
  },
  {
    id:'comeback-castle',name:'复仇城堡',en:'Comeback Castle',group:'guardian',level:74,
    where:'Adamah · 230F',scheduleDates:['1月中下旬'],
    weak:[],resist:['冰','电'],nulls:[],repel:['斩击'],drain:[],
    threat:'反射斩击 · 中毒',
    tactics:['斩击会被反射，改用打击/贯通或魔法。','会施加中毒，由加莉或解毒道具要准备好。','终盘守卫防御高，先上增益再开神通法。'],
    team:'主角（神通法）+ 由加莉',source:'comeback'
  },
  {
    id:'foot-soldier',name:'步兵暗影',en:'Foot Soldier',group:'guardian',level:74,
    where:'Adamah · 230F',scheduleDates:['1月中下旬'],
    weak:['火'],resist:['打击'],nulls:['冰'],repel:['贯通'],drain:['光'],
    threat:'弱火 · 反射贯通',
    tactics:['弱火，顺平负责打弱点。','贯通被反射，光会被吸收；不要用这两类攻击。','与复仇城堡同场，先集火小怪降低压力。'],
    team:'顺平（火）+ 由加莉',source:'comeback'
  },
  {
    id:'mage-soldier',name:'魔术兵',en:'Mage Soldier',group:'guardian',level:74,
    where:'Adamah · 230F',scheduleDates:['1月中下旬'],
    weak:['贯通'],resist:['电'],nulls:['风'],repel:['火'],drain:['暗'],
    threat:'弱贯通 · 反射火',
    tactics:['弱贯通，埃癸斯或真田的贯通技最合适。','火被反射、暗被吸收，改用火以外的属性或物理。','优先解决魔术兵，避免它持续施法拖长战斗。'],
    team:'埃癸斯（贯通）+ 真田',source:'comeback'
  },
  {
    id:'overseers-of-creation',name:'创造监督者',en:'Overseer of Creation',group:'guardian',level:75,
    where:'Adamah · 241F',scheduleDates:['1月中下旬'],
    weak:[],resist:[],nulls:[],repel:['光','暗'],drain:[],
    threat:'两名 · 光暗反射 · 无弱点',
    tactics:['光与暗都会被反射，别用即死或光暗技能；用物理/火/冰/电/风。','两名都没有弱点，用范围物理与神通法同时压血。','开打前上 Sylphid Aura，保持攻防增益。'],
    team:'顺平（斩击）+ 埃癸斯（贯通）+ 风花',source:'dotesports'
  },
  {
    id:'appropriating-noble',name:'强夺贵族',en:'Appropriating Noble',group:'guardian',level:76,
    where:'Adamah · 246F',scheduleDates:['1月中下旬'],
    weak:['冰'],resist:['打击'],nulls:['光'],repel:[],drain:[],
    threat:'弱冰 · 光无效 · 与侵蚀蛇同场',
    tactics:['弱冰，用美鹤的冰系技能集中输出。','光无效、打击耐性；先处理同场的「侵蚀之蛇」（弱打击、吸火）。','两名都会干扰，优先击破会吸火的蛇，再打贵族。'],
    team:'美鹤（冰）+ 真田（打击）+ 由加莉',source:'dotesports'
  },
  {
    id:'invasive-serpent',name:'侵蚀之蛇',en:'Invasive Serpent',group:'guardian',level:76,
    where:'Adamah · 246F',scheduleDates:['1月中下旬'],
    weak:['打击'],resist:['风'],nulls:[],repel:[],drain:['火'],
    threat:'弱打击 · 火吸收 · 毒',
    tactics:['弱打击，用真田的打击技能优先击破；火会被吸收，别用。','它会放毒雾，带解毒道具或让由加莉及时解除。','击破后再集中冰属性打强夺贵族。'],
    team:'真田（打击）+ 由加莉（解毒）',source:'dotesports'
  },
  {
    id:'high-judge-of-hell',name:'地狱大法官',en:'High Judge of Hell',group:'guardian',level:77,
    where:'Adamah · 247F',scheduleDates:['1月中下旬'],
    weak:[],resist:['斩击','贯通','暗'],nulls:['打击','冰','风'],repel:[],drain:[],
    threat:'多属性无效/耐性 · 无弱点',
    tactics:['斩击/贯通/暗耐性，打击/冰/风无效；用火/电/光或万能。','没有弱点，靠神通法与万能伤害推进，普通攻击也尽量少用。','它会放电，带雷耐性成员或面具。'],
    team:'真田（电）+ 主角（万能）+ 顺平',source:'dotesports'
  },
  {
    id:'cultist-of-death',name:'死亡教祖',en:'Cultist of Death',group:'guardian',level:78,
    where:'Adamah · 253F',scheduleDates:['1月中下旬'],
    weak:['风'],resist:['冰','电'],nulls:[],repel:[],drain:['光','暗'],
    threat:'弱风 · 光暗吸收',
    tactics:['弱风，用由加莉的 Garudyne 集中输出。','光与暗会被吸收，别用即死或光暗技能。','冰与电耐性，改用火/风/万能补伤害。'],
    team:'由加莉（风）+ 真田',source:'dotesports'
  },
  {
    id:'hedonistic-sinner',name:'享乐罪人',en:'Hedonistic Sinner',group:'guardian',level:79,
    where:'Adamah · 254F',scheduleDates:['1月中下旬'],
    weak:[],resist:[],nulls:['火'],repel:['斩击','贯通'],drain:['电'],
    threat:'斩击/贯通反射 · 火无效 · 电吸收',
    tactics:['斩击与贯通会被反射、火无效、电吸收；用打击/冰/风/暗或万能。','它会施加恐惧，带 Me Patra / Amrita Shower 及时解除。','两名同场时用范围打击与神通法同时压血。'],
    team:'真田（打击）+ 由加莉（解异常）',source:'dotesports'
  },
  {
    id:'genocidal-mercenary',name:'杀戮佣兵',en:'Genocidal Mercenary',group:'guardian',level:80,
    where:'Adamah · 255F',scheduleDates:['1月中下旬'],
    weak:[],resist:['斩击'],nulls:[],repel:['打击','电','暗'],drain:['冰'],
    threat:'三属性反射 · 冰吸收 · 无弱点',
    tactics:['打击/电/暗会被反射、冰会吸收，用火/风/光或万能。','没有弱点，先用 Debilitate 或减攻防，再靠神通法爆发。','它会用高伤物理与异常，保持回复与解异常。'],
    team:'主角（万能/火）+ 虎狼丸 + 由加莉',source:'dotesports'
  },

  // ── 蒙纳多 / 终盘 ─────────────────────────────────────────────────
  {
    id:'cowardly-maya',name:'胆小玛雅',en:'Cowardly Maya',group:'monad',level:null,
    where:'Yabbashah · 91F 深层蒙纳多',scheduleDates:['8.4'],
    weak:[],resist:[],nulls:[],repel:[],drain:[],
    threat:'91F 第一场 · 无弱点 · 蓄力后 Megido',
    tactics:['91F 深层蒙纳多有两场固定战（胆小玛雅；暴走驱动器＋呐喊宝冠＋魔法术师），8/4 的奖杯要求全部击破，别打完一场就走。','没有弱点也没有耐性，用物理技拼暴击接总攻击最快；给顺平配 Critical Enhancer / Rebellion 提高暴击率。','它会先 Concentrate 再放 Megido（万能全体），看到蓄力就让全队防御，并用 Tarunda / Rakunda 压低伤害。','开战前用风花的 Sylphid Aura，全队神通法满槽再进。'],
    team:'顺平（暴击物理）+ 美鹤（回复）+ 主角',source:'cowardlyMaya'
  },
  {
    id:'rampage-drive',name:'暴走驱动器三体',en:'Rampage Drive, Shouting Tiara & Magical Magus',group:'monad',level:null,
    where:'Yabbashah · 91F 深层蒙纳多',scheduleDates:['8.4'],
    weak:['打击'],resist:['斩击','贯通','冰','电','风','光','暗'],nulls:['火'],repel:[],drain:[],
    threat:'三体同场 · 先杀呐喊宝冠 · 物魔双抗',
    tactics:['暴走驱动器耐全部物理，呐喊宝冠弱打击、火无效、电耐性，魔法术师耐六属性魔法；三类抗性互相矛盾，别用群体属性乱打。','先杀呐喊宝冠：它会给人上 Makarakarn / Tetrakarn 和攻防速增益，留着会让另外两体很难处理。','暴走驱动器会 Mabufula 后接 Cruel Attack 打倒地目标，别带由加莉（弱电）与真田（弱冰）。','看到反射罩就停手，用 Dekunda 拆增益、Rakunda 降防，逐个击破。'],
    team:'美鹤（冰）+ 埃癸斯（物理）+ 顺平（物理）',source:'rampageDrive'
  },
  {
    id:'dogmatic-tower',name:'教条之塔＆不道德之蛇',en:'Dogmatic Tower & Immoral Snake',group:'monad',level:null,
    where:'Tziah · 143F 深层蒙纳多',scheduleDates:['9.11'],
    weak:['电','冰'],resist:[],nulls:['贯通','光'],repel:[],drain:['火'],
    threat:'电/冰双弱点 · 贯通与光无效 · 放毒',
    tactics:['教条之塔弱电、贯通与光无效；不道德之蛇弱冰、吸火、耐暗，同场还会放毒。','真田的 Zionga 打塔、美鹤的 Bufula/Mabufula 打蛇；带 Amrita Drop 或解毒道具处理中毒。','先把不道德之蛇清掉，避免持续中毒与回血；再集中打塔。','塔会降我方能力，用 Dekunda 清掉后再输出。'],
    team:'真田（电）+ 美鹤（冰）+ 由加莉（回复）',source:'dogmaticTower'
  },
  {
    id:'natural-dancer',name:'自然舞者',en:'Natural Dancer',group:'monad',level:null,
    where:'Tziah · 143F 深层蒙纳多',scheduleDates:['9.11'],
    weak:[],resist:['火','电'],nulls:['风'],repel:[],drain:[],
    threat:'两名同场 · 吸 SP · 风无效',
    tactics:['两名自然舞者同场，没有弱点；风无效、火与电耐性，用物理与万能输出。','它会用 Spirit Drain 抽走 100 SP，别把输出全压在魔法上；带吸魂道具，或让风花用神通法补 SP。','用 Revolution 与暴击装接总攻击；主角的 Jack Brothers 神通法有机会同时打倒地两名。','它会放 Magarula，别带顺平（弱风）；由加莉风耐性更安全。'],
    team:'美鹤（物理/冰）+ 虎狼丸（Revolution）+ 由加莉（回复）',source:'naturalDancer'
  },
  {
    id:'vehement-idol',name:'狂热偶像',en:'Vehement Idol',group:'monad',level:null,
    where:'Tziah · 143F 深层蒙纳多',scheduleDates:['9.11'],
    weak:[],resist:['冰'],nulls:['暗'],repel:[],drain:[],
    threat:'无弱点 · 冰耐性/暗无效 · 火与万能',
    tactics:['没有弱点，冰耐性、暗无效；用物理或火属性打，靠暴击接总攻击。','它会给自己 Tarukaja，并放 Maragion 与 Megidola；用 Dekaja 拆增益、Tarunda/Rakunda 降能力，火耐性饰品减少伤害。','没有弱点就别省神通法，Jack Brothers 可以打倒地。','和自然舞者、教条之塔同在 143F，三场都打完再离开。'],
    team:'顺平（火/物理）+ 虎狼丸（Revolution）+ 由加莉（回复）',source:'vehementIdol'
  },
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
    id:'minotaur-ii',name:'牛头怪II',en:'Minotaur II',group:'monad',level:null,
    where:'Tziah · 171F 深层蒙纳多',scheduleDates:['10.8'],
    weak:[],resist:[],nulls:[],repel:['斩击','打击','贯通'],drain:[],
    threat:'物理全反射 · 愤怒 · 无弱点',
    tactics:['斩击/打击/贯通全部反射，只用魔法与万能，普攻都不要点。','它会施加愤怒，愤怒的队友会不受控普攻然后被反射，必须立刻用 Me Patra / Amrita Shower 解除。','用 Sukunda 降命中、Masukukaja 提回避，减少中愤怒的概率，再集中高威力魔法。','和幽灵/灵体城堡、勇猛骑士同层，171F 的蒙纳多要分几场清完。'],
    team:'主角（魔法）+ 由加莉（解异常）+ 风花',source:'minotaurII'
  },
  {
    id:'intrepid-knight',name:'勇猛骑士＆变化遗物',en:'Intrepid Knight & Change Relic',group:'monad',level:null,
    where:'Tziah · 171F 深层蒙纳多',scheduleDates:['10.8'],
    weak:[],resist:[],nulls:['贯通'],repel:['冰','光','暗'],drain:[],
    threat:'冰/光/暗反射 · 贯通无效 · 无弱点',
    tactics:['勇猛骑士反射冰与光暗、贯通无效；变化遗物无效光暗，两者都没有弱点。','只用斩击/打击、火/电/风或万能；冰、光、暗与贯通都别碰。','变化遗物会降我方能力，用 Dekunda 清；勇猛骑士会给自己上增益，用 Dekaja 拆。','靠暴击接总攻击，主角的 Jack Brothers 可以同时打倒地两体。'],
    team:'顺平（斩击）+ 真田（打击/电）+ 由加莉（Dekunda/回复）',source:'intrepidKnight'
  },
  {
    id:'musha-squad',name:'武者小队',en:'Musha Squad',group:'monad',level:75,
    where:'Adamah · 255F 深层蒙纳多',scheduleDates:['1月中下旬'],
    weak:['冰','风'],resist:['贯通'],nulls:[],repel:['斩击','打击','火','电','暗'],drain:['光','冰','风'],
    threat:'两名弱冰/风 · 全体反斩击 · 两名吸冰/风',
    tactics:['四名武者同场：两名弱冰/风，另两名无弱点并吸收冰/风；全体都反射斩击，另分别反射打击、火、电、暗，其中一名还耐贯通。','范围冰/风会给无弱点的两名回血，只用单体技能点名，或改用神通法做群体输出。','先点名弱冰/风的两个逐个击破，再处理吸收属性的剩下两名。'],
    team:'主角（单体冰/风）+ 神通法',source:'musha'
  },
  {
    id:'bronze-dice',name:'青铜骰子',en:'Bronze Dice',group:'monad',level:40,
    where:'Yabbashah · 117F 深层蒙纳多（第1波）',scheduleDates:['8.20'],
    weak:['电'],resist:[],nulls:['斩击','暗'],repel:[],drain:[],
    threat:'第1波 · 弱电 · 斩击/暗无效',
    tactics:['117F 深层蒙纳多是连续三场、中途不能离开：①青铜骰子＋低语宝冠 ②铁骰子＋沉默之书 ③白金骰子＋低语宝冠＋沉默之书，清完第3波才会出现末箱（恶魔的塔罗牌、艾因之书）。','第1波先处理低语宝冠：它会给全队降攻、降防、降命中；青铜骰子才是输出位，用暗属性即死或 Eiga 速杀宝冠。','青铜骰子弱电，斩击与暗属性无效；真田的 Zionga 能稳定打倒地，别用斩击或暗系浪费回合。','它头顶的数字是下一招预告：1 Maragion（全体火）、2 Mamudoon（全体暗即死）、3 Megidola（万能全体）。看到 2 就上暗无效或用虎狼丸，并随身带 Homunculus。'],
    team:'真田（电）+ 主角（暗）+ 由加莉（回复）',source:'bronzeDice'
  },
  {
    id:'iron-dice',name:'铁骰子',en:'Iron Dice',group:'monad',level:40,
    where:'Yabbashah · 117F 深层蒙纳多（第2波）',scheduleDates:['8.20'],
    weak:['冰'],resist:[],nulls:['电','光'],repel:[],drain:[],
    threat:'第2波 · 弱冰 · 电/光无效',
    tactics:['第2波与沉默之书同场：沉默之书会不断给铁骰子上攻防速增益，先用神通法或由加莉的 Garula 打掉书，再集火骰子。','铁骰子弱冰，美鹤的 Bufula 能稳定打倒地；电与光无效，别用电系或 Hama 系。','头顶数字预告：4 Herculean Strike、5 Gigantic Fist（高伤打击）、6 Eerie Sound（全体恐惧）。看到 5 前先给全队上防御或减攻。','Eerie Sound 造成的恐惧用 Me Patra 清掉，避免队友逃跑把战线拖长。'],
    team:'美鹤（冰）+ 由加莉（风/回复）+ 主角（减攻）',source:'ironDice'
  },
  {
    id:'muttering-tiara',name:'低语宝冠',en:'Muttering Tiara',group:'monad',level:39,
    where:'Yabbashah · 117F 深层蒙纳多（第1、3波）',scheduleDates:['8.20'],
    weak:['暗'],resist:[],nulls:['风'],repel:[],drain:[],
    threat:'第1、3波 · 弱暗 · 风无效',
    tactics:['在第1波和第3波各出场一次；它本身伤害不高，但会连续放 Matarunda、Marakunda、Masukunda，把全队的攻防命中一起拖下去。','弱暗，Mudo / Mudoon 可以开局直接即死；没有即死技能就用 Eiha / Eiga 打倒地接总攻击。','风属性无效，别用 Garula 打它；被降能力后用 Dekunda 一次清干净，再专心输出。'],
    team:'主角（暗）+ 虎狼丸（暗）+ 会 Dekunda 的辅助',source:'bronzeDice'
  },
  {
    id:'platinum-dice',name:'白金骰子',en:'Platinum Dice',group:'monad',level:41,
    where:'Yabbashah · 117F 深层蒙纳多（第3波）',scheduleDates:['8.20'],
    weak:[],resist:[],nulls:['斩击','电','光','暗'],repel:[],drain:[],
    threat:'第3波 · 无弱点 · 斩击/电/光/暗无效',
    tactics:['第3波是 3 体同场：白金骰子＋低语宝冠＋沉默之书；先即死低语宝冠、再速杀沉默之书，最后单挑骰子。','没有弱点，斩击/电/光/暗无效；用打击、贯通、火/冰/风或万能，靠暴击接总攻击提速。','头顶数字 1—6 对应下一招：1 Maragion、2 Mamudoon、3 Megidola、4 Herculean Strike、5 Gigantic Fist、6 Eerie Sound；看到 2 与 5 提前防御或上暗无效。','物防偏高，不要省神通法；沉默之书倒下后伤害才可控，被上增益就靠 Tarunda / Rakunda / Sukunda 抵消。'],
    team:'顺平（物理）+ 主角（万能/减益）+ 虎狼丸（暗无效）',source:'platinumDice'
  },
  {
    id:'silent-book',name:'沉默之书',en:'Silent Book',group:'monad',level:39,
    where:'Yabbashah · 117F 深层蒙纳多（第2、3波）',scheduleDates:['8.20'],
    weak:['风'],resist:[],nulls:['冰'],repel:[],drain:[],
    threat:'第2、3波 · 弱风 · 冰无效',
    tactics:['第2波辅助铁骰子、第3波辅助白金骰子，会给同场骰子上攻防速增益；放着不管骰子的伤害会失控，优先用神通法或 Garula 速杀。','弱风，由加莉的 Garula 能稳定打倒地；冰属性无效，别用冰系浪费回合。','117F 深层蒙纳多共三场：①青铜骰子＋低语宝冠 ②铁骰子＋沉默之书 ③白金骰子＋低语宝冠＋沉默之书，清完第3波才会出现末箱（恶魔的塔罗牌、艾因之书），别提前离开。'],
    team:'由加莉（风）+ 神通法',source:'silentBook'
  },
  {
    id:'devious-maya',name:'诡诈玛雅＆爱欲之蛇',en:'Devious Maya & Amorous Snake',group:'monad',level:null,
    where:'Harabah · 197F 深层蒙纳多',scheduleDates:['11.21'],
    weak:['冰'],resist:[],nulls:[],repel:['光'],drain:['火'],
    threat:'玛雅全属性耐性 · 蛇弱冰/吸火/反光',
    tactics:['场上是多只诡诈玛雅＋一条爱欲之蛇；玛雅除万能外全属性耐性，还会开 Makarakarn / Tetrakarn。','爱欲之蛇弱冰、吸火、反射光；不管它就会吞掉一只玛雅回血，先用冰属性集火蛇。','玛雅用 Megidola / Megidolaon 万能群攻；看到反射罩就换目标或等它消失。','火会被蛇吸收、光会被蛇反射，别用；玛雅用万能最稳。'],
    team:'美鹤（冰）+ 主角（万能）+ 由加莉（回复）',source:'deviousMaya'
  },
  {
    id:'four-balances',name:'四天秤',en:'Heat, Sky, Light & Omnipotent Balance',group:'monad',level:null,
    where:'Harabah · 197F 深层蒙纳多',scheduleDates:['11.21'],
    weak:['火','冰','电','风'],resist:[],nulls:[],repel:['火','冰','电','风','光','暗'],drain:[],
    threat:'四体 · 属性互反 · 全能天秤全属性无效',
    tactics:['热之天秤弱电/风、反射火/冰；天之天秤弱火/冰、反射电/风；先用单体对应弱点打，别用群体属性误伤。','光之天秤反射光与暗；全能天秤在战斗后段登场，火冰电风全部无效。','群体只用万能（Megidola / Megidolaon），或干脆单体逐个击破。','带万能输出与光暗无效面具，别用光/暗打光之天秤。'],
    team:'主角（万能/火/冰）+ 美鹤 + 风花',source:'fourBalances'
  },
  {
    id:'phantom-master',name:'幻影大师＆病态之书',en:'Phantom Master & Morbid Book',group:'monad',level:null,
    where:'Harabah · 225F 深层蒙纳多',scheduleDates:['12.19'],
    weak:['贯通'],resist:['电'],nulls:['斩击','暗'],repel:['光'],drain:['冰'],
    threat:'病态之书拼 DEATH · 幻影大师弱贯通',
    tactics:['先杀病态之书：它每回合拼一个 DEATH 字母，拼完会放全体即死；它反射光，别用光属性。','幻影大师弱贯通、斩击与暗无效、冰吸收、电耐性；用埃癸斯的贯通技。','病态之书倒下后，幻影大师在 DEATH 完成后也会放即死，尽快收尾。','随身带 Homunculus 与光无效面具，别让即死打乱节奏。'],
    team:'埃癸斯（贯通）+ 主角（万能）+ 由加莉（回复）',source:'phantomMaster'
  },
  {
    id:'five-hands',name:'五色之手',en:'White, Black, Pink, Silver & Gold Hand',group:'monad',level:null,
    where:'Harabah · 225F 深层蒙纳多',scheduleDates:['12.19'],
    weak:['火','风','冰','电'],resist:[],nulls:['光','暗'],repel:['斩击','打击'],drain:['火','冰','电','风'],
    threat:'五体同场 · 每只吸三属性 · 金手无弱点',
    tactics:['白之手弱火、黑之手弱风、粉之手弱冰、银之手弱电；金之手没有弱点，还反射斩击/打击、无效光暗。','每只都吸收三种属性，别用群体元素魔法；用单体对应弱点，或万能/贯通群攻。','金之手用万能或贯通打，它不弱任何属性，留神通法收尾。','五只血量都高，开场先 Sylphid Aura，再逐个点名击破。'],
    team:'主角（单体四属性）+ 埃癸斯（贯通）+ 风花',source:'fiveHands'
  },
  {
    id:'hallowed-turret',name:'神圣炮台',en:'Hallowed Turret',group:'monad',level:null,
    where:'Adamah · 255F 深层蒙纳多（第一战）',scheduleDates:['1月中下旬'],
    weak:[],resist:['火','冰'],nulls:['斩击'],repel:[],drain:[],
    threat:'255F 第一战 · 子弹预告 · 斩击无效',
    tactics:['255F 深层蒙纳多先打神圣炮台，后面还有武者小队与虚无之影；斩击无效、火冰耐性，用打击/贯通、电/风与万能。','它头顶的子弹数是下回合攻击次数，装填 4 发后会停一回合；看到 4 发先减攻并让全队防御。','没有弱点，靠神通法与持续输出压血，别在斩击上浪费回合。'],
    team:'埃癸斯（贯通）+ 真田（打击/电）+ 由加莉（回复）',source:'hallowedTurret'
  },
  {
    id:'shadow-of-void',name:'虚无之影',en:'Shadow of the Void',group:'monad',level:75,
    where:'Adamah · 255F 深层蒙纳多',scheduleDates:['1月中下旬'],
    weak:[],resist:[],nulls:[],repel:[],drain:[],
    threat:'每回合自回 300 · 中毒',
    tactics:['没有弱点也没有耐性，拼的是输出速度：每回合它自回约 300 HP，伤害必须压过回复。','会全体中毒，带全体解毒或让由加莉用 Amrita Shower；中毒后立刻处理。','保持攻防增益与减益常驻，神通法不要留，残血阶段它会大幅自愈。'],
    team:'由加莉（回复）+ 埃癸斯 + 顺平',source:'voidShadow'
  },

  // ── 精英 / 稀有暗影 ───────────────────────────────────────────────
  {
    id:'wealth-hand',name:'财富之手',en:'Wealth Hand',group:'elite',level:5,
    where:'Thebel / Arqa · 1—26F 随机稀有',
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
    where:'Arqa / Yabbashah · 43—75F 随机稀有',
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
    weak:[],resist:[],nulls:[],repel:['斩击','打击','贯通','火','冰','电','风','光','暗'],drain:[],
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
    id:'infinite-sand',name:'无尽之沙',en:'Infinite Sand',group:'elite',level:67,
    where:'Adamah · 随机精英',
    weak:['斩击','打击','贯通'],resist:['火','冰','电','风','光','暗'],nulls:[],repel:[],drain:[],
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
