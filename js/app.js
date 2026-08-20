// Kiosk-vriendelijke auto-reset: geen interactie na dit aantal seconden
// terwijl er minstens 1 concern geselecteerd is -> terug naar stap 1.
const IDLE_RESET_SECONDS = 90;

const selected = new Set();
let idleTimerId = null;

function renderPills(){
  const container = document.getElementById('pillContainer');
  const groups = [...new Set(concerns.map(c=>c.group))];
  container.innerHTML = groups.map(g=>{
    const items = concerns.filter(c=>c.group===g);
    return `<p class="group-title">${g}</p><div class="pill-grid">${items.map(c=>`<button type="button" class="pill" data-id="${c.id}">${c.label}</button>`).join('')}</div>`;
  }).join('');
  container.querySelectorAll('.pill').forEach(btn=>{
    btn.addEventListener('click', ()=>togglePill(btn));
  });
}

function togglePill(btn){
  const id = btn.dataset.id;
  if(selected.has(id)){
    selected.delete(id);
    btn.classList.remove('selected');
  } else {
    selected.add(id);
    btn.classList.add('selected');
  }
  document.getElementById('countBadge').textContent = selected.size + (selected.size===1 ? ' concern geselecteerd' : ' concerns geselecteerd');
  document.getElementById('showResultsBtn').disabled = selected.size===0;
  document.getElementById('results').style.display = 'none';
  scheduleIdleReset();
}

function computeResults(){
  const ids = [...selected];
  const scored = treatments.map(t=>{
    let score = 0;
    const matched = [];
    ids.forEach(cid=>{
      const c = concerns.find(x=>x.id===cid);
      const s = c.scores[t.id];
      score += s;
      if(s>0) matched.push({label:c.label, strength:s});
    });
    matched.sort((a,b)=>b.strength-a.strength);
    return {...t, score, matched, maxScore: ids.length*3};
  });
  scored.sort((a,b)=>b.score-a.score);
  return scored;
}

function renderResults(){
  const scored = computeResults();
  const top = scored[0];
  const rest = scored.slice(1);

  const topHolder = document.getElementById('topPickHolder');
  topHolder.innerHTML = `
    <div class="top-pick" style="background:${top.color};">
      <span class="tag">${top.tag}</span>
      <h3>${top.name}</h3>
      <div class="works-with">Werkt met ${top.worksWith} &middot; ${top.mainGoal}</div>
      <p class="explain">${top.explain}</p>
      <div class="result-box">
        <b>Verwacht resultaat</b>
        ${top.result}
      </div>
      ${top.matched.length ? `<div class="matched-list">${top.matched.map(m=>`<span class="matched-chip">${m.label} ${'●'.repeat(m.strength)}${'○'.repeat(3-m.strength)}</span>`).join('')}</div>` : ''}
      <p style="margin:16px 0 0;"><a class="cta-btn" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Boek je gratis consult</a></p>
    </div>
  `;

  const comboHolder = document.getElementById('comboNoteHolder');
  const jointTop = scored.filter(t => t.score === top.score);
  const second = rest[0];
  if(top.score > 0 && jointTop.length > 1){
    const names = jointTop.map(t => `<b>${t.name} (${t.tag})</b>`).join(', ');
    comboHolder.innerHTML = `<div class="combo-note">Jouw skin concerns matchen precies even goed met ${names}. Bespreek tijdens je gratis consult welke behandeling, of combinatie, het beste bij je past.</div>`;
  } else if(second && top.score > 0 && (top.score - second.score) <= 1){
    comboHolder.innerHTML = `<div class="combo-note">Jouw skin concerns matchen sterk met zowel <b>${top.name} (${top.tag})</b> als <b>${second.name} (${second.tag})</b>. Bespreek tijdens je gratis consult of een combinatie een optie is.</div>`;
  } else {
    comboHolder.innerHTML = '';
  }

  const otherHolder = document.getElementById('otherPicksHolder');
  otherHolder.innerHTML = rest.map(t=>{
    const pct = t.maxScore>0 ? Math.round((t.score/t.maxScore)*100) : 0;
    return `
      <div class="other-card">
        <span class="tag-dot"><span class="dot" style="background:${t.color};"></span>${t.tag}</span>
        <h4>${t.name}</h4>
        <div class="score-bar-track"><div class="score-bar-fill" style="width:${pct}%; background:${t.color};"></div></div>
        <p>${t.mainGoal}</p>
        <a class="cta-link" href="${BOOKING_URL}" target="_blank" rel="noopener noreferrer">Boek gratis consult</a>
      </div>
    `;
  }).join('');

  document.getElementById('results').style.display = 'block';
  document.getElementById('results').scrollIntoView({behavior:'smooth', block:'start'});
  scheduleIdleReset();
}

function renderReference(){
  const refGrid = document.getElementById('refGrid');
  refGrid.innerHTML = treatments.map(t=>`
    <div class="ref-card" style="background:${t.color};">
      <span class="tag">${t.tag}</span>
      <h5>${t.name}</h5>
      <p>${t.explain}</p>
      <div class="works">Werkt met: ${t.worksWith}</div>
    </div>
  `).join('');

  document.getElementById('compareBody').innerHTML = treatments.map(t=>`
    <tr><td>${t.name}</td><td>${t.worksWith}</td><td>${t.mainGoal}</td></tr>
  `).join('');

  document.getElementById('matrixBody').innerHTML = concerns.map(c=>`
    <tr>
      <td>${c.label}</td>
      <td class="dots">${dotsForMatrix(c.scores.rejuran)}</td>
      <td class="dots">${dotsForMatrix(c.scores.profhilo)}</td>
      <td class="dots">${dotsForMatrix(c.scores.structura)}</td>
      <td class="dots">${dotsForMatrix(c.scores.sculptra)}</td>
    </tr>
  `).join('');
}

function dotsForMatrix(score){
  if(score===0) return 'n.v.t.';
  return '●'.repeat(score);
}

function resetWizard(){
  selected.clear();
  document.querySelectorAll('.pill').forEach(p=>p.classList.remove('selected'));
  document.getElementById('countBadge').textContent = '0 concerns geselecteerd';
  document.getElementById('showResultsBtn').disabled = true;
  document.getElementById('results').style.display = 'none';
  window.scrollTo({top:0, behavior:'smooth'});
  clearIdleReset();
}

// ---------- Kiosk idle-reset ----------
// Zolang er minstens 1 concern geselecteerd is, loopt er een idle-timer die
// bij elke klik/tik in de app opnieuw wordt gestart. Zonder interactie
// binnen IDLE_RESET_SECONDS valt de wizard terug naar stap 1.

function scheduleIdleReset(){
  clearIdleReset();
  if(selected.size > 0){
    idleTimerId = setTimeout(resetWizard, IDLE_RESET_SECONDS * 1000);
  }
}

function clearIdleReset(){
  if(idleTimerId !== null){
    clearTimeout(idleTimerId);
    idleTimerId = null;
  }
}

document.addEventListener('click', scheduleIdleReset);
document.addEventListener('touchstart', scheduleIdleReset);

document.getElementById('showResultsBtn').addEventListener('click', renderResults);
document.getElementById('resetBtn').addEventListener('click', resetWizard);

renderPills();
renderReference();
