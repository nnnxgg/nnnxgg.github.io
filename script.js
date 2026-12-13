(() => {
  'use strict';

  // Mobile Menu Drawer
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.getElementById('mobile-menu');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Otwórz menu' : 'Zamknij menu');
    });

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Otwórz menu');
      }
    });
  }

  // Portfolio Filter Tabs
  const filterTabs = document.querySelectorAll('.filter-tab');
  const workCards = document.querySelectorAll('.work-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      workCards.forEach((card) => {
        card.hidden = !(target === 'all' || card.dataset.type === target);
      });
    });
  });

  // Copy Email Button
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('d1mk0dder@gmail.com');
        const orig = copyEmailBtn.textContent;
        copyEmailBtn.textContent = 'Skopiowano ✓';
        setTimeout(() => { copyEmailBtn.textContent = orig; }, 2000);
      } catch {
        copyEmailBtn.textContent = 'd1mk0dder@gmail.com';
      }
    });
  }

  // Honest Brief Builder (generates mailto + copyable DM)
  const bizIndustry = document.getElementById('bizIndustry');
  const siteScope = document.getElementById('siteScope');
  const bizName = document.getElementById('bizName');
  const briefPreview = document.getElementById('briefPreview');
  const mailtoBtn = document.getElementById('mailtoBtn');
  const copyBriefBtn = document.getElementById('copyBriefBtn');

  function updateBrief() {
    const industry = bizIndustry.value;
    const scope = siteScope.value;
    const nameRaw = bizName.value.trim();
    const namePart = nameRaw ? ` (${nameRaw})` : '';

    const isApp = scope.toLowerCase().includes('aplikacja');
    const subject = isApp
      ? `Zapytanie o aplikację dla firmy — ${industry}`
      : `Zapytanie o stronę internetową — ${industry}`;
    const targetPhrase = isApp ? 'aplikacji' : 'strony';
    const body = `Cześć, potrzebuję ${targetPhrase} dla mojej firmy${namePart}. Branża: ${industry}, interesuje mnie: ${scope}. Daj znać, jak wygląda przygotowanie demo i wycena.`;

    briefPreview.textContent = body;
    mailtoBtn.href = `mailto:d1mk0dder@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  [bizIndustry, siteScope, bizName].forEach((el) => {
    el.addEventListener('input', updateBrief);
    el.addEventListener('change', updateBrief);
  });

  copyBriefBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(briefPreview.textContent);
      const orig = copyBriefBtn.textContent;
      copyBriefBtn.textContent = 'Skopiowano ✓';
      setTimeout(() => { copyBriefBtn.textContent = orig; }, 2200);
    } catch {
      copyBriefBtn.textContent = 'Skopiuj tekst powyżej';
    }
  });

  updateBrief();
})();
