const fallback = {
  version: '0.1.0',
  product: { name: 'Project Desk', summary: 'A small web app for turning incoming work into a traceable plan.' },
  screens: [{
    id: 'SCR-01', title: 'Work queue',
    prd: { scenario: 'A coordinator opens the app at the start of a work session.', goal: 'Help a coordinator find the next item to review.', path: ['Open the queue', 'Filter by stage', 'Open one item', 'Review the detail'] },
    spec: [
      { trigger: 'Select a stage filter', systemResponse: 'Update the visible list and count', constraints: ['Keep search text', 'Do not change item data'] },
      { trigger: 'Open an item', systemResponse: 'Show detail, source note, and next action', constraints: ['Keep the current filter', 'Show an empty state when the item was removed'] }
    ],
    changes: { current: 'The queue shows items and a small detail panel.', proposed: 'The queue keeps the filter visible and exposes the reason, next action, and last change in the detail panel.', reason: 'Reduce context switching during review.', openQuestions: ['Should filters persist between sessions?'] },
    acceptance: [
      { kind: 'success', steps: ['Open queue', 'Select In review'], expected: 'Only matching items remain and the count is updated.' },
      { kind: 'permission', steps: ['Open a read-only item', 'Try to edit'], expected: 'Edit is unavailable and the item is unchanged.' },
      { kind: 'boundary', steps: ['Filter to no results', 'Clear the filter'], expected: 'An empty state appears, then the original list returns.' }
    ],
    prototypeTargets: [{ label: 'Stage filter', selector: '[data-target=stage-filter]', proposedOnly: false }, { label: 'Detail panel', selector: '[data-target=detail-panel]', proposedOnly: false }],
    sources: ['S-01', 'S-02']
  }], stateLinks: []
};

let data = fallback;
let current = 0;
let tab = 'prd';
const reviewMarks = new Map();
const $ = (id) => document.getElementById(id);
const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const screen = () => data.screens[current];

function renderPreview() {
  const item = screen();
  $('preview').innerHTML = `<div class="mock-window"><div class="mock-toolbar"><strong>${esc(data.product.name)} / Work queue</strong><span class="badge">${item.id}</span></div><div class="mock-content"><div class="mock-list"><h3>Items to review</h3><div class="filter-row"><button class="filter active" data-target="stage-filter">In review · 4</button><button class="filter">All items</button></div><div class="work-item selected"><div><strong>Update workspace access</strong><span>In review · changed 12 min ago</span></div><span>Open →</span></div><div class="work-item"><div><strong>Prepare release notes</strong><span>Waiting · changed yesterday</span></div><span>Open →</span></div><div class="work-item"><div><strong>Archive old draft</strong><span>Done · changed last week</span></div><span>View →</span></div></div><div class="detail" data-target="detail-panel"><h3>Selected item</h3><div class="detail-row"><b>Reason</b>Access request needs one reviewer.</div><div class="detail-row"><b>Next action</b>Check the requested role and confirm the owner.</div><div class="detail-row"><b>Last change</b>Stage changed to In review.</div></div></div></div>`;
}

function renderNavigation() {
  $('screen-nav').innerHTML = data.screens.map((item, index) => `<button class="screen-button ${index === current ? 'active' : ''}" data-screen-index="${index}"><span>${esc(item.id)}</span>${esc(item.title)}</button>`).join('');
  $('screen-nav').querySelectorAll('[data-screen-index]').forEach((button) => button.addEventListener('click', () => selectScreen(Number(button.dataset.screenIndex))));
}

function renderStateMap() {
  const links = data.stateLinks ?? [];
  $('state-links').innerHTML = links.length ? links.map((link) => `<button class="state-link" data-state-to="${esc(link.to)}"><strong>${esc(link.label)}</strong><span>${esc(link.from)} → ${esc(link.to)}${link.target ? ` · ${esc(link.target)}` : ''}</span></button>`).join('') : '<p class="muted">No state links supplied yet.</p>';
  $('state-links').querySelectorAll('[data-state-to]').forEach((button) => button.addEventListener('click', () => { const index = data.screens.findIndex((item) => item.id === button.dataset.stateTo); if (index >= 0) { selectScreen(index); $('state-dialog').close(); } }));
}

function section(title, body) { return `<section class="section"><h3>${title}</h3>${body}</section>`; }
function renderInspector() {
  const item = screen();
  $('screen-id').textContent = item.id; $('screen-title').textContent = item.title; $('inspector-title').textContent = item.title;
  const count = item.changes.openQuestions.length; $('question-count').textContent = `${count} open question${count === 1 ? '' : 's'}`;
  if (tab === 'prd') $('inspector-body').innerHTML = section('Scenario', `<p>${esc(item.prd.scenario)}</p>`) + section('Goal', `<p>${esc(item.prd.goal)}</p>`) + section('Review path', `<ol class="path">${item.prd.path.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>`);
  if (tab === 'spec') $('inspector-body').innerHTML = item.spec.map((spec) => `<div class="spec-item"><strong>${esc(spec.trigger)}</strong><p>${esc(spec.systemResponse)}</p><p class="muted">${spec.constraints.map(esc).join(' · ')}</p></div>`).join('');
  if (tab === 'changes') $('inspector-body').innerHTML = `<div class="change-grid"><div class="change-card current"><h4>Current behavior</h4><p>${esc(item.changes.current)}</p></div><div class="change-card proposed"><h4>Proposed behavior</h4><p>${esc(item.changes.proposed)}</p></div><div class="change-card"><h4>Reason</h4><p>${esc(item.changes.reason)}</p></div><div class="change-card"><h4>Open questions</h4><p>${item.changes.openQuestions.map(esc).join('<br>')}</p></div></div>`;
  if (tab === 'acceptance') $('inspector-body').innerHTML = item.acceptance.map((check, index) => `<div class="check ${reviewMarks.get(item.id)?.has(index) ? 'done' : ''}"><input type="checkbox" data-check="${index}" ${reviewMarks.get(item.id)?.has(index) ? 'checked' : ''}><label><strong>${esc(check.kind)}</strong><br>${check.steps.map(esc).join(' → ')}<br><span class="muted">${esc(check.expected)}</span></label></div>`).join('');
  $('inspector-body').querySelectorAll('[data-check]').forEach((input) => input.addEventListener('change', () => { const marks = reviewMarks.get(item.id) ?? new Set(); input.checked ? marks.add(Number(input.dataset.check)) : marks.delete(Number(input.dataset.check)); reviewMarks.set(item.id, marks); renderInspector(); }));
}
function selectScreen(index) { current = index; tab = 'prd'; location.hash = screen().id; renderNavigation(); renderPreview(); renderInspector(); }
function copyScreen() { const item = screen(); const text = JSON.stringify(item, null, 2); navigator.clipboard?.writeText(text).then(() => $('copy-status').textContent = 'Copied').catch(() => { $('copy-status').textContent = 'Copy unavailable. Use the browser menu.'; }); }
function wire() {
  document.querySelectorAll('.tab').forEach((button) => button.addEventListener('click', () => { tab = button.dataset.tab; document.querySelectorAll('.tab').forEach((tabButton) => tabButton.classList.toggle('active', tabButton === button)); renderInspector(); }));
  $('copy-screen').addEventListener('click', copyScreen); $('open-plan').addEventListener('click', () => $('plan-dialog').showModal()); $('close-plan').addEventListener('click', () => $('plan-dialog').close()); $('open-state-map').addEventListener('click', () => { renderStateMap(); $('state-dialog').showModal(); }); $('close-state-map').addEventListener('click', () => $('state-dialog').close()); $('load-file').addEventListener('click', () => $('file-input').click()); $('file-input').addEventListener('change', async (event) => { const file = event.target.files?.[0]; if (!file) return; data = JSON.parse(await file.text()); current = 0; $('product-name').textContent = data.product.name; $('plan-text').textContent = data.product.summary; renderStateMap(); selectScreen(0); });
}
async function start() { try { const response = await fetch('../examples/output.json'); if (response.ok) data = await response.json(); } catch { /* file:// uses the safe sample */ } $('product-name').textContent = data.product.name; $('plan-text').textContent = data.product.summary; wire(); const hashIndex = data.screens.findIndex((item) => item.id === location.hash.slice(1)); selectScreen(hashIndex >= 0 ? hashIndex : 0); }
start();
