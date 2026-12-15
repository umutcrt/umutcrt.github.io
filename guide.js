// The three illustrated steps are local to this page.
(() => {
  const demo = document.querySelector('.demo');
  if (!demo) return;
  function advance(step) {
    demo.dataset.frame = String((Number(demo.dataset.frame) + step + 3) % 3);
  }
  for (const button of demo.querySelectorAll('button[data-step]')) {
    button.hidden = false;
    button.addEventListener('click', () => advance(Number(button.dataset.step)));
  }
  const diagram = demo.querySelector('.diagram');
  diagram.addEventListener('click', () => advance(1));
  diagram.classList.add('ready');
})();
