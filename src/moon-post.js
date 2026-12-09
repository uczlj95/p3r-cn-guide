import {personas} from './persona-data.js';

const tips = [
  "长鸣神社的祈福箱可以补好感，社群卡住时别忘了去一次。",
  "10月120层的北村文吉一定要救，漏掉会永久锁死教皇社群。",
  "人格面具全书完成30%后，解锁特性并享受召唤折扣。",
  "神木秋成只在周日白天出现，带好红色钢笔再去长鸣神社。",
  "King and I（冰霜之王 + 黑霜之王）是前期性价比最高的神通法。",
  "夏日祭前一天存档，就能看到不同角色的邀约分支。",
  "倒吊人3级 → 太阳；战车2级 → 力量；力量4级 → 塔。社群前置要按顺序推。",
  "12月31日加入Nyx歼灭队后才能进入真结局路线。"
];

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const dotClass = type => ({'主线':'t-main','社群':'t-social','委托':'t-request','限时':'t-limit'}[type] || '');
const clip = (s, n) => {
  const text = String(s || '');
  return text.length > n ? text.slice(0, n) + '…' : text;
};

export function moonPost({sample, marks, missions, chapters, topics}) {
  const selected = new Set([...marks].filter(row => row.checked).map(row => row.item));
  const doneIds = new Set([...selected].map(item => item.replace(/^mission\//,'')));
  const finished = missions.filter(m => doneIds.has(m.id));
  const byType = type => finished.filter(m => m.type === type).length;
  const totalOf = types => missions.filter(m => types.includes(m.type)).length;

  const recent = finished.slice(-6).reverse();
  const next = missions.filter(m => !doneIds.has(m.id) && m.requires.length > 0 && m.requires.every(id => doneIds.has(id))).slice(0,5);
  const tip = tips[(finished.length + new Date().getDate()) % tips.length];
  const personaOwned = personas.filter(p => selected.has('persona/' + p.id));

  const socialDone = byType('社群') + byType('委托');
  const socialTotal = totalOf(['社群','委托']);

  const stats = [
    {tone:'blue', label:'总进度', value:finished.length, total:missions.length, pct:pct(finished.length, missions.length)},
    {tone:'gold', label:'主线推进', value:byType('主线'), total:totalOf(['主线']), pct:pct(byType('主线'), totalOf(['主线']))},
    {tone:'pink', label:'社群与委托', value:socialDone, total:socialTotal, pct:pct(socialDone, socialTotal)},
    {tone:'mint', label:'人格全书', value:personaOwned.length, total:personas.length, pct:pct(personaOwned.length, personas.length)}
  ];

  const now = new Date();
  const shortDate = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2,'0')}.${String(now.getDate()).padStart(2,'0')}`;
  const shortWeek = now.toLocaleDateString('zh-CN',{weekday:'short'});
  const vol = String(now.getMonth() + 1).padStart(2,'0');

  const statRows = stats.map(s => `
        <div class="mp-stat mp-tone-${s.tone}">
          <span class="mp-stat-label">${s.label}</span>
          <div class="mp-stat-num"><b>${s.value}</b><i>/ ${s.total}</i></div>
          <div class="mp-stat-bar"><span style="width:${s.pct}%"></span></div>
        </div>`).join('');

  const recentRows = recent.length
    ? recent.map(m => `
          <li><span class="mp-dot ${dotClass(m.type)}"></span><div><b>${escapeHtml(m.title)}</b><small>${escapeHtml(chapters.find(c => c.id === m.chapter)?.title || '')} · ${escapeHtml(m.character)}</small></div></li>`).join('')
    : '<li><span class="mp-dot"></span><div><b>还没有完成记录</b><small>去章节攻略勾选几项，这里就会出现你的进度。</small></div></li>';

  const nextRows = next.length
    ? next.map((m, i) => `
          <li><span class="mp-idx">${i + 1}</span><div><b>${escapeHtml(m.title)}</b><small>${escapeHtml(clip(m.note, 46))}</small></div></li>`).join('')
    : '<li><span class="mp-idx">—</span><div><b>暂无新解锁</b><small>勾选有后续分支的任务后，这里会提示下一步。</small></div></li>';

  return `<div class="page">
    <div class="page-head"><div><div class="section-tag">EDITORIAL / FULL MOON</div><h1>满月月报</h1><p>用已记录的进度生成一份影时间晚报，可保存为长图。</p></div></div>
    <div class="moon-actions"><button class="btn primary" data-save-moon>保存为长图</button><a class="btn" href="#progress">回到我的进度</a></div>
    <div class="moon-wrap"><div class="moon-poster" id="moon-poster">
      <span class="mp-glow"></span>

      <div class="mp-head">
        <div class="mp-brandline">
          <span class="mp-badge">P3R</span>
          <span class="mp-kicker">SHADOW HOUR DAILY</span>
          <span class="mp-vol">VOL.${vol}</span>
          <span class="mp-date">${escapeHtml(shortDate)} · ${escapeHtml(shortWeek)}</span>
        </div>
        <div class="mp-titleline">
          <h2>满月月报</h2>
          <span class="mp-sub">${sample ? '演示数据' : '个人进度存档'}</span>
        </div>
        <div class="mp-rule"></div>
      </div>

      <figure class="mp-cover"><img src="/cover-sheet.jpg" alt="Persona 3 Reload 影时间晚报头版封面：满月、钟塔与 S.E.E.S. 成员" width="1080" height="720" decoding="async"><figcaption>本期头版 / SHADOW HOUR DAILY</figcaption></figure>

      <section class="mp-stats">${statRows}
      </section>

      <section class="mp-body">
        <div class="mp-col-main">
          <h3 class="mp-h3"><em>01</em>最近完成</h3>
          <ul class="mp-timeline">${recentRows}
          </ul>
        </div>
        <div class="mp-col-side">
          <h3 class="mp-h3"><em>02</em>接下来可做</h3>
          <ul class="mp-next">${nextRows}
          </ul>
        </div>
      </section>

      <div class="mp-quote"><p><em>今夜提示</em>${escapeHtml(tip)}</p></div>

      <div class="mp-foot">
        <b>P3R 影时间手册</b>
        <span>非官方玩家攻略 · 画面与商标归 ATLUS / SEGA</span>
        <span>VOL.${vol}</span>
      </div>
    </div></div>
  </div>`;
}

export async function saveMoonPost(button) {
  const target = document.getElementById('moon-poster');
  if (!target) return;
  button.disabled = true;
  const original = button.textContent;
  button.textContent = '正在生成…';
  try {
    if (!window.html2canvas) {
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '/html2canvas.min.js';
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      });
    }
    const canvas = await window.html2canvas(target, {scale:2, backgroundColor:'#060a16', useCORS:true});
    const link = document.createElement('a');
    link.download = 'P3R-满月月报.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  } finally {
    button.disabled = false;
    button.textContent = original;
  }
}
