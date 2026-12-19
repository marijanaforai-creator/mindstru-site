(() => {
  const form = document.querySelector('[data-catalog-filter]');
  if (!form) return;
  const search = form.querySelector('input');
  const category = form.querySelector('select');
  const cards = [...document.querySelectorAll('[data-product]')];
  const status = document.querySelector('[data-result-status]');
  const empty = document.querySelector('[data-no-results]');
  const normalize = (s) => s.toLocaleLowerCase('sr-Latn').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'dj');
  function filter() {
    const q = normalize(search.value.trim());
    const c = category.value;
    let count = 0;
    for (const card of cards) {
      const visible = (!q || normalize(card.dataset.search).includes(q)) &&
        (!c || card.dataset.categories.split(',').includes(c));
      card.hidden = !visible;
      if (visible) count++;
    }
    status.textContent = count === 1 ? 'Prikazan je 1 proizvod.' : 'Prikazano proizvoda: ' + count + '.';
    empty.hidden = count > 0;
  }
  form.addEventListener('submit', (event) => {event.preventDefault(); filter();});
  form.addEventListener('input', filter);
  form.addEventListener('reset', () => requestAnimationFrame(filter));
  form.hidden = false;
  filter();
})();
