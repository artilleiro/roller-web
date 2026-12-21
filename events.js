const agenda = document.querySelector('.agenda');
const locale = document.documentElement.lang;
const today = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date());

const events = Array.from(agenda.querySelectorAll('.event'), trigger => {
  const dialog = document.getElementById(trigger.getAttribute('aria-controls'));
  const start = trigger.querySelector('time').dateTime;
  const date = start.slice(0, 10);
  trigger.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  if (date < today) {
    dialog.querySelector('.button')?.remove();
    if (trigger.dataset.past) trigger.querySelector('.link').textContent = trigger.dataset.past;
  }
  return { date, start, trigger };
}).sort((a, b) => a.start.localeCompare(b.start));

if (agenda.classList.contains('preview')) {
  const next = events.filter(event => event.date >= today).slice(0, 3);
  events.forEach(event => { event.trigger.hidden = !next.includes(event); });
  next.forEach(event => agenda.append(event.trigger));
  agenda.hidden = !next.length;
} else {
  setupCalendar();
}

function setupCalendar() {
  const calendar = agenda.querySelector('.calendar');
  const grid = calendar.querySelector('.days');
  const list = agenda.querySelector('.list');
  const initial = events.find(event => event.date >= today)?.date || today;
  const month = new Date(initial.slice(0, 7) + '-01T12:00:00');
  // Some browsers fall back to Spanish for Galician date formatting.
  const monthsGL = ['xaneiro', 'febreiro', 'marzo', 'abril', 'maio', 'xuño',
    'xullo', 'agosto', 'setembro', 'outubro', 'novembro', 'decembro'];
  const weekdaysGL = ['lun', 'mar', 'mér', 'xov', 'ven', 'sáb', 'dom'];
  const pad = number => String(number).padStart(2, '0');

  const filter = list.querySelector('.day-filter');
  const reset = filter.querySelector('button');
  const status = filter.querySelector('strong');
  const prompt = status.textContent;

  function render() {
    const year = month.getFullYear();
    const index = month.getMonth();
    const key = year + '-' + pad(index + 1);
    const visible = events.filter(event => event.date.startsWith(key));
    calendar.querySelector('h2').textContent = locale === 'gl'
      ? monthsGL[index] + ' de ' + year
      : month.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
    list.querySelector('.empty').hidden = !!visible.length;
    events.forEach(event => { event.trigger.hidden = true; });
    visible.forEach(event => list.append(event.trigger));
    filter.hidden = !visible.length;
    status.textContent = prompt;

    function selectDay(cell, day, matches) {
      const selected = grid.querySelector('[aria-pressed="true"]');
      selected?.setAttribute('aria-pressed', 'false');
      cell.setAttribute('aria-pressed', 'true');
      visible.forEach(event => { event.trigger.hidden = !matches.includes(event); });
      filter.hidden = false;
      status.textContent = locale === 'gl'
        ? day + ' de ' + monthsGL[index]
        : new Date(year, index, day).toLocaleDateString(locale, { day: 'numeric', month: 'long' });
    }

    reset.onclick = () => {
      grid.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
      visible.forEach(event => { event.trigger.hidden = false; });
      filter.hidden = true;
      visible[0]?.trigger.focus({ preventScroll: true });
    };
    grid.replaceChildren();
    for (let i = 0; i < 7; i++) {
      const label = document.createElement('span');
      label.textContent = locale === 'gl'
        ? weekdaysGL[i]
        : new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: 'short' });
      grid.append(label);
    }
    const count = new Date(year, index + 1, 0).getDate();
    for (let day = 1; day <= count; day++) {
      const matches = visible.filter(event => event.date === key + '-' + pad(day));
      const cell = document.createElement(matches.length ? 'button' : 'span');
      if (day === 1) cell.style.gridColumnStart = (month.getDay() + 6) % 7 + 1;
      cell.textContent = day;
      if (matches.length) {
        cell.setAttribute('aria-label', day + ' · ' + matches.map(e => e.trigger.querySelector('strong').textContent).join(', '));
        cell.setAttribute('aria-pressed', 'false');
        cell.onclick = () => selectDay(cell, day, matches);
      }
      grid.append(cell);
    }
  }

  calendar.querySelectorAll('.month-nav button').forEach((button, index) => {
    button.onclick = () => {
      month.setMonth(month.getMonth() + (index ? 1 : -1));
      render();
    };
  });
  calendar.hidden = false;
  render();
}
