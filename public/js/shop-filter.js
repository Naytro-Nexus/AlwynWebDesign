// JS for Query Selector for filtering products by category
document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('[data-category]').forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
    });

    document.querySelectorAll('[data-filter]').forEach(b => b.classList.replace('btn-dark', 'btn-outline-dark'));
    btn.classList.replace('btn-outline-dark', 'btn-dark');
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const filter = params.get('filter') || 'all';

  // apply filter immediately
  document.querySelectorAll('[data-category]').forEach(card => {
    card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
  });

  // highlight the matching button
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.classList.toggle('btn-dark', btn.dataset.filter === filter);
    btn.classList.toggle('btn-outline-dark', btn.dataset.filter !== filter);
  });
});