(function (IFP) {
  IFP.DataTable = function (options) {
    this.tableId = options.tableId;
    this.data = options.data || [];
    this.columns = options.columns || [];
    this.sortKey = null;
    this.sortDir = 'asc';
    this.selectedIds = new Set();
    this.filteredData = this.data.slice();
    this.init();
  };

  IFP.DataTable.prototype.init = function () {
    this.bindFilters();
    this.bindSort();
    this.bindBulkSelect();
    this.render();
  };

  IFP.DataTable.prototype.bindFilters = function () {
    var self = this;
    var filterBar = document.querySelector('.filters-bar');
    if (!filterBar) return;
    filterBar.querySelectorAll('select, input[type="date"], input[type="checkbox"]').forEach(function (el) {
      el.addEventListener('change', function () { self.applyFilters(); });
    });
  };

  IFP.DataTable.prototype.applyFilters = function () {
    var filterBar = document.querySelector('.filters-bar');
    if (!filterBar) {
      this.filteredData = this.data.slice();
      this.render();
      return;
    }

    var productType = (filterBar.querySelector('[data-filter="productType"]') || {}).value || '';
    var status = (filterBar.querySelector('[data-filter="status"]') || {}).value || '';
    var claimType = (filterBar.querySelector('[data-filter="claimType"]') || {}).value || '';
    var dateFrom = (filterBar.querySelector('[data-filter="dateFrom"]') || {}).value || '';
    var dateTo = (filterBar.querySelector('[data-filter="dateTo"]') || {}).value || '';
    var priorityOnly = (filterBar.querySelector('[data-filter="priorityOnly"]') || {}).checked || false;
    var assignedToMe = (filterBar.querySelector('[data-filter="assignedToMe"]') || {}).checked || false;
    var riskMin = parseInt((filterBar.querySelector('[data-filter="riskMin"]') || {}).value) || 0;
    var riskMax = parseInt((filterBar.querySelector('[data-filter="riskMax"]') || {}).value) || 100;

    var self = this;
    this.filteredData = this.data.filter(function (row) {
      if (productType && row.productType !== productType) return false;
      if (status && row.status !== status) return false;
      if (claimType && row.claimType !== claimType) return false;
      if (priorityOnly && !row.priority) return false;
      if (assignedToMe && !IFP.isAssignedToMe(row, self.dataKind)) return false;
      if (row.riskScore !== undefined && (row.riskScore < riskMin || row.riskScore > riskMax)) return false;
      if (dateFrom && new Date(row.submittedAt) < new Date(dateFrom)) return false;
      if (dateTo && new Date(row.submittedAt) > new Date(dateTo + 'T23:59:59')) return false;
      return true;
    });

    this.render();
    this.updateCount();
  };

  IFP.DataTable.prototype.bindSort = function () {
    var self = this;
    var table = document.getElementById(this.tableId);
    if (!table) return;
    table.querySelectorAll('th.sortable').forEach(function (th) {
      th.addEventListener('click', function () {
        var key = th.dataset.sort;
        if (self.sortKey === key) self.sortDir = self.sortDir === 'asc' ? 'desc' : 'asc';
        else { self.sortKey = key; self.sortDir = 'asc'; }
        self.sort();
        self.render();
      });
    });
  };

  IFP.DataTable.prototype.sort = function () {
    if (!this.sortKey) return;
    var self = this;
    this.filteredData.sort(function (a, b) {
      var valA = a[self.sortKey];
      var valB = b[self.sortKey];
      if (self.sortKey.indexOf('At') >= 0 || self.sortKey.indexOf('Deadline') >= 0) {
        valA = new Date(valA);
        valB = new Date(valB);
      }
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      if (valA < valB) return self.sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return self.sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  };

  IFP.DataTable.prototype.bindBulkSelect = function () {
    var self = this;
    var selectAll = document.getElementById('select-all');
    if (selectAll) {
      selectAll.addEventListener('change', function (e) {
        if (e.target.checked) self.filteredData.forEach(function (row) { self.selectedIds.add(row.id); });
        else self.selectedIds.clear();
        self.render();
        self.updateBulkBar();
      });
    }
    var bulkRequestBtn = document.getElementById('bulk-request-docs');
    if (bulkRequestBtn) {
      bulkRequestBtn.addEventListener('click', function () {
        IFP.showToast('Document request sent for ' + self.selectedIds.size + ' case(s).', 'info');
      });
    }
    var bulkExportBtn = document.getElementById('bulk-export');
    if (bulkExportBtn) {
      bulkExportBtn.addEventListener('click', function () { self.exportSelected(); });
    }
  };

  IFP.DataTable.prototype.updateBulkBar = function () {
    var bar = document.querySelector('.bulk-bar');
    if (!bar) return;
    if (this.selectedIds.size > 0) {
      bar.classList.add('visible');
      bar.querySelector('.bulk-bar__count').textContent = this.selectedIds.size + ' selected';
    } else {
      bar.classList.remove('visible');
    }
  };

  IFP.DataTable.prototype.exportSelected = function () {
    var self = this;
    var selected = this.filteredData.filter(function (r) { return self.selectedIds.has(r.id); });
    if (!selected.length) return;
    var headers = this.columns.map(function (c) { return c.label; }).join(',');
    var rows = selected.map(function (row) {
      return self.columns.map(function (c) { return '"' + (row[c.key] != null ? row[c.key] : '') + '"'; }).join(',');
    }).join('\n');
    var blob = new Blob([headers + '\n' + rows], { type: 'text/csv' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'export.csv';
    a.click();
    URL.revokeObjectURL(url);
    IFP.showToast('Exported ' + selected.length + ' case(s) to CSV.', 'success');
  };

  IFP.DataTable.prototype.updateCount = function () {
    var el = document.getElementById('queue-count');
    if (el) el.textContent = this.filteredData.length;
  };

  IFP.DataTable.prototype.render = function () {
    var self = this;
    var tbody = document.querySelector('#' + this.tableId + ' tbody');
    if (!tbody) return;

    if (!this.filteredData.length) {
      tbody.innerHTML = '<tr><td colspan="' + (this.columns.length + 1) + '" class="empty-state">No cases match your filters.</td></tr>';
      return;
    }

    tbody.innerHTML = this.filteredData.map(function (row) { return self.renderRow(row); }).join('');

    tbody.querySelectorAll('.row-checkbox').forEach(function (cb) {
      cb.addEventListener('change', function (e) {
        if (e.target.checked) self.selectedIds.add(e.target.dataset.id);
        else self.selectedIds.delete(e.target.dataset.id);
        self.updateBulkBar();
      });
    });

    this.updateCount();
    this.updateSortIndicators();
    if (window.lucide) lucide.createIcons({ nodes: [tbody] });
  };

  IFP.DataTable.prototype.renderRow = function (row) {
    var self = this;
    var cls = (row.priority ? 'row-priority ' : '') + (this.isOverdue(row) ? 'row-overdue' : '');
    return '<tr class="' + cls.trim() + '">' + this.columns.map(function (col) {
      if (col.type === 'checkbox') {
        return '<td><input type="checkbox" class="table-checkbox row-checkbox" data-id="' + row.id + '" ' + (self.selectedIds.has(row.id) ? 'checked' : '') + '></td>';
      }
      if (col.render) return '<td>' + col.render(row) + '</td>';
      return '<td>' + (row[col.key] != null ? row[col.key] : '—') + '</td>';
    }).join('') + '</tr>';
  };

  IFP.DataTable.prototype.isOverdue = function (row) {
    if (!row.slaDeadline) return false;
    var terminal = ['Issued', 'Rejected', 'Approved', 'Verified'];
    if (terminal.indexOf(row.status) >= 0) return false;
    return new Date(row.slaDeadline) < new Date();
  };

  IFP.DataTable.prototype.updateSortIndicators = function () {
    var table = document.getElementById(this.tableId);
    if (!table) return;
    var self = this;
    table.querySelectorAll('th.sortable').forEach(function (th) {
      th.classList.remove('sorted-asc', 'sorted-desc');
      if (th.dataset.sort === self.sortKey) {
        th.classList.add(self.sortDir === 'asc' ? 'sorted-asc' : 'sorted-desc');
      }
    });
  };
})(window.IFP = window.IFP || {});
