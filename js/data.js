(function (IFP) {
  const policyCases = IFP.policyCases || [];
  const claimsCases = IFP.claimsCases || [];
  const documentCases = IFP.documentCases || [];

  IFP.ROLE_NAV_PAGES = {
    issuance: ['dashboard', 'policy-queue', 'document-verification'],
    claim: ['dashboard', 'claims-queue', 'document-verification'],
    insurer: ['dashboard', 'policy-queue', 'claims-queue', 'document-verification', 'reports']
  };

  IFP.ROLE_NOTICES = {
    issuance: 'Motor underwriting rule update effective June 10 — inspection reports must use the new VFQ format.',
    claim: 'Claims surge alert — 3 motor theft claims pending review. Prioritise cases with SLA under 24 hours.',
    insurer: 'New underwriting rule effective June 10 — Motor policies require updated inspection report format.'
  };

  IFP.isCaseForRole = function (row, kind) {
    var role = IFP.getActiveRoleKey();
    if (role === 'insurer') return true;
    if (kind === 'policy') return role === 'issuance';
    if (kind === 'claims') return role === 'claim';
    if (kind === 'document') {
      if (role === 'issuance') return row.caseType === 'Policy';
      if (role === 'claim') return row.caseType === 'Claim';
    }
    return false;
  };

  IFP.isAssignedToMe = function (row, kind) {
    if (row.assignedTo !== 'current') return false;
    return IFP.isCaseForRole(row, kind);
  };

  IFP.getPolicyCasesForRole = function () {
    return policyCases.filter(function (c) { return IFP.isCaseForRole(c, 'policy'); });
  };

  IFP.getClaimsCasesForRole = function () {
    return claimsCases.filter(function (c) { return IFP.isCaseForRole(c, 'claims'); });
  };

  IFP.getDocumentCasesForRole = function () {
    return documentCases.filter(function (c) { return IFP.isCaseForRole(c, 'document'); });
  };

  IFP.getRoleNotice = function () {
    return IFP.ROLE_NOTICES[IFP.getActiveRoleKey()] || IFP.platformNotice.message;
  };

  IFP.platformNotice = {
    message: 'New underwriting rule effective June 10 — Motor policies require updated inspection report format.',
    date: '2026-06-07'
  };

  IFP.recentActivity = [
    { action: 'Approved policy issuance', caseId: 'POL-VFQ-2026-8867', type: 'success', time: '2026-06-02 14:00' },
    { action: 'Rejected policy — underwriting rule', caseId: 'POL-VFQ-2026-8878', type: 'danger', time: '2026-05-31 15:30' },
    { action: 'Requested more information', caseId: 'POL-VFQ-2026-8845', type: 'info', time: '2026-06-04 11:30' },
    { action: 'Approved claim — QR 8,500', caseId: 'CLM-VFQ-2026-4434', type: 'success', time: '2026-05-28 16:00' },
    { action: 'Referred claim to senior adjuster', caseId: 'CLM-VFQ-2026-4445', type: 'info', time: '2026-06-05 10:30' },
    { action: 'Rejected claim — policy lapsed', caseId: 'CLM-VFQ-2026-4456', type: 'danger', time: '2026-05-13 11:00' },
    { action: 'Verified documents', caseId: 'DOC-VFQ-2026-2245', type: 'success', time: '2026-05-18 09:45' },
    { action: 'Started review — travel policy', caseId: 'POL-VFQ-2026-8834', type: 'info', time: '2026-06-05 09:00' },
    { action: 'Verified police report', caseId: 'CLM-VFQ-2026-4401', type: 'success', time: '2026-06-03 11:20' },
    { action: 'Requested document replacement', caseId: 'DOC-VFQ-2026-2212', type: 'info', time: '2026-06-04 08:15' }
  ];

  IFP.reportData = {
    casesReceived: { total: 47, policy: 28, claims: 14, documents: 5 },
    casesActioned: { approved: 18, rejected: 6, referred: 3, infoRequested: 8 },
    avgTurnaround: '1.8 days',
    slaCompliance: '94.2%',
    docRejectionReasons: [
      { reason: 'Document illegible', count: 12 },
      { reason: 'Expired document', count: 8 },
      { reason: 'Name mismatch', count: 5 },
      { reason: 'Tampering suspected', count: 2 }
    ]
  };

  IFP.getPolicyCase = function (id) {
    return policyCases.find((c) => c.id === id);
  };

  IFP.getClaimCase = function (id) {
    return claimsCases.find((c) => c.id === id);
  };

  IFP.getDocumentCase = function (id) {
    return documentCases.find((c) => c.id === id);
  };

  IFP.getPendingPolicyCount = function () {
    return IFP.getPolicyCasesForRole().filter(function (c) {
      return ['Pending', 'Under Review', 'More Info Requested'].includes(c.status);
    }).length;
  };

  IFP.getPendingClaimsCount = function () {
    return IFP.getClaimsCasesForRole().filter(function (c) {
      return ['Pending', 'Under Review', 'Referred'].includes(c.status);
    }).length;
  };

  IFP.getPendingDocCount = function () {
    return IFP.getDocumentCasesForRole().filter(function (c) {
      return ['Pending', 'Under Review'].includes(c.status);
    }).length;
  };

  IFP.getOverdueCount = function () {
    var now = new Date();
    var policyOverdue = IFP.getPolicyCasesForRole().filter(function (c) {
      return new Date(c.slaDeadline) < now && !['Issued', 'Rejected'].includes(c.status);
    }).length;
    var claimsOverdue = IFP.getClaimsCasesForRole().filter(function (c) {
      return new Date(c.slaDeadline) < now && !['Approved', 'Rejected'].includes(c.status);
    }).length;
    var docOverdue = IFP.getDocumentCasesForRole().filter(function (c) {
      return new Date(c.slaDeadline) < now && c.status !== 'Verified';
    }).length;
    return policyOverdue + claimsOverdue + docOverdue;
  };

  IFP.getUrgentCases = function (limit) {
    limit = limit || 3;
    var all = IFP.getPolicyCasesForRole()
      .filter(function (c) { return !['Issued', 'Rejected'].includes(c.status); })
      .map(function (c) {
        return {
          id: c.id,
          name: c.customerName,
          type: 'Policy',
          slaDeadline: c.slaDeadline,
          link: 'policy-case-detail.html?id=' + c.id
        };
      })
      .concat(
        IFP.getClaimsCasesForRole()
          .filter(function (c) { return !['Approved', 'Rejected'].includes(c.status); })
          .map(function (c) {
            return {
              id: c.id,
              name: c.customerName,
              type: 'Claim',
              slaDeadline: c.slaDeadline,
              link: 'claims-case-detail.html?id=' + c.id
            };
          })
      );

    return all.sort(function (a, b) { return new Date(a.slaDeadline) - new Date(b.slaDeadline); }).slice(0, limit);
  };

  IFP.getRecentActivityForRole = function (limit) {
    limit = limit || 10;
    var role = IFP.getActiveRoleKey();
    return IFP.recentActivity.filter(function (a) {
      if (role === 'insurer') return true;
      if (role === 'issuance') return a.caseId.indexOf('POL-') === 0;
      if (role === 'claim') return a.caseId.indexOf('CLM-') === 0 || a.caseId.indexOf('DOC-') === 0;
      return true;
    }).slice(0, limit);
  };

  IFP.getDashboardStats = function () {
    var role = IFP.getActiveRoleKey();
    var allStats = [
      { label: 'Pending Issuance Reviews', value: IFP.getPendingPolicyCount(), icon: 'file-text', iconClass: 'blue', href: 'policy-queue.html', roles: ['issuance', 'insurer'] },
      { label: 'Pending Claims Reviews', value: IFP.getPendingClaimsCount(), icon: 'shield-alert', iconClass: 'amber', href: 'claims-queue.html', roles: ['claim', 'insurer'] },
      { label: 'Documents Awaiting Verification', value: IFP.getPendingDocCount(), icon: 'file-check', iconClass: 'green', href: 'document-verification.html', roles: ['issuance', 'claim', 'insurer'] },
      { label: 'Cases Overdue (SLA Breached)', value: IFP.getOverdueCount(), icon: 'alert-triangle', iconClass: 'red', href: role === 'claim' ? 'claims-queue.html' : 'policy-queue.html', danger: true, roles: ['issuance', 'claim', 'insurer'] }
    ];
    return allStats.filter(function (s) { return s.roles.indexOf(role) >= 0; });
  };

  IFP.getReportDataForRole = function () {
    var role = IFP.getActiveRoleKey();
    var base = IFP.reportData;
    if (role === 'insurer') return base;

    if (role === 'issuance') {
      return {
        casesReceived: { total: base.casesReceived.policy, policy: base.casesReceived.policy, claims: 0, documents: 4 },
        casesActioned: { approved: 11, rejected: 3, referred: 0, infoRequested: 6 },
        avgTurnaround: '1.6 days',
        slaCompliance: '95.8%',
        docRejectionReasons: base.docRejectionReasons.slice(0, 3)
      };
    }

    return {
      casesReceived: { total: base.casesReceived.claims + 2, policy: 0, claims: base.casesReceived.claims, documents: 2 },
      casesActioned: { approved: 7, rejected: 3, referred: 3, infoRequested: 2 },
      avgTurnaround: '2.1 days',
      slaCompliance: '91.4%',
      docRejectionReasons: base.docRejectionReasons.slice(1, 4)
    };
  };

  IFP.formatSlaRemaining = function (deadline) {
    const now = new Date();
    const end = new Date(deadline);
    const diff = end - now;

    if (diff <= 0) return { text: 'SLA breached', class: 'urgent' };

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours < 2) return { text: hours + 'h ' + minutes + 'm remaining', class: 'urgent' };
    if (hours < 24) return { text: hours + 'h ' + minutes + 'm remaining', class: 'warning' };
    const days = Math.floor(hours / 24);
    return { text: days + 'd ' + (hours % 24) + 'h remaining', class: 'ok' };
  };

  IFP.formatDate = function (iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  IFP.formatDateTime = function (iso) {
    const d = new Date(iso);
    return d.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  IFP.formatCurrency = function (amount) {
    return 'QR ' + Number(amount).toLocaleString('en-US');
  };

  IFP.getStatusBadgeClass = function (status) {
    const map = {
      Pending: 'badge--pending',
      'Under Review': 'badge--review',
      'More Info Requested': 'badge--info',
      Issued: 'badge--success',
      Approved: 'badge--success',
      Verified: 'badge--success',
      Rejected: 'badge--danger',
      Referred: 'badge--neutral'
    };
    return map[status] || 'badge--neutral';
  };

  IFP.getRiskLevel = function (score) {
    if (score <= 30) return 'low';
    if (score <= 60) return 'medium';
    return 'high';
  };
})(window.IFP = window.IFP || {});
