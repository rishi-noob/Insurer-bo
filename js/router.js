import { getSession } from './auth.js';

export function initRouter(options = {}) {
  getSession();
  return options;
}

export function navigateTo(path) {
  window.location.href = path;
}

export function getCurrentPage() {
  const path = window.location.pathname;
  return path.substring(path.lastIndexOf('/') + 1) || 'dashboard.html';
}
