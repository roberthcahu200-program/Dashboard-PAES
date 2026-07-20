// Métricas fijas: nombre, total de temas, ponderación estratégica (%), color
const data = [
  { name: 'Matemática M1', total: 16, weight: 35, color: '#33d1ff', learned: 0 },
  { name: 'Matemática M2', total: 31, weight: 35, color: '#ff7a33', learned: 0 },
  { name: 'Competencia lectora', total: 8, weight: 20, color: '#2ee6a6', learned: 0 },
  { name: 'Física', total: 4, weight: 6, color: '#ffb833', learned: 0 },
  { name: 'Biología', total: 4, weight: 2, color: '#ffd166', learned: 0 },
  { name: 'Química', total: 3, weight: 2, color: '#ffe6a3', learned: 0 }
];

const cx = 130, cy = 130, rOuter = 118, rInner = 78;
const svg = document.getElementById('ring');
const rowsEl = document.getElementById('rows');
const tooltip = document.getElementById('tooltip');
const ringBox = document.querySelector('.ring-box');
const centerPct = document.getElementById('center-pct');

function polar(r, angleDeg) {
  const a = (angleDeg - 90) * Math.PI / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function arcPath(startAngle, endAngle, rOut, rIn) {
  if (endAngle - startAngle <= 0.001) return '';
  const large = (endAngle - startAngle) > 180 ? 1 : 0;
  const [x1, y1] = polar(rOut, startAngle);
  const [x2, y2] = polar(rOut, endAngle);
  const [x3, y3] = polar(rIn, endAngle);
  const [x4, y4] = polar(rIn, startAngle);
  return `M ${x1} ${y1} A ${rOut} ${rOut} 0 ${large} 1 ${x2} ${y2} L ${x3} ${y3} A ${rIn} ${rIn} 0 ${large} 0 ${x4} ${y4} Z`;
}

function renderRows() {
  rowsEl.innerHTML = '';
  data.forEach((d, i) => {
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = `
      <span class="dot" style="background:${d.color}"></span>
      <span class="row-name">${d.name} <span class="row-weight">${d.weight}%</span></span>
      <input type="number" value="${d.learned}" min="0" max="${d.total}" data-i="${i}">
      <span class="row-total">/ ${d.total}</span>
    `;
    rowsEl.appendChild(row);
  });
  rowsEl.querySelectorAll('input').forEach(inp => {
    inp.addEventListener('input', e => {
      const i = +e.target.dataset.i;
      let v = +e.target.value || 0;
      v = Math.max(0, Math.min(data[i].total, v));
      data[i].learned = v;
      drawRing();
    });
  });
}

function drawRing() {
  svg.innerHTML = '';
  let start = 0;

  data.forEach((d, i) => {
    const sweep = d.weight / 100 * 360;
    const end = start + sweep;
    const fillFrac = d.total ? d.learned / d.total : 0;
    const filledEnd = start + sweep * fillFrac;

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.classList.add('segment');
    g.style.color = d.color;
    g.dataset.i = i;

    const track = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    track.setAttribute('d', arcPath(start, end, rOuter, rInner));
    track.setAttribute('fill', '#1e2733');
    g.appendChild(track);

    if (filledEnd > start) {
      const fill = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      fill.classList.add('fill-arc');
      fill.setAttribute('d', arcPath(start, filledEnd, rOuter, rInner));
      fill.setAttribute('fill', d.color);
      g.appendChild(fill);
    }

    g.addEventListener('mousemove', e => showTooltip(e, d, fillFrac));
    g.addEventListener('mouseleave', hideTooltip);

    svg.appendChild(g);
    start = end;
  });

  const totalLearned = data.reduce((s, d) => s + d.learned / d.total * d.weight, 0);
  centerPct.textContent = Math.round(totalLearned) + '%';
}

function showTooltip(e, d, fillFrac) {
  const rect = ringBox.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  tooltip.innerHTML = `<span class="t-name">${d.name}</span><span class="t-pct">${d.weight}% del total</span><br><span style="color:var(--text-muted)">${d.learned}/${d.total} temas — ${Math.round(fillFrac * 100)}% avanzado</span>`;
  tooltip.style.left = x + 'px';
  tooltip.style.top = y + 'px';
  tooltip.classList.add('visible');
}

function hideTooltip() {
  tooltip.classList.remove('visible');
}

renderRows();
drawRing();
