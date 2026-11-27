'use strict';

window.PortfolioSecurity = (function () {
  const ALLOWED_GITHUB_ORIGIN = 'https://github.com/';

  function sanitizeText(value, maxLength) {
    if (typeof value !== 'string') return '';
    return value
      .replace(/[\u0000-\u001F\u007F]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLength);
  }

  function isValidEmail(email) {
    if (typeof email !== 'string' || email.length > 120) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function isValidPhone(phone) {
    if (!phone) return true;
    return /^[0-9+().\s-]{6,30}$/.test(phone);
  }

  function isTrustedExternalUrl(url) {
    return typeof url === 'string' && url.startsWith(ALLOWED_GITHUB_ORIGIN);
  }

  function buildMailtoHref(recipient, payload) {
    const subject = `[Portfolio Coulibaly] ${payload.topic} — ${payload.name}`;
    const lines = [
      'Nouvelle demande reçue depuis votre portfolio :',
      '',
      `Nom / Structure : ${payload.name}`,
      `E-mail de réponse : ${payload.email}`,
      `Téléphone / WhatsApp : ${payload.phone || 'Non renseigné'}`,
      `Objet : ${payload.topic}`,
      '',
      'Message :',
      payload.message
    ];
    const body = lines.join('\r\n');
    return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return Object.freeze({
    sanitizeText,
    isValidEmail,
    isValidPhone,
    isTrustedExternalUrl,
    buildMailtoHref
  });
})();
