if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2 });

  for (const scene of document.querySelectorAll('.friend, .replay, .highlights')) {
    scene.dataset.once = '';
    observer.observe(scene);
  }
}

const teaser = document.querySelector('#teaser video');
const teaserLink = document.querySelector('.hero a[href="#teaser"]');
if (teaser && teaserLink) {
  teaserLink.addEventListener('click', () => {
    teaser.play().catch(() => {});
  });
}
