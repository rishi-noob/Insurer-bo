(function () {
  var IFP = window.IFP;
  IFP.initAppShell('policy-queue', 'Policy Issuance Queue');

  var table = new IFP.DataTable({
    tableId: 'policy-table',
    data: IFP.getPolicyCasesForRole(),
    dataKind: 'policy',
    columns: [
      { key: 'id', type: 'checkbox' },
      { key: 'id', label: 'Reference ID', render: function (row) {
        return '<a href="policy-case-detail.html?id=' + row.id + '" class="cell-link">' + row.id + '</a>';
      }},
      { key: 'customerName', label: 'Customer' },
      { key: 'productType', label: 'Product' },
      { key: 'coverAmount', label: 'Cover / IDV', render: function (row) {
        return row.coverAmount ? IFP.formatCurrency(row.coverAmount) : '—';
      }},
      { key: 'premium', label: 'Premium', render: function (row) { return IFP.formatCurrency(row.premium); }},
      { key: 'submittedAt', label: 'Submitted', render: function (row) { return IFP.formatDateTime(row.submittedAt); }},
      { key: 'slaDeadline', label: 'SLA Deadline', render: function (row) {
        var sla = IFP.formatSlaRemaining(row.slaDeadline);
        return '<span class="sla-' + sla.class + '">' + IFP.formatDateTime(row.slaDeadline) + '</span>';
      }},
      { key: 'daysWaiting', label: 'Days Waiting' },
      { key: 'status', label: 'Status', render: function (row) {
        return '<span class="badge ' + IFP.getStatusBadgeClass(row.status) + '">' + row.status + '</span>';
      }},
      { key: 'priority', label: 'Priority', render: function (row) {
        return row.priority ? '<span class="priority-flag"><i data-lucide="alert-circle"></i> Urgent</span>' : '—';
      }}
    ]
  });

  IFP.registerPageRefresh(function () {
    table.data = IFP.getPolicyCasesForRole();
    table.selectedIds.clear();
    table.applyFilters();
    if (window.lucide) lucide.createIcons();
  });

  if (window.lucide) lucide.createIcons();
})();
