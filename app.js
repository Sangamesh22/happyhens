// ============================================================
// HAPPYHENS FARM - QR LANDING PAGE APPLICATION
// Renders dynamic data and handles interactivity
// ============================================================

// ========== ICON MAPPINGS ==========
const ICONS = {
  // Timeline stage icons (Lucide icon names)
  'Farm & Laying': 'egg',
  'Collection & Sorting': 'package-check',
  'Batch Creation': 'boxes',
  'Processing & Grading': 'settings',
  'Packaging & Labeling': 'tag',
  'Cold Storage': 'thermometer-snowflake',
  'Logistics & Transport': 'truck',
  'Retail Receipt': 'store',

  // Certification icons
  'Free-Range Certified': 'leaf',
  'Antibiotic-Free': 'pill-off',
  'FSSAI Approved': 'badge-check',
  'Animal Welfare Certified': 'heart',

  // Sustainability icons
  'freeRange': 'trees',
  'outdoor': 'sun',
  'stocking': 'home',
  'antibiotic': 'pill-off',
  'vegetarian': 'wheat',
  'recyclable': 'recycle'
};

// ========== UTILITY FUNCTIONS ==========

/**
 * Create Lucide icon HTML
 */
function icon(name, className = 'icon-sm') {
  return `<i data-lucide="${name}" class="${className}"></i>`;
}

/**
 * Format date string to readable format
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { month: 'short', day: '2-digit', year: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Format timestamp to readable format
 */
function formatTimestamp(isoString) {
  const date = new Date(isoString);
  const dateOptions = { month: 'short', day: '2-digit', year: 'numeric' };
  const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
  return `${date.toLocaleDateString('en-US', dateOptions)} at ${date.toLocaleTimeString('en-US', timeOptions)}`;
}

/**
 * Calculate days since a given date
 */
function daysSince(dateString) {
  const date = new Date(dateString);
  const today = new Date();
  const diffTime = Math.abs(today - date);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

/**
 * Calculate freshness percentage (25 days = typical egg shelf life)
 */
function calculateFreshness(packingDate) {
  const days = daysSince(packingDate);
  const maxDays = 25;
  const freshness = Math.max(0, Math.min(100, ((maxDays - days) / maxDays) * 100));
  return { days, freshness };
}

/**
 * Get freshness badge text based on days
 */
function getFreshnessBadge(days) {
  if (days <= 3) return { icon: 'sparkles', text: 'Farm Fresh' };
  if (days <= 7) return { icon: 'leaf', text: 'Very Fresh' };
  if (days <= 14) return { icon: 'check', text: 'Fresh' };
  return { icon: 'clock', text: 'Use Soon' };
}

/**
 * Truncate hash for display
 */
function truncateHash(hash, startChars = 10, endChars = 4) {
  if (!hash || hash.length <= startChars + endChars) return hash;
  return `${hash.slice(0, startChars)}...${hash.slice(-endChars)}`;
}

// ========== RENDER FUNCTIONS ==========

/**
 * Render product information
 */
function renderProduct(data) {
  document.getElementById('product-name').textContent = data.product.name;
  document.getElementById('product-type').textContent =
    `${data.product.type} • ${data.product.weight} • ${data.product.packSize} Pack`;
  document.getElementById('batch-id').textContent = data.batchId;
  document.getElementById('packing-date').textContent = formatDate(data.product.packingDate);
  document.getElementById('best-before').textContent = formatDate(data.product.bestBefore);
}

/**
 * Render freshness indicator
 * STATIC VERSION - Always shows 2 days for client demo
 */
function renderFreshness(data) {
  // Static values for demo - always shows 2 days
  const days = 2;
  const freshness = 92; // High freshness percentage for 2 days
  const badge = { icon: 'sparkles', text: 'Farm Fresh' }; // Always "Farm Fresh" for 2 days

  // Update freshness bar with animation
  setTimeout(() => {
    document.getElementById('freshness-bar').style.width = `${freshness}%`;
  }, 500);

  // Update days display - always shows "2 days"
  document.getElementById('freshness-days').textContent = `${days} days`;

  // Update badge
  const badgeEl = document.getElementById('freshness-badge');
  badgeEl.innerHTML = `${icon(badge.icon, 'icon-sm')} <span class="badge-text">${badge.text}</span>`;

  // Re-render icons
  if (window.lucide) lucide.createIcons();
}

/**
 * Render verification badge
 */
function renderVerification(data) {
  const card = document.getElementById('verification-card');
  const titleEl = document.getElementById('verification-title');
  const hashDisplay = document.getElementById('hash-display');
  const txHashEl = document.getElementById('tx-hash');

  if (data.verification.type === 'blockchain') {
    card.classList.add('blockchain');
    card.classList.remove('database');
    titleEl.textContent = 'Blockchain Verified';
    hashDisplay.style.display = 'flex';
    txHashEl.textContent = truncateHash(data.verification.txHash);
  } else {
    card.classList.add('database');
    card.classList.remove('blockchain');
    titleEl.textContent = 'System Verified';
    hashDisplay.style.display = 'none';
  }
}

/**
 * Render farm information
 */
function renderFarm(data) {
  document.getElementById('farm-name').textContent = data.farm.name;
  document.getElementById('farm-location').innerHTML = `${icon('map-pin', 'icon-xs')} ${data.farm.location}`;
  document.getElementById('breed').textContent = data.farm.breed;
  document.getElementById('feed-type').textContent = data.farm.feedType;
  document.getElementById('flock-id').textContent = `${data.farm.shedId} / ${data.farm.flockId}`;

  // Render certifications with icons
  const certsContainer = document.getElementById('certifications');
  certsContainer.innerHTML = data.farm.certifications.map(cert => {
    const iconName = ICONS[cert.name] || 'check-circle';
    return `
      <span class="cert-badge">
        ${icon(iconName, 'icon-cert')}
        <span>${cert.name}</span>
      </span>
    `;
  }).join('');

  // Re-render icons
  if (window.lucide) lucide.createIcons();
}

/**
 * Render nutrition facts
 */
function renderNutrition(data) {
  const nutrition = data.nutrition;

  document.getElementById('serving-size').textContent = `Serving Size: ${nutrition.servingSize}`;
  document.getElementById('calories').textContent = nutrition.calories;

  // Render main nutrients
  const tableEl = document.getElementById('nutrition-table');
  let tableHTML = '';

  nutrition.nutrients.forEach(nutrient => {
    tableHTML += `
      <div class="nutrition-row">
        <span class="name"><strong>${nutrient.name}</strong></span>
        <span class="values">
          <span class="amount">${nutrient.amount}</span>
          <span class="dv">${nutrient.dv}</span>
        </span>
      </div>
    `;

    if (nutrient.sub) {
      nutrient.sub.forEach(sub => {
        tableHTML += `
          <div class="nutrition-row sub">
            <span class="name">${sub.name}</span>
            <span class="values">
              <span class="amount">${sub.amount}</span>
              <span class="dv">${sub.dv}</span>
            </span>
          </div>
        `;
      });
    }
  });

  tableEl.innerHTML = tableHTML;

  // Render vitamins & minerals
  const vitaminsEl = document.getElementById('vitamins-minerals');
  vitaminsEl.innerHTML = nutrition.vitaminsAndMinerals.map(vm => `
    <div class="vitamin-row">
      <span class="name">${vm.name}</span>
      <span class="dv">${vm.dv}</span>
    </div>
  `).join('');
}

/**
 * Render traceability timeline
 */
function renderTimeline(data) {
  const timelineEl = document.getElementById('traceability-timeline');

  timelineEl.innerHTML = data.traceability.map((item, index) => {
    const iconName = ICONS[item.stage] || 'circle';
    return `
      <div class="timeline-item completed" data-index="${index}">
        <div class="timeline-dot">${icon('check', 'icon-dot')}</div>
        <div class="timeline-content" onclick="toggleTimelineDetails(${index})">
          <div class="timeline-header">
            <span class="timeline-icon-wrap">${icon(iconName, 'icon-timeline')}</span>
            <span class="timeline-stage">${item.stage}</span>
            <span class="timeline-status">${icon('check-circle', 'icon-xs')} Done</span>
          </div>
          <div class="timeline-location">${item.location}</div>
          <div class="timeline-time">${formatTimestamp(item.timestamp)}</div>
          <div class="timeline-details" id="timeline-details-${index}">
            <div class="detail-grid">
              ${Object.entries(item.details).map(([key, value]) => `
                <div class="detail-grid-item">
                  <div class="label">${formatDetailKey(key)}</div>
                  <div class="value">${value}</div>
                </div>
              `).join('')}
            </div>
            <div class="detail-grid-item" style="grid-column: span 2; margin-top: 8px;">
              <div class="label">Operator</div>
              <div class="value">${item.operator}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Re-render icons
  if (window.lucide) lucide.createIcons();
}

/**
 * Format detail key for display
 */
function formatDetailKey(key) {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
}

/**
 * Render quality checks
 */
function renderQuality(data) {
  const gridEl = document.getElementById('quality-grid');

  gridEl.innerHTML = data.qualityChecks.map(check => `
    <div class="quality-item">
      <div class="quality-check">${icon('check', 'icon-check')}</div>
      <div class="quality-info">
        <div class="quality-name">${check.name}</div>
        <div class="quality-date">${formatDate(check.date)}</div>
      </div>
    </div>
  `).join('');

  // Re-render icons
  if (window.lucide) lucide.createIcons();
}

/**
 * Render sustainability information
 */
function renderSustainability(data) {
  const sus = data.sustainability;
  const gridEl = document.getElementById('sustainability-grid');

  const items = [
    { icon: 'trees', label: 'Free Range', value: sus.freeRangeAccess ? 'Yes' : 'No' },
    { icon: 'sun', label: 'Outdoor Access', value: sus.outdoorAccessHours },
    { icon: 'home', label: 'Stocking Density', value: sus.stockingDensity },
    { icon: 'pill-off', label: 'Antibiotic Free', value: sus.antibioticFree ? 'Yes' : 'No' },
    { icon: 'wheat', label: 'Vegetarian Fed', value: sus.vegetarianFed ? 'Yes' : 'No' },
    { icon: 'recycle', label: 'Recyclable Pack', value: sus.packagingRecyclable ? 'Yes' : 'No' },
  ];

  gridEl.innerHTML = items.map(item => `
    <div class="sustainability-item">
      <span class="sustainability-icon-wrap">${icon(item.icon, 'icon-detail')}</span>
      <div class="sustainability-text">
        <div class="sustainability-label">${item.label}</div>
        <div class="sustainability-value">${item.value}</div>
      </div>
    </div>
  `).join('');

  // Re-render icons
  if (window.lucide) lucide.createIcons();
}

// ========== INTERACTION HANDLERS ==========

/**
 * Toggle collapsible section
 */
function toggleSection(sectionId) {
  const section = document.getElementById(sectionId);
  const toggleIcon = document.getElementById(sectionId.replace('-content', '-toggle'));

  if (section.classList.contains('collapsed')) {
    section.classList.remove('collapsed');
    section.style.maxHeight = section.scrollHeight + 'px';
    if (toggleIcon) toggleIcon.classList.remove('collapsed');
  } else {
    section.classList.add('collapsed');
    section.style.maxHeight = '0';
    if (toggleIcon) toggleIcon.classList.add('collapsed');
  }
}

/**
 * Toggle timeline details
 */
function toggleTimelineDetails(index) {
  const details = document.getElementById(`timeline-details-${index}`);

  // Close all other open details
  document.querySelectorAll('.timeline-details.expanded').forEach(el => {
    if (el.id !== `timeline-details-${index}`) {
      el.classList.remove('expanded');
    }
  });

  // Toggle current details
  details.classList.toggle('expanded');
}

/**
 * Certificate data mapping
 */
const CERTIFICATES = {
  fssai: {
    title: 'FSSAI Food Safety Certification',
    image: 'certificates/fssai-certificate.jpg'
  },
  freerange: {
    title: 'Free-Range Certification',
    image: 'certificates/freerange-certificate.jpg'
  },
  organic: {
    title: 'Organic Feed Certification',
    image: 'certificates/organic-certificate.jpg'
  },
  iso: {
    title: 'ISO 22000 Food Safety Management',
    image: 'certificates/iso-certificate.jpg'
  }
};

/**
 * Open certificate modal
 */
function openCertificateModal(certificateType) {
  const modal = document.getElementById('certificateModal');
  const modalTitle = document.getElementById('modalTitle');
  const certificateImage = document.getElementById('certificateImage');
  const certificatePlaceholder = document.getElementById('certificatePlaceholder');

  const cert = CERTIFICATES[certificateType];
  if (!cert) return;

  // Set modal title
  modalTitle.textContent = cert.title;

  // Try to load the certificate image
  certificateImage.src = cert.image;
  certificateImage.style.display = 'none';
  certificatePlaceholder.style.display = 'flex';

  // Show image if it loads successfully
  certificateImage.onload = function () {
    certificateImage.style.display = 'block';
    certificatePlaceholder.style.display = 'none';
  };

  certificateImage.onerror = function () {
    certificateImage.style.display = 'none';
    certificatePlaceholder.style.display = 'flex';
  };

  // Show modal
  modal.classList.add('active');
  document.body.classList.add('modal-open');

  // Re-render icons
  if (window.lucide) lucide.createIcons();
}

/**
 * Close certificate modal
 */
function closeCertificateModal() {
  const modal = document.getElementById('certificateModal');
  modal.classList.remove('active');
  document.body.classList.remove('modal-open');
}

// Close modal on ESC key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeCertificateModal();
  }
});

// ========== INITIALIZATION ==========

/**
 * Initialize the application
 */
function init() {
  // Check if data is available
  if (typeof BATCH_DATA === 'undefined') {
    console.error('BATCH_DATA not found. Please include data.js before app.js');
    return;
  }

  // Render all sections
  renderProduct(BATCH_DATA);
  renderFreshness(BATCH_DATA);
  renderVerification(BATCH_DATA);
  renderFarm(BATCH_DATA);
  renderNutrition(BATCH_DATA);
  renderTimeline(BATCH_DATA);
  renderQuality(BATCH_DATA);
  renderSustainability(BATCH_DATA);

  // Initialize Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  console.log('HappyHens Farm QR Page initialized successfully');
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
