const cards = [...document.querySelectorAll('.eco-card')];
const filters = [...document.querySelectorAll('[data-filter]')];
const search = document.querySelector('#property-search');
const count = document.querySelector('#property-count');
const empty = document.querySelector('#property-empty');
let category = 'all';

function updateDirectory() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;

  for (const card of cards) {
    const inCategory = category === 'all' || card.dataset.cat.split(' ').includes(category);
    card.hidden = !inCategory || !card.textContent.toLowerCase().includes(query);
    if (!card.hidden) visible += 1;
  }

  count.textContent = visible === 1 ? '1 property' : `${visible} properties`;
  empty.hidden = visible !== 0;

  for (const filter of filters) {
    filter.setAttribute('aria-pressed', String(filter.dataset.filter === category));
  }
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    category = filter.dataset.filter;
    updateDirectory();
  });
}
search.addEventListener('input', updateDirectory);

for (const shortcut of document.querySelectorAll('[data-property-link]')) {
  shortcut.addEventListener('click', () => {
    const card = document.getElementById(shortcut.hash.slice(1));
    if (card.hidden) {
      category = 'all';
      search.value = '';
      updateDirectory();
    }
    card.focus({ preventScroll: true });
  });
}

for (const card of cards.filter(card => card.matches('a'))) {
  card.addEventListener('click', () => {
    window.gtag?.('event', 'ecosystem_property_click', {
      brand: 'ATechSpot',
      property: card.dataset.property,
      destination: card.href,
    });
  });
}
