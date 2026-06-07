(function () {
  var IFP = window.IFP;

  IFP.initAppShell('policy-queue', 'Policy Case Detail');

  var caseId = IFP.getQueryParam('id');
  var caseData = IFP.getPolicyCase(caseId);

if (!caseData) {
  document.querySelector('.main-content').innerHTML = `
    <div class="empty-state">
      <p>Case not found.</p>
      <a href="policy-queue.html">Return to queue</a>
    </div>
  `;
} else {
  renderCase(caseData);
}

function renderCase(c) {
  document.title = `${c.id} — Policy Case Detail`;
  document.getElementById('case-title').textContent = c.id;
  document.getElementById('case-subtitle').textContent = `${c.customerName} · ${c.productType}`;
  const badge = document.getElementById('case-status-badge');
  badge.textContent = c.status;
  badge.className = 'badge ' + IFP.getStatusBadgeClass(c.status);

  document.getElementById('customer-details').innerHTML = detailItems([
    ['Full Name', c.customerName],
    ['Nationality', c.nationality],
    ['Qatar ID / Passport', c.qatarId],
    ['Date of Birth', c.dob],
    ['Contact Number', c.phone],
    ['Email', c.email],
    ['Address', c.address]
  ]);

  const vehicleSection = document.getElementById('vehicle-section');
  if (c.vehicle) {
    document.getElementById('vehicle-details').innerHTML = detailItems([
      ['Make / Model', `${c.vehicle.make} ${c.vehicle.model}`],
      ['Year', c.vehicle.year],
      ['Colour', c.vehicle.colour],
      ['Registration', c.vehicle.registration],
      ['Chassis Number', c.vehicle.chassis],
      ['Previous Insurer', c.vehicle.previousInsurer || 'None'],
      ['Previous Policy Expiry', c.vehicle.previousExpiry || 'N/A'],
      ['IDV Selected', IFP.formatCurrency(c.vehicle.idv)],
      ['Cover Type', c.vehicle.coverType]
    ]);
  } else {
    vehicleSection.querySelector('.case-section__title').textContent = 'Product Details';
    document.getElementById('vehicle-details').innerHTML = detailItems([
      ['Product Type', c.productType],
      ['Cover Amount', IFP.formatCurrency(c.coverAmount)]
    ]);
  }

  const addOnsText = c.quote.addOns.length
    ? c.quote.addOns.map(function (a) { return a.name + ': ' + IFP.formatCurrency(a.amount); }).join(', ')
    : 'None';

  document.getElementById('quote-details').innerHTML = detailItems([
    ['Base Premium', IFP.formatCurrency(c.quote.basePremium)],
    ['Add-ons', addOnsText],
    ['Total Premium', IFP.formatCurrency(c.quote.totalPremium)],
    ['Payment Status', c.quote.paymentStatus]
  ]);

  renderDocuments(c.documents);
  renderFlags(c.underwritingFlags);
  renderHistory(c.history);
  initDecisionPanel(c);
}

function detailItems(pairs) {
  return pairs
    .map(
      ([label, value]) => `
    <div class="detail-item">
      <label>${label}</label>
      <span>${value}</span>
    </div>
  `
    )
    .join('');
}

function renderDocuments(docs) {
  const list = document.getElementById('doc-list');
  list.innerHTML = docs
    .map(
      (d, i) => `
    <div class="doc-item ${i === 0 ? 'active' : ''}" data-doc-id="${d.id}">
      <div class="doc-item__info">
        <div class="doc-item__icon"><i data-lucide="file"></i></div>
        <div>
          <div class="doc-item__name">${d.name}</div>
          <div class="doc-item__type">${d.type}</div>
        </div>
      </div>
      <span class="badge ${getDocStatusClass(d.status)}">${d.status}</span>
    </div>
  `
    )
    .join('');

  if (docs.length > 0) showDocPreview(docs[0]);

  list.querySelectorAll('.doc-item').forEach((item) => {
    item.addEventListener('click', () => {
      list.querySelectorAll('.doc-item').forEach((el) => el.classList.remove('active'));
      item.classList.add('active');
      const doc = docs.find((d) => d.id === item.dataset.docId);
      showDocPreview(doc);
    });
  });

  document.querySelectorAll('[data-doc-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.docAction;
      IFP.showToast('Document ' + (action === 'accept' ? 'accepted' : action === 'reject' ? 'rejected' : 'replacement requested') + '.', 'success');
    });
  });
}

function getDocStatusClass(status) {
  const map = {
    Verified: 'badge--success',
    Unverified: 'badge--pending',
    Missing: 'badge--danger',
    Rejected: 'badge--danger'
  };
  return map[status] || 'badge--neutral';
}

function showDocPreview(doc) {
  document.getElementById('doc-preview-title').textContent = `${doc.type} — ${doc.name}`;
  document.getElementById('doc-preview-actions').style.display = 'flex';
}

function renderFlags(flags) {
  const section = document.getElementById('flags-section');
  if (!flags.length) {
    section.style.display = 'none';
    return;
  }
  document.getElementById('underwriting-flags').innerHTML = flags
    .map(
      (f) => `
    <div class="flag-item flag-item--${f.type}">
      <i data-lucide="${f.type === 'warning' ? 'alert-triangle' : 'info'}"></i>
      <span>${f.message}</span>
    </div>
  `
    )
    .join('');
}

function renderHistory(history) {
  document.getElementById('case-history').innerHTML = history
    .map(
      (h) => `
    <div class="timeline-item">
      <div class="timeline-item__action">${h.action}</div>
      <div class="timeline-item__meta">${h.user} · ${h.time}</div>
      ${h.note ? `<div class="timeline-item__note">${h.note}</div>` : ''}
    </div>
  `
    )
    .join('');
}

function initDecisionPanel(c) {
  const options = document.querySelectorAll('.decision-option');
  const fieldSets = {
    approve: document.getElementById('fields-approve'),
    reject: document.getElementById('fields-reject'),
    info: document.getElementById('fields-info')
  };
  const confirmBox = document.getElementById('decision-confirm');
  const submitBtn = document.getElementById('submit-decision');
  const confirmBtn = document.getElementById('confirm-submit');
  let selectedDecision = null;

  document.getElementById('effective-date').valueAsDate = new Date();
  document.getElementById('policy-number').value = `POL-QIC-2026-${Math.floor(9000 + Math.random() * 999)}`;

  options.forEach((opt) => {
    opt.addEventListener('click', () => {
      options.forEach((o) => o.classList.remove('selected'));
      opt.classList.add('selected');
      opt.querySelector('input').checked = true;
      selectedDecision = opt.dataset.decision;
      Object.values(fieldSets).forEach((fs) => fs.classList.remove('visible'));
      if (fieldSets[selectedDecision]) fieldSets[selectedDecision].classList.add('visible');
      confirmBox.style.display = 'none';
    });
  });

  submitBtn.addEventListener('click', () => {
    if (!selectedDecision) {
      IFP.showToast('Please select a decision.', 'error');
      return;
    }

    if (selectedDecision === 'reject') {
      if (!document.getElementById('reject-reason').value || !document.getElementById('reject-note').value.trim()) {
        IFP.showToast('Rejection reason and note are required.', 'error');
        return;
      }
    }

    const messages = {
      approve: `Approve policy issuance for ${c.customerName}? Policy number will be assigned.`,
      reject: `Reject policy application for ${c.customerName}? Customer will be notified.`,
      info: `Request additional information from ${c.customerName}?`
    };

    document.getElementById('confirm-message').textContent = messages[selectedDecision];
    confirmBox.style.display = 'block';
    submitBtn.style.display = 'none';
  });

  confirmBtn.addEventListener('click', () => {
    if (!IFP.confirmAction('Are you sure you want to submit this decision? This action will be logged.')) return;

    const messages = {
      approve: `Policy ${document.getElementById('policy-number').value} issued — customer notified.`,
      reject: `Policy application rejected — customer notified.`,
      info: `Information request sent — customer notified.`
    };

    IFP.showToast(messages[selectedDecision], 'success');
    confirmBox.style.display = 'none';
    submitBtn.style.display = 'block';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Decision Submitted';
  });
}

if (window.lucide) lucide.createIcons();
})();
