'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const config = window.PORTFOLIO_CONFIG || {};
  const security = window.PortfolioSecurity;
  const projectsData = window.PORTFOLIO_PROJECTS || {};

  // 1. Année dynamique
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Effet d'ombre sur l'en-tête au défilement + apparition fluide des sections
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Menu mobile accessible
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Filtrage des projets
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const categories = (card.dataset.categories || '').split(' ');
        const match = selected === 'all' || categories.includes(selected);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 5. Modale de fiche architecture (DOM sûr sans innerHTML)
  const modal = document.getElementById('architecture-modal');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalRepoLink = document.getElementById('modal-repo-link');
  const modalClose = document.getElementById('modal-close');
  const modalDismiss = document.getElementById('modal-dismiss');
  let lastTrigger = null;

  function openProjectModal(projectKey, triggerEl) {
    const item = projectsData[projectKey];
    if (!item || !modal) return;

    lastTrigger = triggerEl || null;
    modalKicker.textContent = item.kicker;
    modalTitle.textContent = item.title;

    modalBody.replaceChildren();
    item.sections.forEach((sec) => {
      const block = document.createElement('div');
      const h4 = document.createElement('h4');
      h4.textContent = sec.heading;
      const p = document.createElement('p');
      p.textContent = sec.body;
      block.appendChild(h4);
      block.appendChild(p);
      modalBody.appendChild(block);
    });

    if (security && security.isTrustedExternalUrl(item.repoUrl)) {
      modalRepoLink.href = item.repoUrl;
      modalRepoLink.hidden = false;
    } else {
      modalRepoLink.hidden = true;
    }

    modal.hidden = false;
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('.detail-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openProjectModal(trigger.dataset.project, trigger);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalDismiss) modalDismiss.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeProjectModal();
  });

  // 6. Formulaire de contact avec notification réelle par e-mail (Formspree HTTPS ou mailto pré-rempli)
  const contactForm = document.getElementById('contact-form');
  const feedbackEl = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('submit-btn');

  function setFieldError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      // Anti-spam honeypot
      const trapVal = document.getElementById('website-trap').value;
      if (trapVal) return;

      const name = security.sanitizeText(document.getElementById('sender-name').value, 80);
      const email = security.sanitizeText(document.getElementById('sender-email').value, 120);
      const phone = security.sanitizeText(document.getElementById('sender-phone').value, 30);
      const topic = security.sanitizeText(document.getElementById('project-topic').value, 100);
      const message = security.sanitizeText(document.getElementById('sender-message').value, 1200);
      const consent = document.getElementById('privacy-consent').checked;

      setFieldError('error-name', '');
      setFieldError('error-email', '');
      setFieldError('error-phone', '');
      setFieldError('error-topic', '');
      setFieldError('error-message', '');
      setFieldError('error-consent', '');
      feedbackEl.className = 'form-feedback';
      feedbackEl.replaceChildren();

      let hasError = false;

      if (name.length < 2) {
        setFieldError('error-name', 'Veuillez indiquer votre nom ou celui de votre structure (2 caractères minimum).');
        hasError = true;
      }

      if (!security.isValidEmail(email)) {
        setFieldError('error-email', 'Veuillez saisir une adresse e-mail valide.');
        hasError = true;
      }

      if (!security.isValidPhone(phone)) {
        setFieldError('error-phone', 'Format de numéro invalide.');
        hasError = true;
      }

      if (!topic) {
        setFieldError('error-topic', 'Veuillez sélectionner l’objet de votre demande.');
        hasError = true;
      }

      if (message.length < 15) {
        setFieldError('error-message', 'Veuillez détailler brièvement votre besoin (15 caractères minimum).');
        hasError = true;
      }

      if (!consent) {
        setFieldError('error-consent', 'Le consentement de confidentialité est requis avant l’envoi.');
        hasError = true;
      }

      if (hasError) {
        feedbackEl.classList.add('is-error');
        feedbackEl.textContent = 'Certains champs nécessitent une correction avant l’envoi.';
        return;
      }

      const payload = { name, email, phone, topic, message };
      const recipient = config.RECIPIENT_EMAIL || 'coulibaly.kolotcholoma@exemple.com';
      const mailtoUrl = security.buildMailtoHref(recipient, payload);

      // Mode 1 : Envoi direct silencieux via Formspree HTTPS si configuré
      if (config.FORMSPREE_ENDPOINT && config.FORMSPREE_ENDPOINT.startsWith('https://formspree.io/')) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Transmission sécurisée en cours...';
        try {
          const response = await fetch(config.FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });

          if (response.ok) {
            feedbackEl.classList.add('is-success');
            const p = document.createElement('p');
            p.style.margin = '0';
            p.textContent = `Merci ${name}. Votre message et vos coordonnées ont bien été transmis par e-mail à Coulibaly Kolotcholoma.`;
            feedbackEl.appendChild(p);
            contactForm.reset();
            return;
          }
        } catch (err) {
          // Bascule automatique vers mailto en cas d'indisponibilité réseau
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Envoyer ma demande par e-mail';
        }
      }

      // Mode 2 : Ouverture directe de la messagerie du visiteur avec l'e-mail pré-rempli + bouton de secours
      feedbackEl.classList.add('is-success');
      const infoP = document.createElement('p');
      infoP.style.margin = '0';
      infoP.textContent = `Votre e-mail est prêt à être envoyé à ${recipient} avec toutes vos coordonnées (${email}${phone ? ' · ' + phone : ''}).`;

      const actionLink = document.createElement('a');
      actionLink.href = mailtoUrl;
      actionLink.className = 'btn btn-outline';
      actionLink.textContent = 'Ouvrir ma messagerie et envoyer l’e-mail ↗';

      feedbackEl.appendChild(infoP);
      feedbackEl.appendChild(actionLink);

      window.location.href = mailtoUrl;
    });
  }
});
