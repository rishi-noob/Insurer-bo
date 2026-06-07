(function () {
  var IFP = window.IFP;

  IFP.initAppShell('reports', 'Reports & Export');

  function renderReports() {
    var reportData = IFP.getReportDataForRole();
    var actionedTotal = reportData.casesActioned.approved + reportData.casesActioned.rejected +
      reportData.casesActioned.referred + reportData.casesActioned.infoRequested;

    var reports = [
      {
        title: 'Cases Received',
        desc: 'Total cases routed to QIC fallback portal this month',
        stat: reportData.casesReceived.total,
        detail: reportData.casesReceived.policy + ' policy · ' + reportData.casesReceived.claims + ' claims · ' + reportData.casesReceived.documents + ' documents',
        bars: [60, 80, 100, 70, 90, 75, 85]
      },
      {
        title: 'Cases Actioned',
        desc: 'Decisions made by insurer staff',
        stat: actionedTotal,
        detail: reportData.casesActioned.approved + ' approved · ' + reportData.casesActioned.rejected + ' rejected · ' + reportData.casesActioned.referred + ' referred',
        bars: [40, 55, 70, 65, 80, 60, 75]
      },
      {
        title: 'Avg. Decision Turnaround',
        desc: 'Mean time from case receipt to decision',
        stat: reportData.avgTurnaround,
        detail: 'Target: 2.0 days',
        bars: [50, 45, 40, 38, 35, 36, 34]
      },
      {
        title: 'SLA Compliance Rate',
        desc: 'Percentage of cases decided within SLA',
        stat: reportData.slaCompliance,
        detail: 'Target: 95%',
        bars: [88, 90, 92, 91, 93, 94, 94]
      }
    ];

    document.getElementById('reports-grid').innerHTML = reports.map(function (r) {
      return '<div class="report-card"><h3 class="report-card__title">' + r.title + '</h3><p class="report-card__desc">' + r.desc +
        '</p><div class="report-stat">' + r.stat + '</div><div class="chart-placeholder">' +
        r.bars.map(function (h) { return '<div class="chart-bar" style="height:' + h + '%"></div>'; }).join('') +
        '</div><p class="text-sm text-muted" style="margin-bottom:16px;">' + r.detail + '</p>' +
        '<div class="report-card__actions"><button class="btn btn--outline btn--sm export-report" data-format="csv" data-report="' + r.title +
        '">CSV</button><button class="btn btn--outline btn--sm export-report" data-format="pdf" data-report="' + r.title + '">PDF</button></div></div>';
    }).join('');

    document.getElementById('rejection-tbody').innerHTML = reportData.docRejectionReasons.map(function (r) {
      return '<tr><td>' + r.reason + '</td><td><strong>' + r.count + '</strong></td></tr>';
    }).join('');

    document.querySelectorAll('.export-report').forEach(function (btn) {
      btn.addEventListener('click', function () {
        IFP.showToast(btn.dataset.report + ' exported as ' + btn.dataset.format.toUpperCase() + '.', 'success');
      });
    });

    if (window.lucide) lucide.createIcons();
  }

  document.getElementById('export-csv').addEventListener('click', function () { exportAllReports('csv'); });
  document.getElementById('export-pdf').addEventListener('click', function () {
    IFP.showToast('PDF export generated — download starting.', 'success');
  });

  document.getElementById('save-schedule').addEventListener('click', function () {
    IFP.showToast('Scheduled ' + document.getElementById('export-frequency').value + ' export saved successfully.', 'success');
  });

  function exportAllReports(format) {
    var reportData = IFP.getReportDataForRole();
    var actionedTotal = reportData.casesActioned.approved + reportData.casesActioned.rejected +
      reportData.casesActioned.referred + reportData.casesActioned.infoRequested;
    var rows = [
      ['Report', 'Value', 'Detail'],
      ['Cases Received', reportData.casesReceived.total, reportData.casesReceived.policy + ' policy, ' + reportData.casesReceived.claims + ' claims'],
      ['Cases Actioned', actionedTotal, 'See portal for breakdown'],
      ['Avg Turnaround', reportData.avgTurnaround, ''],
      ['SLA Compliance', reportData.slaCompliance, '']
    ];
    var csv = rows.map(function (r) { return r.map(function (c) { return '"' + c + '"'; }).join(','); }).join('\n');
    var blob = new Blob([csv], { type: 'text/csv' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'qic-portal-report.' + (format === 'csv' ? 'csv' : 'txt');
    a.click();
    URL.revokeObjectURL(url);
    IFP.showToast('Full report exported to CSV.', 'success');
  }

  function refreshReportsPage() {
    if (IFP.getActiveRoleKey() !== 'insurer') {
      window.location.href = 'index.html';
      return;
    }
    renderReports();
  }

  refreshReportsPage();
  IFP.registerPageRefresh(refreshReportsPage);
})();
