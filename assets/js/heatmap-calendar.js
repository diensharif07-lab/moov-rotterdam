// MOOV heatmap calendar — monthly view, orange shading by per-day booking count.
// Used in the booking module on app.html.
//
// API:
//   createHeatmap(rootEl, {
//     blockedThroughISO,   // 'YYYY-MM-DD'  inclusive (e.g. '2026-06-12')
//     initialMonth,        // { year, month0 } — month0 is 0..11
//     maxPerDay,           // 4
//     loadAvailability,    // async (startISO, endISO) => Map<isoDate, count>
//     onSelect,            // (isoDate | null) => void
//   })
//   returns { setSelected(iso), refresh() }

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DOW = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

const pad = (n) => String(n).padStart(2, '0');
export const isoOf = (y, m0, d) => `${y}-${pad(m0 + 1)}-${pad(d)}`;

function dayName(y, m0, d) {
  const wk = new Date(Date.UTC(y, m0, d)).getUTCDay();
  return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][wk];
}
function shortLabel(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${dayName(y, m - 1, d)} ${MONTH_NAMES[m - 1].slice(0,3)} ${d}`;
}

export function createHeatmap(root, opts) {
  const {
    blockedThroughISO,
    initialMonth,
    maxPerDay = 4,
    loadAvailability,
    onSelect,
  } = opts;

  const today = new Date();
  const todayY = today.getFullYear(), todayM0 = today.getMonth();
  let cur = { year: initialMonth?.year ?? todayY, month0: initialMonth?.month0 ?? todayM0 };
  let selected = null;        // 'YYYY-MM-DD'
  let counts = new Map();     // iso -> count

  root.classList.add('heatmap');
  root.innerHTML = `
    <div class="heatmap__header">
      <button type="button" class="heatmap__nav-btn" data-act="prev" aria-label="Previous month">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <span class="heatmap__month" data-el="month"></span>
      <button type="button" class="heatmap__nav-btn" data-act="next" aria-label="Next month">
        <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
    <span class="heatmap__selected-chip" data-el="chip" hidden></span>
    <div class="heatmap__grid" data-el="grid"></div>
    <div class="heatmap__legend">
      <span>less busy</span>
      <span class="heatmap__legend-swatch" style="background:var(--heat-0)"></span>
      <span class="heatmap__legend-swatch" style="background:var(--heat-1)"></span>
      <span class="heatmap__legend-swatch" style="background:var(--heat-2)"></span>
      <span class="heatmap__legend-swatch" style="background:var(--heat-3)"></span>
      <span class="heatmap__legend-swatch" style="background:var(--heat-4)"></span>
      <span>full</span>
    </div>
  `;

  const monthEl = root.querySelector('[data-el="month"]');
  const chipEl  = root.querySelector('[data-el="chip"]');
  const gridEl  = root.querySelector('[data-el="grid"]');
  const prevBtn = root.querySelector('[data-act="prev"]');
  const nextBtn = root.querySelector('[data-act="next"]');

  prevBtn.addEventListener('click', () => navigate(-1));
  nextBtn.addEventListener('click', () => navigate(+1));

  function navigate(delta) {
    let m0 = cur.month0 + delta, y = cur.year;
    if (m0 < 0) { m0 = 11; y--; }
    if (m0 > 11) { m0 = 0; y++; }
    if (y < todayY || (y === todayY && m0 < todayM0)) return; // clamp at current month
    cur = { year: y, month0: m0 };
    render();
  }

  function startEndISO(y, m0) {
    const startISO = isoOf(y, m0, 1);
    const lastDay = new Date(y, m0 + 1, 0).getDate();
    const endISO = isoOf(y, m0, lastDay);
    return { startISO, endISO };
  }

  function heatClass(count) {
    if (count <= 0) return '';
    if (count === 1) return 'h-1';
    if (count === 2) return 'h-2';
    if (count === 3) return 'h-3';
    return 'h-4';
  }

  function setSelected(iso) {
    selected = iso;
    if (iso) {
      chipEl.textContent = `selected: ${shortLabel(iso)}`;
      chipEl.hidden = false;
    } else {
      chipEl.hidden = true;
    }
    // restamp selection class without full re-render
    gridEl.querySelectorAll('.heatmap__cell').forEach((el) => {
      el.classList.toggle('is-selected', el.dataset.iso === iso);
    });
  }

  async function render() {
    const { year: y, month0: m0 } = cur;
    monthEl.textContent = `${MONTH_NAMES[m0]} ${y}`;
    prevBtn.disabled = (y === todayY && m0 === todayM0);

    // Pull availability for this month.
    const { startISO, endISO } = startEndISO(y, m0);
    try { counts = await loadAvailability(startISO, endISO); }
    catch { counts = new Map(); }

    // Build grid: blank leading cells, then days 1..N.
    let html = DOW.map((d) => `<div class="heatmap__dow">${d}</div>`).join('');
    const first = new Date(y, m0, 1).getDay();
    const leading = (first + 6) % 7; // Mon=0
    for (let i = 0; i < leading; i++) html += `<div class="heatmap__cell is-empty" aria-hidden="true"></div>`;

    const daysInMonth = new Date(y, m0 + 1, 0).getDate();
    const todayISO = isoOf(todayY, todayM0, today.getDate());

    for (let d = 1; d <= daysInMonth; d++) {
      const iso = isoOf(y, m0, d);
      const count = counts.get(iso) || 0;
      const isPast = iso < todayISO;
      const isBlocked = iso <= blockedThroughISO;
      const isFull = count >= maxPerDay;

      let cls = 'heatmap__cell';
      let title = '';
      let role = 'button';
      let tab = '0';
      let aria = '';

      if (isPast) {
        cls += ' is-empty';
        role = ''; tab = '-1'; aria = 'aria-hidden="true"';
      } else if (isBlocked) {
        cls += ' is-disabled';
        title = 'fully booked — exam-week rush';
        role = ''; tab = '-1';
        aria = `aria-disabled="true" aria-label="${iso} — fully booked"`;
      } else if (isFull) {
        cls += ' is-full';
        title = 'fully booked — pick another day';
        role = ''; tab = '-1';
        aria = `aria-disabled="true" aria-label="${iso} — full"`;
      } else {
        cls += ' ' + heatClass(count);
        aria = `aria-label="${shortLabel(iso)} — ${count} of ${maxPerDay} booked"`;
      }

      if (selected === iso) cls += ' is-selected';

      const sub = isBlocked ? 'X' : isFull ? 'FULL' : `${count}/${maxPerDay}`;
      html += `<button type="button" class="${cls}" data-iso="${iso}" ${role ? `role="${role}"` : ''} tabindex="${tab}" ${aria} ${title ? `title="${title}"` : ''}>
        <span class="heatmap__cell__num">${d}</span>
        <span class="heatmap__cell__sub">${sub}</span>
      </button>`;
    }

    gridEl.innerHTML = html;

    gridEl.querySelectorAll('.heatmap__cell').forEach((cell) => {
      if (cell.classList.contains('is-empty') ||
          cell.classList.contains('is-disabled') ||
          cell.classList.contains('is-full')) return;
      cell.addEventListener('click', () => {
        const iso = cell.dataset.iso;
        const next = (selected === iso) ? null : iso;
        setSelected(next);
        onSelect && onSelect(next);
      });
    });
  }

  render();

  return {
    setSelected,
    refresh: render,
    getSelected: () => selected,
  };
}
