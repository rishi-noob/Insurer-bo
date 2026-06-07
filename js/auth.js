(function (IFP) {
  var ROLE_KEY = 'ifp_role';
  var _memoryRole = 'issuance';

  IFP.USERS = {
    issuance: {
      email: 'issuance@gmail.com',
      name: 'Khalid Al-Mansouri',
      role: 'Issuance Officer',
      insurer: 'Qatar Insurance Company'
    },
    claim: {
      email: 'claim@gmail.com',
      name: 'Noura Al-Suwaidi',
      role: 'Claims Reviewer',
      insurer: 'Qatar Insurance Company'
    },
    insurer: {
      email: 'insurer@gmail.com',
      name: 'Omar Al-Khalifi',
      role: 'Insurer Admin',
      insurer: 'Qatar Insurance Company'
    }
  };

  IFP.getActiveRoleKey = function () {
    try {
      var key = localStorage.getItem(ROLE_KEY);
      if (IFP.USERS[key]) return key;
    } catch (e) { /* file:// may block localStorage */ }
    return IFP.USERS[_memoryRole] ? _memoryRole : 'issuance';
  };

  IFP.getSession = function () {
    return Object.assign({}, IFP.USERS[IFP.getActiveRoleKey()]);
  };

  IFP.requireAuth = function () {
    return IFP.getSession();
  };

  IFP.getRoleLabel = function (session) {
    if (!session) return '';
    return session.role + ' — ' + session.insurer;
  };

  IFP.switchUser = function (roleKey) {
    if (!IFP.USERS[roleKey]) return;
    _memoryRole = roleKey;
    try { localStorage.setItem(ROLE_KEY, roleKey); } catch (e) { /* ok */ }
    IFP.renderSidebar(IFP._activePage || 'dashboard');
    IFP.renderTopbar(IFP._activeTitle || 'Dashboard');
    if (typeof IFP.refreshPageContent === 'function') IFP.refreshPageContent();
    IFP.showToast('Now viewing as ' + IFP.USERS[roleKey].role, 'info');
  };

  IFP.bindRoleSwitch = function (container) {
    if (!container) return;
    container.querySelectorAll('[data-role]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        IFP.switchUser(btn.getAttribute('data-role'));
      });
    });
  };

  IFP.roleSwitchHtml = function () {
    var roleKey = IFP.getActiveRoleKey();
    return '<div class="role-switch">' +
      '<span class="role-switch__label">View as</span>' +
      ['issuance', 'claim', 'insurer'].map(function (key) {
        var u = IFP.USERS[key];
        var short = key === 'issuance' ? 'Issuance' : key === 'claim' ? 'Claims' : 'Admin';
        return '<button type="button" class="role-switch__btn' + (roleKey === key ? ' active' : '') +
          '" data-role="' + key + '" title="' + u.name + '">' + short + '</button>';
      }).join('') +
      '</div>';
  };
})(window.IFP = window.IFP || {});
