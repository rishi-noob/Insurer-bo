(function () {
  var IFP = window.IFP;
  IFP.initAppShell('document-verification', 'Document Verification');

  var activeCase = null;

  var table = new IFP.DataTable({
    tableId: 'doc-table',
    data: IFP.getDocumentCasesForRole(),
    dataKind: 'document',
    columns: [
      { key: 'id', label: 'Case ID' },
      { key: 'caseType', label: 'Case Type' },
      { key: 'customerName', label: 'Customer' },
      { key: 'documentTypes', label: 'Documents Pending', render: function (row) { return row.documentTypes.join(', '); }},
      { key: 'submittedAt', label: 'Submitted', render: function (row) { return IFP.formatDateTime(row.submittedAt); }},
      { key: 'slaDeadline', label: 'SLA Deadline', render: function (row) {
        var sla = IFP.formatSlaRemaining(row.slaDeadline);
        return '<span class="sla-' + sla.class + '">' + IFP.formatDateTime(row.slaDeadline) + '</span>';
      }},
      { key: 'status', label: 'Status', render: function (row) {
        return '<span class="badge ' + IFP.getStatusBadgeClass(row.status) + '">' + row.status + '</span>';
      }},
      { key: 'id', label: 'Action', render: function (row) {
        return row.status !== 'Verified'
          ? '<button class="btn btn--accent btn--sm review-btn" data-id="' + row.id + '">Review</button>'
          : '<span class="text-muted text-sm">Completed</span>';
      }}
    ]
  });

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.review-btn');
    if (btn) {
      activeCase = table.data.find(function (c) { return c.id === btn.dataset.id; });
      if (activeCase) openReviewPanel(activeCase);
    }
  });

  function openReviewPanel(c) {
    document.getElementById('review-panel').style.display = 'block';
    document.getElementById('review-title').textContent = 'Review — ' + c.id;
    document.getElementById('review-doc-name').textContent = (c.documents[0] && c.documents[0].type) + ' — ' + ((c.documents[0] && c.documents[0].name) || '');
    document.getElementById('review-customer-info').textContent =
      c.customerDetails.name + ' · DOB: ' + c.customerDetails.dob + ' · QID: ' + c.customerDetails.qatarId;
    document.getElementById('review-panel').scrollIntoView({ behavior: 'smooth' });
  }

  document.getElementById('close-review').addEventListener('click', function () {
    document.getElementById('review-panel').style.display = 'none';
    activeCase = null;
  });

  document.getElementById('verify-doc').addEventListener('click', function () {
    var checks = document.querySelectorAll('#checklist input[type="checkbox"]');
    var allChecked = Array.prototype.every.call(checks, function (c) { return c.checked; });
    if (!allChecked) {
      IFP.showToast('Please complete all checklist items before verifying.', 'error');
      return;
    }
    IFP.showToast('Documents verified for ' + (activeCase && activeCase.id) + ' — case updated.', 'success');
    document.getElementById('review-panel').style.display = 'none';
  });

  document.getElementById('reject-doc').addEventListener('click', function () {
    if (!document.getElementById('doc-reject-reason').value) {
      IFP.showToast('Please select a rejection reason.', 'error');
      return;
    }
    IFP.showToast('Document rejected for ' + (activeCase && activeCase.id) + ' — customer notified.', 'success');
    document.getElementById('review-panel').style.display = 'none';
  });

  document.getElementById('request-replacement').addEventListener('click', function () {
    IFP.showToast('Replacement document requested for ' + (activeCase && activeCase.id) + '.', 'info');
  });

  var filterBar = document.querySelector('.filters-bar');
  if (filterBar) {
    ['caseType', 'status', 'assignedToMe'].forEach(function (name) {
      var el = filterBar.querySelector('[data-filter="' + name + '"]');
      if (el) el.addEventListener('change', applyCustomFilters);
    });
  }

  function applyCustomFilters() {
    var caseType = (filterBar.querySelector('[data-filter="caseType"]') || {}).value || '';
    var status = (filterBar.querySelector('[data-filter="status"]') || {}).value || '';
    var assignedToMe = (filterBar.querySelector('[data-filter="assignedToMe"]') || {}).checked || false;
    table.filteredData = table.data.filter(function (row) {
      if (caseType && row.caseType !== caseType) return false;
      if (status && row.status !== status) return false;
      if (assignedToMe && !IFP.isAssignedToMe(row, 'document')) return false;
      return true;
    });
    table.render();
    table.updateCount();
  }

  IFP.registerPageRefresh(function () {
    table.data = IFP.getDocumentCasesForRole();
    document.getElementById('review-panel').style.display = 'none';
    activeCase = null;
    applyCustomFilters();
    if (window.lucide) lucide.createIcons();
  });

  if (window.lucide) lucide.createIcons();
})();
