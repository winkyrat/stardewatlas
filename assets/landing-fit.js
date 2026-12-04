/* Ajusta la portada al alto visible sin cambiar su diseño. */
(() => {
  const paper = document.querySelector('.landing-paper');
  if (!paper) return;

  let frame = 0;
  let scheduled = false;

  const viewportHeight = () => (
    window.visualViewport && window.visualViewport.height
      ? window.visualViewport.height
      : document.documentElement.clientHeight
  );

  function setScale(scale) {
    paper.style.zoom = scale >= 0.999 ? '' : String(scale);
  }

  function fits(scale, height) {
    setScale(scale);
    const rect = paper.getBoundingClientRect();
    const marginBottom = parseFloat(getComputedStyle(paper).marginBottom) * scale;
    return rect.bottom + marginBottom <= height - 0.5;
  }

  function apply() {
    scheduled = false;
    const height = viewportHeight();

    // Vuelve al tamaño natural antes de medir.
    paper.style.zoom = '';
    if (fits(1, height)) return;

    let low = 0.1;
    let high = 1;
    let best = low;
    for (let i = 0; i < 14; i++) {
      const mid = (low + high) / 2;
      if (fits(mid, height)) {
        best = mid;
        low = mid;
      } else {
        high = mid;
      }
    }
    setScale(best);
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(apply);
  }

  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('orientationchange', schedule);
  window.addEventListener('load', schedule);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', schedule, { passive: true });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);

  // Los cambios de idioma pueden cambiar el alto del texto.
  new MutationObserver(schedule).observe(paper, {
    childList: true,
    subtree: true,
    characterData: true,
  });

  schedule();
})();
