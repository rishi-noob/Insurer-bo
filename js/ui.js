(function (IFP) {
  var toastContainer = null;

  IFP.showToast = function (message, type) {
    type = type || 'success';
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    var icons = { success: 'check-circle', error: 'x-circle', info: 'info' };
    var toast = document.createElement('div');
    toast.className = 'toast toast--' + type;
    toast.innerHTML =
      '<i data-lucide="' + (icons[type] || 'info') + '"></i><span class="toast__message">' + message + '</span>';
    toastContainer.appendChild(toast);

    if (window.lucide) lucide.createIcons({ nodes: [toast] });

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s';
      setTimeout(function () { toast.remove(); }, 300);
    }, 4000);
  };

  IFP.initModals = function () {
    document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) overlay.classList.remove('open');
      });
      overlay.querySelectorAll('[data-modal-close]').forEach(function (btn) {
        btn.addEventListener('click', function () { overlay.classList.remove('open'); });
      });
    });
  };

  var NAV_ITEMS = [
    { href: 'index.html', label: 'Dashboard', icon: 'layout-dashboard', page: 'dashboard' },
    { href: 'policy-queue.html', label: 'Policy Issuance Queue', icon: 'file-text', page: 'policy-queue' },
    { href: 'claims-queue.html', label: 'Claims Review Queue', icon: 'shield-alert', page: 'claims-queue' },
    { href: 'document-verification.html', label: 'Document Verification', icon: 'file-check', page: 'document-verification' },
    { href: 'reports.html', label: 'Reports', icon: 'bar-chart-3', page: 'reports' }
  ];

  IFP._pageRefreshHandlers = [];

  IFP.registerPageRefresh = function (fn) {
    if (typeof fn === 'function') IFP._pageRefreshHandlers.push(fn);
  };

  IFP.refreshPageContent = function () {
    IFP._pageRefreshHandlers.forEach(function (fn) { fn(); });
  };

  IFP.getNavItemsForRole = function () {
    var allowed = (IFP.ROLE_NAV_PAGES && IFP.ROLE_NAV_PAGES[IFP.getActiveRoleKey()]) || NAV_ITEMS.map(function (i) { return i.page; });
    return NAV_ITEMS.filter(function (item) { return allowed.indexOf(item.page) >= 0; });
  };

  IFP.renderSidebar = function (activePage) {
    IFP._activePage = activePage;
    var session = IFP.requireAuth();
    var sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    var navItems = IFP.getNavItemsForRole();

    sidebar.innerHTML =
      '<div class="sidebar__brand"><div class="sidebar__logo"><div class="sidebar__logo-icon">QIC</div><div><div class="sidebar__logo-text">Qatar Insurance</div><div class="sidebar__logo-sub">Company</div></div></div></div>' +
      '<nav class="sidebar__nav">' +
      navItems.map(function (item) {
        return '<a href="' + item.href + '" class="sidebar__nav-item ' + (activePage === item.page ? 'active' : '') + '"><i data-lucide="' + item.icon + '"></i>' + item.label + '</a>';
      }).join('') +
      '</nav>' +
      '<div class="sidebar__footer">' +
      '<div class="sidebar__user"><strong>' + session.name + '</strong><span>' + IFP.getRoleLabel(session) + '</span></div>' +
      '</div>';

    sidebar.querySelectorAll('.sidebar__nav-item').forEach(function (link) {
      link.addEventListener('click', function () { IFP.closeMobileSidebar(); });
    });

    if (window.lucide) lucide.createIcons({ nodes: [sidebar] });
  };

  IFP.openMobileSidebar = function () {
    var sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.add('open');
    IFP.ensureSidebarOverlay().classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  IFP.closeMobileSidebar = function () {
    var sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.remove('open');
    var overlay = document.getElementById('sidebar-overlay');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  IFP.ensureSidebarOverlay = function () {
    var overlay = document.getElementById('sidebar-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'sidebar-overlay';
      overlay.className = 'sidebar-overlay';
      overlay.addEventListener('click', IFP.closeMobileSidebar);
      document.body.appendChild(overlay);
    }
    return overlay;
  };

  IFP.renderTopbar = function (title) {
    IFP._activeTitle = title;
    var topbar = document.getElementById('topbar');
    if (!topbar) return;

    var session = IFP.getSession();

    topbar.innerHTML =
      '<div class="topbar__left">' +
      '<button class="topbar__menu-btn" id="menu-toggle" aria-label="Open menu"><i data-lucide="menu"></i></button>' +
      '<h1 class="topbar__title">' + title + '</h1></div>' +
      '<div class="topbar__right">' +
      IFP.roleSwitchHtml() +
      '<span class="topbar__user-badge">' + session.name + '</span></div>';

    document.getElementById('menu-toggle').addEventListener('click', function () {
      var sidebar = document.getElementById('sidebar');
      if (sidebar && sidebar.classList.contains('open')) IFP.closeMobileSidebar();
      else IFP.openMobileSidebar();
    });

    IFP.bindRoleSwitch(topbar);

    if (window.lucide) lucide.createIcons({ nodes: [topbar] });
  };

  IFP.initAppShell = function (activePage, title) {
    IFP._activePage = activePage;
    IFP._activeTitle = title;
    IFP.renderSidebar(activePage);
    IFP.renderTopbar(title);
    IFP.initModals();
  };

  IFP.getQueryParam = function (key) {
    return new URLSearchParams(window.location.search).get(key);
  };

  IFP.confirmAction = function (message) {
    return window.confirm(message);
  };
})(window.IFP = window.IFP || {});
