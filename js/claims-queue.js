(function () {
  var IFP = window.IFP;
  IFP.initAppShell('claims-queue', 'Claims Review Queue');

  var table = new IFP.DataTable({
    tableId: 'claims-table',
    data: IFP.getClaimsCasesForRole(),
    dataKind: 'claims',
    columns: [
      { key: 'id', type: 'checkbox' },
      { key: 'id', label: 'Claim ID', render: function (row) {
        return '<a href="claims-case-detail.html?id=' + row.id + '" class="cell-link">' + row.id + '</a>';
      }},
      { key: 'policyId', label: 'Policy ID' },
      { key: 'customerName', label: 'Customer' },
      { key: 'productType', label: 'Product' },
      { key: 'claimType', label: 'Claim Type' },
      { key: 'incidentDate', label: 'Incident Date', render: function (row) { return IFP.formatDate(row.incidentDate); }},
      { key: 'claimAmount', label: 'Claim Amount', render: function (row) { return IFP.formatCurrency(row.claimAmount); }},
      { key: 'submittedAt', label: 'Submitted', render: function (row) { return IFP.formatDateTime(row.submittedAt); }},
      { key: 'slaDeadline', label: 'SLA Deadline', render: function (row) {
        var sla = IFP.formatSlaRemaining(row.slaDeadline);
        return '<span class="sla-' + sla.class + '">' + IFP.formatDateTime(row.slaDeadline) + '</span>';
      }},
      { key: 'status', label: 'Status', render: function (row) {
        return '<span class="badge ' + IFP.getStatusBadgeClass(row.status) + '">' + row.status + '</span>';
      }},
      { key: 'riskScore', label: 'Risk Score', render: function (row) {
        return '<span class="risk-indicator"><span class="risk-dot risk-dot--' + row.riskLevel + '"></span>' + row.riskScore + '</span>';
      }}
    ]
  });

  IFP.registerPageRefresh(function () {
    table.data = IFP.getClaimsCasesForRole();
    table.selectedIds.clear();
    table.applyFilters();
    if (window.lucide) lucide.createIcons();
  });

  if (window.lucide) lucide.createIcons();
})();
