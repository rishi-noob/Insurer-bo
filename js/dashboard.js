(function () {
  var IFP = window.IFP;

  IFP.initAppShell('dashboard', 'Dashboard');

  IFP.renderDashboard = function () {
    var session = IFP.getSession();

    document.getElementById('notice-banner').innerHTML =
      '<i data-lucide="megaphone"></i><div class="notice-banner__text"><strong>' + session.role + ':</strong> ' +
      IFP.getRoleNotice() + '</div>';

    var stats = IFP.getDashboardStats();

    document.getElementById('stats-grid').innerHTML = stats.map(function (s) {
      return '<a href="' + s.href + '" class="stat-card' + (s.danger ? ' stat-card--danger' : '') + '">' +
        '<div class="stat-card__icon stat-card__icon--' + s.iconClass + '"><i data-lucide="' + s.icon + '"></i></div>' +
        '<div class="stat-card__label">' + s.label + '</div><div class="stat-card__value">' + s.value + '</div></a>';
    }).join('');

    var urgent = IFP.getUrgentCases(3);
    document.getElementById('sla-tiles').innerHTML = urgent.length
      ? urgent.map(function (c) {
        var sla = IFP.formatSlaRemaining(c.slaDeadline);
        return '<a href="' + c.link + '" class="sla-tile' + (sla.class === 'urgent' ? ' sla-tile--urgent' : '') + '">' +
          '<div class="sla-tile__info"><h4>' + c.id + '</h4><p>' + c.name + ' · ' + c.type + '</p></div>' +
          '<div class="sla-tile__time ' + sla.class + '">' + sla.text + '</div></a>';
      }).join('')
      : '<p class="text-sm text-muted">No urgent cases in your queue.</p>';

    var activityIcons = { success: 'check-circle', danger: 'x-circle', info: 'info' };
    var activity = IFP.getRecentActivityForRole(10);
    document.getElementById('activity-feed').innerHTML = activity.length
      ? activity.map(function (a) {
        return '<li class="activity-item"><div class="activity-item__icon activity-item__icon--' + a.type + '">' +
          '<i data-lucide="' + activityIcons[a.type] + '"></i></div><div class="activity-item__content">' +
          '<div class="activity-item__text">' + a.action + ' — <strong>' + a.caseId + '</strong></div>' +
          '<div class="activity-item__time">' + a.time + '</div></div></li>';
      }).join('')
      : '<li class="activity-item"><div class="activity-item__content"><div class="activity-item__text text-muted">No recent activity for your role.</div></div></li>';

    if (window.lucide) lucide.createIcons();
  };

  IFP.renderDashboard();
  IFP.registerPageRefresh(IFP.renderDashboard);
})();
