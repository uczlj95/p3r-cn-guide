import json, re
from pathlib import Path

D = Path(__file__).parent
def load(name):
    return [l.rstrip('\n') for l in (D / name).open(encoding='utf-8') if l.strip() and not l.startswith('#')]

def kv(name):
    out = {}
    for l in load(name):
        if '|' in l:
            k, v = l.split('|', 1)
            out[k.strip()] = v.strip()
    return out

roster = [l.split('|') for l in load('roster.txt')]
cn = kv('cn-personas.txt')
skills_full = kv('skills-full.txt')
skills_fallback = kv('skills.txt')
skills = {k: (v if v != 'ABSENT' else skills_fallback.get(k, '')) for k, v in skills_full.items()}
skill_cn = kv('skills-cn.txt')
fusion_cn = kv('fusion-source.txt')

arcana_cn = {
    'Fool':'愚者','Magician':'魔术师','Priestess':'女教皇','Empress':'女皇','Emperor':'皇帝',
    'Hierophant':'教皇','Lovers':'恋爱','Chariot':'战车','Justice':'正义','Hermit':'隐者',
    'Fortune':'命运','Strength':'力量','Hanged':'倒吊人','Death':'死神','Temperance':'节制',
    'Devil':'恶魔','Tower':'塔','Star':'星','Moon':'月亮','Sun':'太阳','Judgement':'审判','Aeon':'永劫'
}

# Keep existing saved progress keys alive: map canonical query -> legacy id
legacy = {
    'mithras':'mitras','cu-chulainn':'cu_chulainn','king-frost':'king_frost',
    'black-frost':'black_frost','hell-biker':'hell_biker','hua-po':'hua_po',
}

# Chinese-name aliases to match the Chinese fusion table
fusion_alias = {
    '齐格飞':'齐格菲','路西菲尔':'哈莱勒','麦基洗德':'默基瑟德','甘伽':'刚加',
    '猫又':'猫妖','那耳喀索斯':'纳西瑟斯','缇坦妮雅':'蒂妲妮娅',
    '增长天王':'增长天','广目天王':'广目天','持国天王':'持国天','将门':'平将门',
    '库夫林':'库夫林','佛钮司':'佛钮司','姆多':'姆多','那伽':'那伽',
    '苏尔特尔':'斯尔特',
    # 与中文合成表的译名差异（本站名 -> 合成表名）
    '俄耳甫斯':'俄耳普斯','俄耳甫斯·改':'俄耳普斯 改','拉南希':'拉南茜',
    '巴比伦大淫妇':'巴比伦大美女','奥丁':'奥汀','托特':'图特','库柏勒':'西布莉',
    '阴摩罗鬼':'阴魔罗鬼','福尔图娜':'福图娜','克洛托':'可罗梭','拉刻西斯':'拉克西斯',
    '阿特洛波斯':'阿特罗波斯','洛阿':'罗瓦','亚巴顿':'阿巴顿','葛内舍':'象头神',
    '圣德芬':'圣达芬','雷鸟':'闪电鸟','乌列尔':'尤利尔','斯卡蒂':'丝卡蒂',
    '吉祥天女':'吉祥天',
}

# The fusion table prints materials with its own translations. Rewrite them back to
# the site's canonical names so a recipe never points at a Persona that doesn't exist here.
fusion_material_alias = {v: k for k, v in fusion_alias.items()}
fusion_material_alias.update({
    '俄耳普斯 改': '俄耳甫斯·改',
    '凶鸟': '格鲁鲁',    # Gurulu（月亮 Lv14），合成表中沿用旧名「凶鸟」
    '恶灵': '莫考伊',    # Mokoi（恶魔 Lv18），繁中旧译「惡靈」
    '娜迦': '那伽',
    '娜迦之王': '那伽之王',
})

def rewrite_materials(fs):
    m = re.match(r'^(【[^】]*】)?(.*)$', fs)
    prefix, body = (m.group(1) or ''), m.group(2)
    parts = [p.strip() for p in re.split(r'[+＋]', body) if p.strip()]
    fixed = []
    for p in parts:
        pm = re.match(r'^(.+?)([（(].*[)）])$', p)
        core, paren = (pm.group(1), pm.group(2)) if pm else (p, '')
        fixed.append(fusion_material_alias.get(core.strip(), core.strip()) + paren)
    return prefix + '+'.join(fixed)

# Same-name Personas: clarify which version this entry is.
disambiguation = {
    'loki-a': 'P5R 联动版洛基（正义 Lv60），与愚者系的洛基是不同面具。',
    'seiten-taisei': 'P5R 联动版齐天大圣（战车 Lv40），与塔系的齐天大圣是不同面具。',
    'qitian-dasheng': '塔系齐天大圣（Lv67），与 P5R 联动版的齐天大圣是不同面具。',
}

# Names that are not in the fusion table but have a well-known acquisition method
extra_notes = {
    'orpheus':'主角初始人格面具，特殊融合：恶灵军团＋软泥怪。',
    'orpheus-telos':'全书 100% 奖励，需完成所有委托与 Max 所有社群。',
    'hermes':'埃癸斯的初始人格面具。',
    'trismegistus':'埃癸斯的初始人格面具（另一形态）。',
    'io':'由岳羽由加莉初始获得的恋爱系面具。',
    'isis':'剧情 / 队伍获得的恋爱系面具。',
    'lucia':'岳羽由加莉的导航型面具，随剧情获得。',
    'juno':'剧情 / 队伍获得的导航型面具。',
    'penthesilea':'由桐条美鹤初始获得的女皇系面具。',
    'artemisia':'女皇系初始面具。',
    'polydeuces':'由真田明彦初始获得的皇帝系面具。',
    'caesar':'皇帝系初始面具。',
    'castor':'由伊织顺平初始获得的教皇系面具。',
    'palladion':'由埃癸斯初始获得的战车系面具。',
    'athena':'埃癸斯的终极人格面具。',
    'nemesis':'由虎谷慎二初始获得的正义系面具。',
    'kala-nemi':'正义系初始面具。',
    'hypnos':'剧情相关，仅 Strega 持有。',
    'moros':'剧情相关，仅 Strega 持有。',
    'medea':'剧情相关，仅 Strega 持有。',
    'cerberus':'队伍相关的力量系面具，随剧情获得。',
    'mokoi':'恶魔系普通合成面具。',
}

# Party / story Personas are registered in the compendium but are not normal fusion results.
non_fusable = {
    'hermes','trismegistus','lucia','juno','penthesilea','artemisia',
    'polydeuces','caesar','castor','io','isis','palladion','athena',
    'nemesis','kala-nemi','cerberus','hypnos','moros','medea',
}

def esc(s):
    return s.replace('\\', '\\\\').replace('"', '\\"').replace('\n', ' ')

out = []
seen_ids = set()
for query, en, arc, lv, dlc in roster:
    pid = legacy.get(query, query)
    assert pid not in seen_ids, f'duplicate id {pid}'
    seen_ids.add(pid)
    name = cn.get(en, en)
    acn = arcana_cn[arc]
    en_skills = [s.strip() for s in skills.get(query, '').split(',') if s.strip()]
    zh_skills = [skill_cn.get(s, s) for s in en_skills]
    trait = '起手：' + (zh_skills[0] if zh_skills else '—')
    fs = fusion_cn.get(name) or fusion_cn.get(fusion_alias.get(name, '')) or ''
    if query in non_fusable:
        note = extra_notes.get(query, '随剧情 / 队伍获得，不通过普通合成。')
        fs = fs or '无法普通合成：随剧情 / 队伍获得'
    elif dlc == '1':
        note = 'DLC 专属面具，需对应 DLC 才能合成 / 登记。'
        fs = fs if fs and query not in ('loki-a', 'seiten-taisei') else '需对应联动 DLC'
    elif fs:
        note = ('特殊合成，需凑齐指定素材；以游戏内天鹅绒房间为准。'
                if ('特殊' in fs) else '列出的是可行配方之一，具体以游戏内天鹅绒房间为准。')
    else:
        note = extra_notes.get(query, '普通合成，以游戏内天鹅绒房间配方为准。')
        fs = fs or '普通合成：以游戏内天鹅绒房间配方为准'
    if query in disambiguation:
        note = disambiguation[query] + (' ' + note if note else '')
    if '+' in fs or '＋' in fs:
        fs = rewrite_materials(fs)
    out.append({
        'id': pid, 'name': name, 'arcana': acn, 'level': int(lv), 'trait': trait,
        'skills': zh_skills, 'fusion': [fs], 'note': note,
        '_query': query, '_en': en,
    })

order = ["愚者","魔术师","女教皇","女皇","皇帝","教皇","恋爱","战车","正义","隐者","命运","力量","倒吊人","死神","节制","恶魔","塔","星","月亮","太阳","审判","永劫"]
lines = [
    '// 人格面具图鉴：全 213 体（含联动 DLC）。',
    '// 等级 / Arcana / 属性：Game8 P3R Persona Compendium、aqiu384/megaten-fusion-tool（p3r compendium.tsv）。',
    '// 中文名与技能名：aqiu384/megaten-fusion-tool locales（zh-cn）；合成配方：游民星空 / Powerpyx 全合成表、Game8 特殊融合表。',
    '// 注意：id 保持稳定以兼容既有进度；fusion 为可行配方之一，实际以游戏内天鹅绒房间合成列表为准。',
    'export const arcanaOrder = ' + json.dumps(order, ensure_ascii=False) + ';',
    '',
    'export const personas = [',
]
for p in out:
    s = json.dumps({k: p[k] for k in ('id','name','arcana','level','trait','skills','fusion','note')}, ensure_ascii=False, separators=(',', ':'))
    lines.append('  ' + s + ',')
lines += [
    '];',
    '',
    'export function personaById(id) {',
    '  return personas.find(p => p.id === id);',
    '}',
    '',
]
OUT = D.parent.parent / 'src' / 'persona-data.js'
OUT.write_text('\n'.join(lines) + '\n', encoding='utf-8', newline='\n')
print('generated', len(out), 'personas ->', OUT)
print('missing cn names:', sum(1 for p in out if p['name'] == p['_en']))
print('missing skills:', sum(1 for p in out if not p['skills']))
print('fusion coverage:', sum(1 for p in out if p['fusion'][0] != '普通合成：以游戏内天鹅绒房间配方为准'))
