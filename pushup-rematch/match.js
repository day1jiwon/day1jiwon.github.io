const film = document.querySelector('#teaser video');
const toggle = document.querySelector('#teaser button');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const update = () => {
  toggle.classList.toggle('playing', !film.paused);
  toggle.textContent = !film.paused ? toggle.dataset.pause :
    film.ended ? toggle.dataset.play : toggle.dataset.resume;
};
function play() {
  film.muted = true;
  film.play().catch(update);
}
toggle.hidden = false;
toggle.onclick = () => film.paused ? play() : film.pause();
for (const event of ['play', 'pause', 'ended']) film.addEventListener(event, update);
film.addEventListener('error', () => { toggle.hidden = true; });
document.addEventListener('visibilitychange', () => { if (document.hidden) film.pause(); });
reduce.addEventListener('change', () => { if (reduce.matches) film.pause(); });
update();
if (!reduce.matches && !navigator.connection?.saveData) play();
