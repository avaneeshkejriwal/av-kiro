// ===== HOME PAGE LOGIC =====

function switchTab(type) {
  document.querySelectorAll('.tab-btn').forEach((b, i) => {
    b.classList.toggle('active', (i === 0 && type === 'lost') || (i === 1 && type === 'found'));
  });
  document.getElementById('lostTab').classList.toggle('active', type === 'lost');
  document.getElementById('foundTab').classList.toggle('active', type === 'found');
  const viewLink = document.getElementById('viewAllLink');
  if (viewLink) {
    viewLink.href = type === 'lost' ? 'lost-items.html' : 'found-items.html';
    viewLink.innerHTML = `View All ${type === 'lost' ? 'Lost' : 'Found'} Items <i class="fas fa-arrow-right"></i>`;
  }
}

function renderRecentItems() {
  const lostTab  = document.getElementById('lostTab');
  const foundTab = document.getElementById('foundTab');
  if (!lostTab || !foundTab) return;

  const recentLost  = lostItems.slice(-4).reverse();
  const recentFound = foundItems.slice(-4).reverse();

  lostTab.innerHTML  = recentLost.length  ? recentLost.map(i  => renderItemCard(i,  false)).join('') : '<div class="empty-state"><div class="empty-state-icon"><i class="fas fa-box-open"></i></div><h3>No lost items reported yet</h3></div>';
  foundTab.innerHTML = recentFound.length ? recentFound.map(i => renderItemCard(i,  true)).join('') :  '<div class="empty-state"><div class="empty-state-icon"><i class="fas fa-hand-holding-heart"></i></div><h3>No found items reported yet</h3></div>';
}

function handleHeroSearch() {
  const q = document.getElementById('heroSearch').value.trim();
  if (q) window.location.href = `lost-items.html?q=${encodeURIComponent(q)}`;
  else   window.location.href = 'lost-items.html';
}

document.getElementById('heroSearch')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') handleHeroSearch();
});

// Update stat counts dynamically
function updateHomeStats() {
  const stat1 = document.getElementById('stat1');
  const stat2 = document.getElementById('stat2');
  const stat3 = document.getElementById('stat3');
  const stat4 = document.getElementById('stat4');

  const cards = document.querySelectorAll('.stat-card');
  if (cards[0]) cards[0].dataset.count = lostItems.length;
  if (cards[1]) cards[1].dataset.count = foundItems.length;
  const returned = returnedItems.length;
  if (cards[2]) cards[2].dataset.count = returned;
  const pct = foundItems.length > 0 ? Math.round((returned / foundItems.length) * 100) : 0;
  if (cards[3]) cards[3].dataset.count = pct;
}

document.addEventListener('DOMContentLoaded', () => {
  renderRecentItems();
  updateHomeStats();
});
