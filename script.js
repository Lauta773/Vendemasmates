const finalSection = document.querySelector('.final-cta');
const sticky = document.querySelector('.mobile-sticky');

function updateStickyButton() {
  if (!sticky) return;
  const rect = finalSection?.getBoundingClientRect();
  const finalVisible = rect ? rect.top < window.innerHeight && rect.bottom > 0 : false;
  sticky.classList.toggle('visible', window.scrollY > 560 && !finalVisible);
}

window.addEventListener('scroll', updateStickyButton, { passive: true });
updateStickyButton();

document.querySelectorAll('.faq-list details').forEach((detail) => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('.faq-list details').forEach((other) => {
      if (other !== detail) other.open = false;
    });
  });
});
