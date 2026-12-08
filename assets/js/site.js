(() => {
  const menu = document.querySelector('[data-test="header-menu"]');
  const buttons = Array.from(document.querySelectorAll('[data-test="header-burger"]'));

  if (!menu || buttons.length === 0) {
    return;
  }

  if (!menu.id) {
    menu.id = 'mobile-navigation';
  }

  let opener = null;

  const setMenuOpen = (isOpen, restoreFocus = false) => {
    document.body.classList.toggle('header--menu-open', isOpen);
    menu.setAttribute('aria-hidden', String(!isOpen));
    menu.inert = !isOpen;

    buttons.forEach((button) => {
      button.setAttribute('aria-controls', menu.id);
      button.setAttribute('aria-expanded', String(isOpen));
      button.setAttribute('aria-label', isOpen ? 'Close Menu' : 'Open Menu');

      const openLabel = button.querySelector('.js-header-burger-open-title');
      const closeLabel = button.querySelector('.js-header-burger-close-title');

      if (openLabel) {
        openLabel.hidden = isOpen;
      }

      if (closeLabel) {
        closeLabel.hidden = !isOpen;
      }
    });

    if (restoreFocus && opener) {
      opener.focus();
    }
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const isOpen = !document.body.classList.contains('header--menu-open');
      if (isOpen) {
        opener = button;
      }
      setMenuOpen(isOpen);
    });
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('header--menu-open')) {
      setMenuOpen(false, true);
    }
  });

  setMenuOpen(false);
})();
