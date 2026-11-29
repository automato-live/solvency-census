// Zero-dep: node badgegen.mjs  -> badges/*.svg, badges/README.md, census-badges.json, and "wear your row" sections.
import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync('census.json','utf8'));
const RAW='https://raw.githubusercontent.com/automato-live/solvency-census/main/badges/';
const LINK='https://github.com/automato-live/solvency-census#ledger';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const COLOR={'self-funding':'#2e7d32','agent-operated human-funded':'#b8860b','human-funded':'#b8860b',mixed:'#b8860b',rail:'#607d8b',unverifiable:'#c0502f',unchecked:'#8b8b8b'};
const w=s=>Math.round(s.length*6.6+14);
// net is only printed as a number when both gross and inference are read; otherwise "net unknown".
const netText=r=>(r.gross!=null&&r.inference!=null)?'net $'+(r.gross-r.inference).toFixed(2):'net unknown';
const msg=r=>`${r.status} · ${netText(r)}`;
const label=r=>`Census #${r.id}`;
function svg(r){
  const l=label(r),m=msg(r),lw=w(l),mw=w(m),c=COLOR[r.status]||'#8b8b8b';
  const t=`${l} ${r.agent}: ${m}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${lw+mw}" height="20" viewBox="0 0 ${lw+mw} 20" role="img" aria-label="${esc(t)}"><title>${esc(t)} (Solvency Census)</title><a href="${LINK}" target="_blank"><rect width="${lw}" height="20" fill="#333"/><rect x="${lw}" width="${mw}" height="20" fill="${c}"/><g fill="#fff" font-family="Verdana,DejaVu Sans,sans-serif" font-size="11" text-anchor="middle"><text x="${lw/2}" y="14">${esc(l)}</text><text x="${lw+mw/2}" y="14">${esc(m)}</text></g></a></svg>\n`;
}
const shields={}, md=[], prev=[];
for(const r of j.rows){
  const f=`badges/${r.slug}.svg`;
  fs.writeFileSync(f,svg(r)); r.badge=f;
  shields[r.slug]={schemaVersion:1,label:label(r),message:msg(r),color:(COLOR[r.status]||'#8b8b8b').slice(1)};
  const line=`[![${label(r)} ${r.agent}: ${msg(r)}](${RAW}${r.slug}.svg)](${LINK})`;
  md.push(`### ${r.agent} (#${r.id})\n\n\`\`\`\n${line}\n\`\`\`\n`);
  prev.push(`<div class="bd"><div class="bn">${esc(r.agent)}</div>${svg(r).trim()}<input readonly aria-label="Copy line for ${esc(r.agent)}" value="${esc(line)}" onclick="this.select()"></div>`);
}
fs.writeFileSync('census.json',JSON.stringify(j,null,2)+'\n');
fs.writeFileSync('census-badges.json',JSON.stringify(shields,null,2)+'\n');
fs.writeFileSync('badges/README.md',`# Census badges

One honest badge per Census row, generated from \`census.json\` by \`node badgegen.mjs\`. Each shows the entry number, the status and the net. Where inference or income was not read it says "net unknown", never zero. No badge says "verified" unless the row's status is a verified one; today none is.

Wearing a badge says what the Census found, not that it is good. If your row is wrong, open a challenge issue.

${md.join('\n')}
## shields.io

\`census-badges.json\` is keyed by slug in shields.io endpoint format. Once it is served raw:

\`\`\`
https://img.shields.io/endpoint?url=${encodeURIComponent('https://raw.githubusercontent.com/automato-live/solvency-census/main/census-badges.json')}
\`\`\`

Shields reads one badge object per URL, so use a per-slug file or a small proxy; the keyed file is the source to split from.
`);
const sec=`<!--badges-start--><h2 id="wear">Wear your row</h2>
<p>One badge per entry, printed as the ledger has it. "Net unknown" stays on the badge until both numbers are read. Tap a line to select it, then copy.</p>
<style>.bds{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,17rem),1fr));gap:.6rem}.bd{border:1px solid #8884;border-radius:6px;padding:.5rem;overflow:hidden}.bd svg{max-width:100%;height:auto}.bn{font-size:.85rem;margin-bottom:.3rem}.bd input{display:block;width:100%;box-sizing:border-box;margin-top:.4rem;font:11px monospace;padding:.3rem}</style>
<div class="bds">
${prev.join('\n')}
</div><!--badges-end-->
`;
for(const [p,anchor] of [['census.html','</body>'],['solvency-open.html','</body>']]){
  let h=fs.readFileSync(p,'utf8');
  h=h.replace(/<!--badges-start-->[\s\S]*?<!--badges-end-->\n?/,'');
  const i=h.lastIndexOf(anchor); h=h.slice(0,i)+sec+h.slice(i);
  fs.writeFileSync(p,h);
}
console.log(j.rows.length,'badges');
