(() => {
  const links = document.querySelectorAll('a[data-image-zoom]');
  if (!links.length || typeof HTMLDialogElement === 'undefined' ||
      typeof HTMLDialogElement.prototype.showModal !== 'function') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'proof-zoom';
  dialog.setAttribute('aria-labelledby', 'proof-zoom-title');

  const bar = document.createElement('div');
  bar.className = 'proof-zoom__bar';
  const title = document.createElement('h2');
  title.id = 'proof-zoom-title';

  const close = document.createElement('button');
  close.className = 'proof-zoom__close';
  close.type = 'button';
  close.setAttribute('aria-label', 'Fechar imagem ampliada');
  close.autofocus = true;
  close.textContent = '\u00d7';

  const image = document.createElement('img');
  image.className = 'proof-zoom__image';
  image.alt = '';
  bar.append(title, close);
  dialog.append(bar, image);
  document.body.append(dialog);

  let opener;
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    opener?.focus({ preventScroll: true });
    opener = undefined;
  });

  links.forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.altKey || event.ctrlKey ||
          event.metaKey || event.shiftKey || event.defaultPrevented) return;
      const figure = link.closest('figure');
      const thumbnail = figure?.querySelector('img');
      if (!thumbnail) return;

      title.textContent = figure.querySelector('figcaption strong')?.textContent || 'Imagem ampliada';
      image.alt = thumbnail.alt;
      image.src = link.href;
      opener = link;
      dialog.showModal();
      event.preventDefault();
    });
  });
})();
