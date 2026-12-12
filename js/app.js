// ===== EMAIL VALIDATION =====
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== GLOBAL APP UTILITIES =====

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 10);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
  });
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// Mark active nav link
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
  if (link.getAttribute('href') === window.location.pathname.split('/').pop()) {
    link.classList.add('active');
  }
});

// ===== TOAST NOTIFICATIONS =====
function showToast(title, message, type = 'info', duration = 4000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fas ${icons[type] || icons.info} toast-icon"></i>
    <div class="toast-text">
      <div class="toast-title">${title}</div>
      <div class="toast-msg">${message}</div>
    </div>
    <button class="toast-close" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>`;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 50);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, duration);
}

// ===== MODAL HELPERS =====
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.classList.add('active'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.classList.remove('active'); document.body.style.overflow = ''; }
}
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ===== RENDER ITEM CARD =====
function renderItemCard(item, showClaimBtn = true) {
  const isLost  = item.type === 'lost';
  const icon    = getItemIcon(item.category);
  const date    = formatDate(isLost ? item.dateLost : item.dateFound);
  const dateLabel = isLost ? 'Lost on' : 'Found on';
  const badgeClass = isLost ? 'badge-lost' : (item.status === 'returned' ? 'badge-returned' : 'badge-found');
  const badgeLabel = isLost ? 'LOST' : (item.status === 'returned' ? 'RETURNED' : 'FOUND');
  const hasMatch = item.matches && item.matches.length > 0;

  return `
  <div class="item-card" data-id="${item.id}">
    <div class="item-card-img">
      ${item.image ? `<img src="${item.image}" alt="${item.name}" />` : `<i class="fas ${icon} no-img"></i>`}
      <span class="item-card-badge ${badgeClass}">${badgeLabel}</span>
      ${hasMatch ? `<span class="item-card-badge badge-pending" style="left:auto;right:12px"><i class="fas fa-bolt"></i> Match</span>` : ''}
    </div>
    <div class="item-card-body">
      <div class="item-card-title">${item.name}</div>
      <div class="item-card-meta">
        <span class="item-meta-tag"><i class="fas fa-tag"></i>${item.category}</span>
        <span class="item-meta-tag"><i class="fas fa-circle" style="color:${getColorHex(item.color)}"></i>${item.color}</span>
        <span class="item-meta-tag"><i class="fas fa-map-marker-alt"></i>${item.location}</span>
        <span class="item-meta-tag"><i class="fas fa-calendar"></i>${dateLabel}: ${date}</span>
      </div>
      <div class="item-card-desc">${item.publicDescription || item.description}</div>
      <div class="tracking-id">ID: ${item.trackingId}</div>
    </div>
    <div class="item-card-footer">
      ${showClaimBtn && !isLost && item.status !== 'returned' && item.status !== 'approved' ?
        `<a href="claim-item.html?id=${item.id}&type=found" class="btn btn-primary btn-sm"><i class="fas fa-hand-holding-heart"></i> Claim This Item</a>` : ''}
      ${showClaimBtn && isLost && item.status === 'active' ?
        `<a href="claim-item.html?id=${item.id}&type=lost" class="btn btn-primary btn-sm"><i class="fas fa-hand-holding-heart"></i> This Is Mine</a>` : ''}
      ${showClaimBtn && isLost && item.status === 'claimed' ?
        `<span class="btn btn-sm" style="background:var(--warning-light);color:var(--warning);border-color:var(--warning-light);pointer-events:none"><i class="fas fa-clock"></i> Claim Pending</span>` : ''}
      ${isLost && hasMatch && item.status === 'active' ? `<a href="found-items.html" class="btn btn-outline btn-sm"><i class="fas fa-bolt"></i> See Match</a>` : ''}
      ${item.status === 'returned' ? `<span class="btn btn-success btn-sm" style="pointer-events:none;opacity:0.8"><i class="fas fa-check"></i> Returned</span>` : ''}
      <button class="btn btn-outline btn-sm" onclick="viewItemDetails('${item.id}','${item.type}')"><i class="fas fa-eye"></i> View</button>
    </div>
  </div>`;
}

function getColorHex(color) {
  const map = { Black:'#1a1a1a', Blue:'#3b82f6', Red:'#ef4444', Green:'#10b981', White:'#e2e8f0', Yellow:'#f59e0b', Brown:'#92400e', Grey:'#6b7280', Pink:'#ec4899', Orange:'#f97316', Purple:'#8b5cf6', Multicolor:'#a855f7' };
  return map[color] || '#94a3b8';
}

// ===== VIEW ITEM DETAILS MODAL =====
function viewItemDetails(id, type) {
  const item = type === 'lost' ? lostItems.find(i => i.id === id) : foundItems.find(i => i.id === id);
  if (!item) return;
  const isLost = type === 'lost';
  const date   = formatDate(isLost ? item.dateLost : item.dateFound);

  let modalHtml = `
  <div class="modal-overlay active" id="itemDetailModal">
    <div class="modal">
      <div class="modal-header">
        <h3><i class="fas ${getItemIcon(item.category)}"></i> ${item.name}</h3>
        <button class="modal-close" onclick="document.getElementById('itemDetailModal').remove(); document.body.style.overflow=''">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
          <div><strong>Category:</strong> ${item.category}</div>
          <div><strong>Colour:</strong> ${item.color}</div>
          <div><strong>Brand:</strong> ${item.brand || 'Unknown'}</div>
          <div><strong>Location:</strong> ${item.location}</div>
          <div><strong>${isLost ? 'Date Lost' : 'Date Found'}:</strong> ${date}</div>
          <div><strong>Status:</strong> ${getStatusBadge(item.status)}</div>
        </div>
        <div style="margin-bottom:16px">
          <strong>Description:</strong>
          <p style="margin-top:6px;color:var(--gray-600);line-height:1.6">${item.publicDescription || item.description}</p>
        </div>
        <div style="background:var(--warning-light);border-radius:var(--radius);padding:14px;margin-bottom:16px;font-size:0.88rem;color:var(--gray-700)">
          <i class="fas fa-eye-slash" style="color:var(--warning);margin-right:8px"></i>
          <strong>Some identifying details are hidden</strong> to prevent false claims. Only the real owner will know these details during verification.
        </div>
        <div style="display:flex;align-items:center;gap:8px;padding:12px;background:var(--sky);border-radius:var(--radius);font-size:0.85rem;color:var(--gray-600)">
          <i class="fas fa-qrcode" style="color:var(--blue);font-size:1.2rem"></i>
          <div><strong>Tracking ID:</strong> ${item.trackingId}</div>
        </div>
        ${!isLost && item.status !== 'returned' && item.status !== 'approved' ? `
        <div style="margin-top:20px;text-align:center">
          <a href="claim-item.html?id=${item.id}&type=found" class="btn btn-primary" onclick="document.getElementById('itemDetailModal').remove(); document.body.style.overflow=''">
            <i class="fas fa-hand-holding-heart"></i> Claim This Item
          </a>
        </div>` : ''}
        ${isLost && item.status === 'active' ? `
        <div style="margin-top:20px;text-align:center">
          <a href="claim-item.html?id=${item.id}&type=lost" class="btn btn-primary" onclick="document.getElementById('itemDetailModal').remove(); document.body.style.overflow=''">
            <i class="fas fa-hand-holding-heart"></i> This Is Mine – Claim It
          </a>
        </div>` : ''}
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', modalHtml);
  document.body.style.overflow = 'hidden';
}

// ===== CLAIM MODAL =====
function openClaimModal(itemId) {
  const item = foundItems.find(i => i.id === itemId);
  if (!item) return;

  const existing = document.getElementById('claimModal');
  if (existing) existing.remove();

  const html = `
  <div class="modal-overlay active" id="claimModal">
    <div class="modal" style="max-width:640px">
      <div class="modal-header">
        <div>
          <h3><i class="fas fa-shield-alt" style="color:var(--blue)"></i> Claim Verification</h3>
          <p style="font-size:0.85rem;color:var(--gray-500);margin-top:4px">Prove ownership to claim: <strong>${item.name}</strong></p>
        </div>
        <button class="modal-close" onclick="document.getElementById('claimModal').remove(); document.body.style.overflow=''">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <div style="background:var(--info-light);border-radius:var(--radius);padding:14px;margin-bottom:20px;font-size:0.88rem">
          <i class="fas fa-info-circle" style="color:var(--info);margin-right:8px"></i>
          <strong>Verification required.</strong> Answer all questions accurately. A teacher will review your claim. Do <strong>not</strong> guess — only the real owner knows the hidden details.
        </div>
        <form id="claimForm" onsubmit="submitClaim(event,'${itemId}')">
          <div class="form-group">
            <label class="form-label">Describe the item in detail <span class="required">*</span></label>
            <textarea class="form-control" id="claimDesc" rows="3" placeholder="Describe size, design, contents, any markings..." required></textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Exact colour <span class="required">*</span></label>
              <input type="text" class="form-control" id="claimColor" placeholder="e.g. Navy blue with red stripe" required />
            </div>
            <div class="form-group">
              <label class="form-label">Brand or model <span class="required">*</span></label>
              <input type="text" class="form-control" id="claimBrand" placeholder="e.g. Milton, Samsung..." required />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Unique features (scratches, stickers, writing, marks) <span class="required">*</span></label>
            <textarea class="form-control" id="claimUnique" rows="2" placeholder="Describe ANY unique marks, stickers, writing, damage, etc." required></textarea>
            <div class="form-hint" style="color:var(--warning);font-weight:500"><i class="fas fa-eye-slash"></i> This is the most important field. Describe details only YOU would know.</div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Where did you lose it? <span class="required">*</span></label>
              <input type="text" class="form-control" id="claimLocation" required placeholder="e.g. Near canteen entrance" />
            </div>
            <div class="form-group">
              <label class="form-label">Approximate date lost <span class="required">*</span></label>
              <input type="date" class="form-control" id="claimDate" required />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Your photo of the item (if available)</label>
            <div class="file-upload" id="claimFileUpload" onclick="document.getElementById('claimPhoto').click()">
              <input type="file" id="claimPhoto" accept="image/*" onchange="previewClaimPhoto(this)" />
              <div class="file-upload-icon"><i class="fas fa-camera"></i></div>
              <div class="file-upload-text">Click to upload a photo you have of the item <br/><small>Helps strengthen your claim</small></div>
              <div class="file-preview" id="claimPhotoPreview"></div>
            </div>
          </div>
          <hr style="border:none;border-top:1px solid var(--gray-200);margin:20px 0" />
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Your Name <span class="required">*</span></label>
              <input type="text" class="form-control" id="claimName" value="${currentUser.name}" required />
            </div>
            <div class="form-group">
              <label class="form-label">Class & Section <span class="required">*</span></label>
              <input type="text" class="form-control" id="claimClass" value="${currentUser.class}" required placeholder="e.g. 10A" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">School Email <span class="required">*</span></label>
            <input type="email" class="form-control" id="claimEmail" value="${currentUser.email}" required placeholder="yourname@gmail.com" />
            <div class="form-hint">Enter any valid email address</div>
          </div>
          <div style="display:flex;gap:12px;margin-top:8px">
            <button type="submit" class="btn btn-primary" style="flex:1">
              <i class="fas fa-paper-plane"></i> Submit Claim Request
            </button>
            <button type="button" class="btn btn-outline" onclick="document.getElementById('claimModal').remove(); document.body.style.overflow=''">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('beforeend', html);
  document.body.style.overflow = 'hidden';
}

function previewClaimPhoto(input) {
  const preview = document.getElementById('claimPhotoPreview');
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = e => {
      preview.style.display = 'block';
      preview.innerHTML = `<img src="${e.target.result}" alt="Preview" style="max-height:120px;border-radius:8px" />`;
    };
    reader.readAsDataURL(input.files[0]);
  }
}

function submitClaim(e, itemId) {
  e.preventDefault();
  const email = document.getElementById('claimEmail').value;
  if (!isValidEmail(email)) {
    showToast('Invalid Email', 'Please enter a valid email address.', 'error');
    return;
  }
  const claim = {
    id: 'CR' + Date.now(),
    itemId,
    itemType: 'found',
    trackingId: generateTrackingId('CR'),
    claimantName: document.getElementById('claimName').value,
    class: document.getElementById('claimClass').value,
    email,
    description: document.getElementById('claimDesc').value,
    color: document.getElementById('claimColor').value,
    brand: document.getElementById('claimBrand').value,
    uniqueFeatures: document.getElementById('claimUnique').value,
    locationLost: document.getElementById('claimLocation').value,
    dateLost: document.getElementById('claimDate').value,
    photo: null,
    status: 'pending',
    submittedOn: new Date().toISOString().split('T')[0],
    reviewedOn: null,
    adminNotes: '',
    matchScore: calculateMatchScore(itemId, document.getElementById('claimUnique').value)
  };

  claimRequests.push(claim);

  // Add notification
  notifications.unshift({
    id: 'N' + Date.now(),
    type: 'claim',
    title: 'Claim Submitted!',
    message: `Your claim for item has been submitted. Tracking ID: ${claim.trackingId}`,
    read: false,
    date: claim.submittedOn,
    link: 'dashboard.html'
  });

  saveData();
  document.getElementById('claimModal').remove();
  document.body.style.overflow = '';
  showToast('Claim Submitted!', `Your claim request (${claim.trackingId}) is pending teacher review.`, 'success', 6000);
}

function calculateMatchScore(itemId, uniqueFeatures) {
  const item = foundItems.find(i => i.id === itemId);
  if (!item) return 0;
  const hidden = (item.hiddenDetails || '').toLowerCase();
  const features = uniqueFeatures.toLowerCase();
  const hiddenWords = hidden.split(/\s+/).filter(w => w.length > 4);
  const matchCount = hiddenWords.filter(w => features.includes(w)).length;
  const score = Math.min(100, Math.round((matchCount / Math.max(hiddenWords.length, 1)) * 100));
  return score;
}

// ===== FILTER & SEARCH =====
function filterItems(items, filters) {
  return items.filter(item => {
    const q = (filters.query || '').toLowerCase();
    if (q && !item.name.toLowerCase().includes(q) && !item.description.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) return false;
    if (filters.category && item.category !== filters.category) return false;
    if (filters.color && item.color !== filters.color) return false;
    if (filters.location && item.location !== filters.location) return false;
    if (filters.dateFrom && (isLost ? item.dateLost : item.dateFound) < filters.dateFrom) return false;
    if (filters.dateTo   && (isLost ? item.dateLost : item.dateFound) > filters.dateTo) return false;
    return true;
  });
}

// ===== NOTIFICATION BADGE =====
function updateNotifBadge() {
  const unread = notifications.filter(n => !n.read).length;
  const badge = document.getElementById('notifBadge');
  if (badge) badge.textContent = unread > 0 ? unread : '';
}

// ===== POPULATE SELECT HELPERS =====
function populateSelect(id, options, placeholder = 'All') {
  const sel = document.getElementById(id);
  if (!sel) return;
  sel.innerHTML = `<option value="">${placeholder}</option>` + options.map(o => `<option value="${o}">${o}</option>`).join('');
}

// ===== FORM VALIDATION =====
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return true;
  let valid = true;
  form.querySelectorAll('[required]').forEach(input => {
    const err = input.nextElementSibling;
    if (!input.value.trim()) {
      input.classList.add('error');
      if (err && err.classList.contains('form-error')) { err.textContent = 'This field is required.'; err.classList.add('show'); }
      valid = false;
    } else {
      input.classList.remove('error');
      if (err && err.classList.contains('form-error')) err.classList.remove('show');
    }
  });
  return valid;
}

// ===== ANIMATE COUNTER ===== (for stats)
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.round(start);
    if (start >= target) clearInterval(timer);
  }, 16);
}

// Intersection observer for stat counters
function initCounters() {
  const statEls = document.querySelectorAll('.stat-number');
  if (!statEls.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.closest('[data-count]')?.dataset.count || el.textContent || 0);
        animateCounter(el, target);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  statEls.forEach(el => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', initCounters);
