const sources = {
  socialAll: ["游侠网 · 全社群解锁条件", "https://gl.ali213.net/html/2024-2/1317353.html"],
  socialGamersky: ["游民星空 · 全社群解锁地点汇总", "https://wap.gamersky.com/gl/Content-1705518.html"],
  socialIGN: ["IGN · Social Links 与解锁时间", "https://www.ign.com/wikis/persona-3-reload/Characters"],
  romance: ["Game8 · 恋爱选项与前置", "https://game8.co/games/Persona-3-Reload/archives/439868"],
  requests: ["GameFAQs · 伊丽莎白委托清单", "https://gamefaqs.gamespot.com/pc/453439-persona-3-reload-episode-aigis-the-answer/faqs/81117/elizabeths-requests"],
  days3dm: ["3DM · 全社群MAX日程攻略", "https://m.3dmgame.com/gl/3928716_6.html"],
  daysEnt: ["娱乐计程车 · 支线委托与社群图文流程", "https://www.entertainment14.net/blog/post/110991095-%E5%A5%B3%E7%A5%9E%E7%95%B0%E8%81%9E%E9%8C%84-3-reload-%E6%94%AF%E7%B7%9A%E5%A7%94%E8%A8%97%E5%8F%8A%E5%85%A8%E7%A4%BE%E7%BE%A4%E8%A7%A3%E9%8E%96%E5%9C%96%E6%96%87%E6%94%BB%E7%95%A5"],
  ludoOct: ["Ludo Guide · 10月逐日攻略", "https://origin.ludo.guide/guide/persona-3-reload/october"],
  ludoAug: ["Ludo Guide · 8月与9月攻略", "https://www.ludo.guide/guide/persona-3-reload/august"],
  steamxo: ["SteamXO · 图文流程与支线委托", "https://www.steamxo.com/?p=3187764/"]
};

export const topics = [
  {id:"schedule", name:"日程与属性", intro:"把每一天用在刀刃上：属性门槛、打工与社团安排。", articles:[
    {id:"plan-week",title:"一周怎么排，才能同时冲三个属性？",steps:["白天上课回答正确问题可加学力，晚上补习再加一次；学力是女皇、节制、太阳等社群的硬门槛。","放学后优先推进有固定星期的社群，例如教皇只在周二/四/六；空档再去长鸣神社或桐叶购物中心。","夜晚属性不足时优先刷魅力，因为恋爱、恶魔、月亮都吃魅力门槛。"],refs:["socialAll","days3dm"]},
    {id:"part-time",title:"打工与属性道具怎么取舍？",steps:["想快速过属性门槛， novels/游戏厅小游戏比打工更直接，但打工能拿现金买委托道具。","恶魔社群需要准备至少4万日元，提前在车站前打工更稳。","夏日祭、体育大赛等固定事件不消耗普通日程，优先参加。"],refs:["socialGamersky","steamxo"]},
    {id:"exam",title:"期末考试前，课堂问题答案要不要背？",steps:["课堂答对直接加学力，考试前一周集中刷题比临时抱佛脚有效。","学力6级是女皇社群（11月21日）的硬性前置，错过窗口要等二周目。","保健室补习在9月1日后开放，可作为补充手段。"],refs:["romance","ludoAug"]}
  ]},
  {id:"social",name:"社群解锁",intro:"23条社群线，按 Arcana 逐条核对前置与出现日期。",articles:[
    {id:"unlock-chain",title:"哪些社群有前置链？先升哪条？",steps:["战车RANK2 → 力量（西胁结子）；力量RANK4 → 塔（睦达）。","皇帝开启 → 正义（伏见千寻）；教皇RANK3 → 节制（贝贝）。","隐者RANK4 → 恶魔（田中社长）；魔术师RANK4 → 月亮（美食大王）；倒吊人RANK3 → 太阳（神木秋成）。"],refs:["socialAll","socialGamersky"],mission:"m4"},
    {id:"gate-dates",title:"有固定开放日期的社群有哪些？",steps:["女皇桐条美鹤：11月21日后，学力6级。恋爱岳羽由加莉：7月25日后，魅力6级。","命运平贺庆介：6月17日后加入美术社；永劫埃癸斯：1月8日后。","审判Nyx歼灭队：12月31日进入真结局路线后自动升级。"],refs:["socialIGN","romance"],mission:"m16"},
    {id:"romance",title:"想走恋爱线，RANK9 该怎么选？",steps:["可恋爱对象：由加莉、风花、美鹤、千寻、结子、埃癸斯，共6人。","千寻是例外：RANK5 就要选「是的，她恋爱了」并「牵她的手」；其余5人在RANK9的特殊事件里表白即可建立关系，选「好朋友」则停在友情结局。","携带同 Arcana 的面具可提升好感加成，神社的祈福箱也能补好感。"],refs:["romance"],mission:"m10"},
    {id:"missable-social",title:"哪些社群会永久错过？",steps:["120层北村文吉（10月3日截止）和146层大桥舞子（11月2日截止）分别影响教皇与倒悬者社群。","神木秋成只在周日白天出现，且需要倒吊人3级与红色钢笔。","美食大王需要神秘食品，塔尔塔罗斯宝箱与破坏物概率掉落，别等到最后一个月。"],refs:["ludoOct","daysEnt"],mission:"m13"}
  ]},
  {id:"tartarus",name:"塔尔塔罗斯",intro:"爬塔、区块机制、失踪者救援与神通法。",articles:[
    {id:"blocks",title:"六个区块的层数上限怎么推进？",steps:["Thebel（1-35层）→ Arqa（36-65层）→ Yabbashah（66-100层）→ Tziah（101-125层）→ Harabah（126-150层）→ Adamah（151-264层）。","每个区块通关后会自动开放下一区块，并给一份人工岛计划文书。","Monad深层是独立挑战，可刷装备与黄金梨。"],refs:["days3dm","ludoAug"]},
    {id:"missing",title:"失踪者救援为什么必须优先？",steps:["每次进入塔尔塔罗斯前先看公告栏，当期目标会标出楼层。","9月12日起可救120层北村文吉，10月3日截止。9月22日新增135层和140层两人。","救出后到派出所领取奖励，部分奖励也能推进委托。"],refs:["ludoOct"],mission:"x01"},
    {id:"theurgy",title:"神通法怎么解锁？有哪些强力组合？",steps:["队伍成员升到一定等级并学会对应技能后解锁神通法（Theurgy）。","King and I = 冰霜之王 + 黑霜之王，是前期高伤组合，还能完成委托50。","全员神通法各用一次可解锁「心之力」奖杯。"],refs:["ludoAug","requests"],mission:"k03"},
    {id:"shuffle",title:"Shuffle Time 怎么选收益最高？",steps:["击败暗影后进入 Shuffle Time，优先拿经验、技能卡与人格面具升级。","想补全书时选新面具；想冲委托等级时选等级提升。","部分楼层有深层 Monad 门，通关10扇可解锁奖杯。"],refs:["ludoOct"]}
  ]},
  {id:"persona",name:"人格面具",intro:"合成配方、技能卡与全书完成度。",articles:[
    {id:"fusion-basics",title:"合成前要准备什么？等级差怎么处理？",steps:["在天鹅绒房间用两体面具合成，结果由两者的 Arcana 决定。","成品等级通常高于素材，等级不足时可先用 Shuffle Time 升级。","同名面具重复合成会登记全书，30%完成度解锁特性与召唤折扣。"],refs:["requests","days3dm"],mission:"m17"},
    {id:"fusion-series",title:"伊丽莎白的合成系列委托怎么解？",steps:["委托17：皇帝奥伯隆 = 恶魔莉莉姆 + 女教皇独角兽，需皇帝社群2级。","委托62：恋人提塔尼亚 = 雷鸟 + 库丘林，或恒河 + 托特。","委托71：力量齐格菲、委托72：教皇大僧正，都在10月后开放。"],refs:["ludoOct","requests"],mission:"s07"},
    {id:"skill-cards",title:"关键技能卡怎么刷？",steps:["技能卡主要从塔尔塔罗斯宝箱、Shuffle Time 与委托奖励获得。","玛哈克哈、梅迪亚、猛攻经文是前期性价比最高的几张。","想补全书时优先用技能卡而不是升级自带技能。"],refs:["days3dm","requests"]}
  ]},
  {id:"requests",name:"伊丽莎白委托",intro:"80+条委托按时间与前置顺序处理。",articles:[
    {id:"early-requests",title:"5—6月必做的委托有哪些？",steps:["委托01肌肉饮料在蓝胡子药房买；委托02第一份文书在22层宝箱。","委托12松脂粉、委托13便携游戏机期限6月6日，务必在宿舍找由加莉和顺平。","委托17奥伯隆需要皇帝社群2级，别忘了先升社群。"],refs:["requests","days3dm"],mission:"s05"},
    {id:"mid-requests",title:"7—8月委托怎么安排？",steps:["委托45第五份文书在118层宝箱，奖励5万日元。","委托29高级黑框眼镜先用黑水晶打折，能省不少现金。","委托77桐叶散步不消耗时间，还能解锁花魄合成。"],refs:["daysEnt","ludoAug"],mission:"s10"},
    {id:"late-requests",title:"10月后的高阶委托怎么解？",steps:["委托59第六份文书在144层；委托61要求46级以上面具。","委托63兰达、委托64稀有暗影掉落等需要刷塔积累材料。","把委托48、71、72一次性接下，避免漏掉合成系列。"],refs:["ludoOct","requests"],mission:"s11"}
  ]},
  {id:"collect",name:"收集与易漏",intro:"文书、钢笔、夏日祭等一次性内容核对表。",articles:[
    {id:"documents",title:"人工岛计划文书7份分别在哪？",steps:["文书1：22F宝箱；文书2：Arqa通关奖励；文书3：69F宝箱。","文书4：43F宝箱；文书5：118F宝箱；文书6：144F；文书7：后续区块通关。","每份对应一条委托，拿到就回天鹅绒房间交付换现金。"],refs:["requests","days3dm"],mission:"k01"},
    {id:"pen",title:"神木秋成的红色钢笔怎么拿？",steps:["先把倒吊人社群升到3级。","虎狼丸入队后，夜晚在宿舍2楼和它对话取得红色钢笔。","周日白天到长鸣神社还给神木，解锁太阳社群。"],refs:["socialAll"],mission:"x04"},
    {id:"summer",title:"夏日祭与夏日邀约怎么不漏？",steps:["8月15日先存档，8月16日参加夏日祭。","读档可看不同角色的邀约分支。","8月24日至31日每天可约宿舍伙伴看电影，是补社群的最后窗口。"],refs:["steamxo"],mission:"x02"}
  ]}
];

export function topicSources(article, mission) {
  const links = article.refs.map(id => sources[id]).filter(Boolean);
  if (mission) links.push(["任务流程图解 · " + mission.title, mission.url]);
  return links;
}
