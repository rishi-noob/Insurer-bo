(function () {
  var IFP = window.IFP;

  IFP.initAppShell('claims-queue', 'Claims Case Detail');

  var caseId = IFP.getQueryParam('id');
  var caseData = IFP.getClaimCase(caseId);

if (!caseData) {
  document.querySelector('.main-content').innerHTML = `
    <div class="empty-state">
      <p>Claim not found.</p>
      <a href="claims-queue.html">Return to queue</a>
    </div>
  `;
} else {
  renderCase(caseData);
}

function renderCase(c) {
  document.title = `${c.id} — Claims Case Detail`;
  document.getElementById('case-title').textContent = c.id;
  document.getElementById('case-subtitle').textContent = `${c.customerName} · ${c.claimType}`;
  const badge = document.getElementById('case-status-badge');
  badge.textContent = c.status;
  badge.className = 'badge ' + IFP.getStatusBadgeClass(c.status);

  document.getElementById('claim-summary').innerHTML = detailItems([
    ['Claim ID', c.id],
    ['Policy ID', c.policyId],
    ['Customer', c.customerName],
    ['Product Type', c.productType],
    ['Claim Type', c.claimType],
    ['Incident Date', IFP.formatDate(c.incidentDate)],
    ['Incident Location', c.incidentLocation],
    ['Claim Amount', IFP.formatCurrency(c.claimAmount)],
    ['Garage / Provider', c.garage || 'N/A']
  ]);

  document.getElementById('incident-description').textContent = c.incidentDescription;

  const pv = c.policyVerification;
  document.getElementById('policy-verification').innerHTML = detailItems([
    ['Policy Status at Incident', pv.statusAtIncident],
    ['Cover Type', pv.coverType],
    ['Cover Limit', IFP.formatCurrency(pv.limit)],
    ['Exclusions', pv.exclusions.join(', ')],
    ['Previous Claims on Policy', pv.previousClaims]
  ]);

  renderEvidence(c.evidence);
  renderFraud(c);
  renderHistory(c.history);

  document.getElementById('adjuster-notes').value = c.adjusterNotes || '';
  document.getElementById('approved-amount').value = c.claimAmount;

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

function renderEvidence(evidence) {
  const list = document.getElementById('evidence-list');
  list.innerHTML = evidence
    .map(
      (e, i) => `
    <div class="doc-item ${i === 0 ? 'active' : ''}" data-evidence-id="${e.id}">
      <div class="doc-item__info">
        <div class="doc-item__icon"><i data-lucide="file"></i></div>
        <div>
          <div class="doc-item__name">${e.name}</div>
          <div class="doc-item__type">${e.type}</div>
        </div>
      </div>
      <span class="badge badge--success">${e.status}</span>
    </div>
  `
    )
    .join('');

  if (evidence.length > 0) {
    document.getElementById('evidence-preview-title').textContent = `${evidence[0].type} — ${evidence[0].name}`;
  }

  list.querySelectorAll('.doc-item').forEach((item) => {
    item.addEventListener('click', () => {
      list.querySelectorAll('.doc-item').forEach((el) => el.classList.remove('active'));
      item.classList.add('active');
      const ev = evidence.find((e) => e.id === item.dataset.evidenceId);
      document.getElementById('evidence-preview-title').textContent = `${ev.type} — ${ev.name}`;
    });
  });
}

function renderFraud(c) {
  document.getElementById('risk-score-display').innerHTML = detailItems([
    [
      'Risk Score',
      `<span class="risk-indicator"><span class="risk-dot risk-dot--${c.riskLevel}"></span> ${c.riskScore}/100 (${c.riskLevel})</span>`
    ]
  ]);

  const section = document.getElementById('fraud-section');
  if (!c.fraudSignals.length) {
    document.getElementById('fraud-flags').innerHTML =
      '<p class="text-sm text-muted">No fraud signals detected.</p>';
    return;
  }

  document.getElementById('fraud-flags').innerHTML = c.fraudSignals
    .map(
      (f) => `
    <div class="flag-item flag-item--${f.status === 'Flagged' ? 'warning' : 'info'}">
      <i data-lucide="${f.status === 'Flagged' ? 'alert-triangle' : 'check-circle'}"></i>
      <div>
        <strong>${f.flag}</strong> — ${f.status}<br>
        <span class="text-sm">${f.detail}</span>
      </div>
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
    refer: document.getElementById('fields-refer'),
    reject: document.getElementById('fields-reject'),
    info: document.getElementById('fields-info')
  };
  const confirmBox = document.getElementById('decision-confirm');
  const submitBtn = document.getElementById('submit-decision');
  const confirmBtn = document.getElementById('confirm-submit');
  let selectedDecision = null;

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

    if (selectedDecision === 'reject' && (!document.getElementById('reject-reason').value || !document.getElementById('reject-note').value.trim())) {
      IFP.showToast('Rejection reason and note are required.', 'error');
      return;
    }

    if (selectedDecision === 'refer' && !document.getElementById('senior-reviewer').value) {
      IFP.showToast('Please select a senior reviewer.', 'error');
      return;
    }

    const messages = {
      approve: 'Approve claim for ' + IFP.formatCurrency(document.getElementById('approved-amount').value) + '?',
      refer: `Refer claim to senior reviewer?`,
      reject: `Reject claim for ${c.customerName}?`,
      info: `Request additional information from customer?`
    };

    document.getElementById('confirm-message').textContent = messages[selectedDecision];
    confirmBox.style.display = 'block';
    submitBtn.style.display = 'none';
  });

  confirmBtn.addEventListener('click', () => {
    if (!IFP.confirmAction('Are you sure you want to submit this decision? This action will be logged.')) return;

    const amount = document.getElementById('approved-amount').value;
    const messages = {
      approve: 'Claim approved for ' + IFP.formatCurrency(amount) + ' — customer notified.',
      refer: `Claim referred to senior reviewer — notification sent.`,
      reject: `Claim rejected — customer notified.`,
      info: `Additional information requested — customer notified.`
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
