// Movement only. Every word on the page is already in index.html.
// The first photo turns over to show the quote. A mouse does it by hovering (style.css);
// a tap or the keyboard does it here. It tilts once at the start so people notice it can turn.
const hero = document.querySelector('.hero');
hero.querySelector('.turn').addEventListener('click', e => {
  if (e.detail === 0 || matchMedia('(hover: none)').matches) hero.classList.toggle('turned');
});
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(() => {
  if (hero.matches(':hover, .turned')) return;
  hero.querySelector('.card').animate(
    [{ transform: 'rotateY(0)' }, { transform: 'rotateY(24deg)' }, { transform: 'rotateY(0)' }],
    { duration: 1100, easing: 'ease-in-out' });
}, 1500);

// The bars on the last photo can be dragged around with a mouse.
document.querySelectorAll('.bar').forEach(bar => {
  let x = 0, y = 0, from = null, moved = false;
  bar.draggable = false;
  bar.querySelectorAll('a').forEach(a => { a.draggable = false; });
  bar.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; from = [e.clientX - x, e.clientY - y]; moved = false; });
  addEventListener('pointermove', e => {
    if (!from) return;
    const nx = e.clientX - from[0], ny = e.clientY - from[1];
    if (!moved && Math.hypot(nx - x, ny - y) < 5) return;
    moved = true; x = nx; y = ny;
    bar.style.setProperty('--dx', x + 'px'); bar.style.setProperty('--dy', y + 'px');
  });
  addEventListener('pointerup', () => { from = null; });
  bar.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } });
});
