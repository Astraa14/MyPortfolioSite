/**
 * Strip CR/LF to reduce email header injection in subjects and reply-to fields.
 */
export function sanitizeHeaderValue(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[\r\n]/g, '').trim();
}

export function sanitizeField(str, maxLen = 1000) {
  if (typeof str !== 'string') return '';
  return str.trim().slice(0, maxLen);
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
