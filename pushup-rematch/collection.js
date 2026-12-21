const badges = document.querySelectorAll('.medals button');
const explanation = document.querySelector('.explain');
for (const badge of badges) {
  badge.addEventListener('click', () => {
    for (const other of badges) other.setAttribute('aria-pressed', String(badge === other));
    explanation.querySelector('h3').textContent = badge.getAttribute('aria-label');
    explanation.querySelector('p').textContent = badge.dataset.rule;
  });
}
const slider = document.querySelector('#reps');
const tiers = [...document.querySelectorAll('.tiers div')];
const english = document.documentElement.lang === 'en';
function showRank() {
  const reps = Number(slider.value);
  const index = tiers.filter(tier => reps >= Number(tier.dataset.min)).length - 1;
  const tier = tiers[index], next = tiers[index + 1];
  const count = english ? reps + (reps === 1 ? ' rep' : ' reps') : reps + '개';
  const gap = next ? Number(next.dataset.min) - reps : 0;
  document.querySelector('.current img').src = tier.querySelector('img').src;
  document.querySelector('.current b').textContent = tier.dataset.name;
  document.querySelector('output[for=reps]').textContent = count;
  slider.setAttribute('aria-valuetext', count + ', ' + tier.dataset.name);
  document.querySelector('#nextRank').textContent = next
    ? (english ? gap + (gap === 1 ? ' rep to ' : ' reps to ') + next.dataset.name : next.dataset.name + '까지 ' + gap + '개')
    : (english ? 'You reached the top rank.' : '최고 등급에 도달했어요.');
}
slider.addEventListener('input', showRank);
showRank();
