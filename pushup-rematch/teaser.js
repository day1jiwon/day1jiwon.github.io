const teaser = document.querySelector('#teaser video');
const teaserLink = document.querySelector('.hero a[href="#teaser"]');
if (teaser && teaserLink) {
  teaserLink.addEventListener('click', () => {
    teaser.play().catch(() => {});
  });
}

const score = document.querySelector('.broadcast[data-reversal]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (score && 'IntersectionObserver' in window) {
  const finalScore = () => {
    score.querySelector('.today-score').textContent = '19';
    score.querySelector('.broadcast-caption').textContent = score.dataset.reversal;
    if (!reduceMotion.matches) score.classList.add('is-ahead');
  };
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    if (reduceMotion.matches) finalScore();
    else window.setTimeout(finalScore, 850);
  }, { threshold: 0.45 });
  observer.observe(score);
}
