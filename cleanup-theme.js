// Run this in browser console to clean up theme-related localStorage
if (typeof localStorage !== 'undefined') {
  localStorage.removeItem('theme');
  localStorage.removeItem('weboX_theme');
  console.log('Theme-related localStorage items removed');
}