const group = selector => {
  const items = document.querySelectorAll(selector)
  items.forEach(item => item.onclick = () => {
    items.forEach(other => other.setAttribute('aria-pressed', other === item))
    if (item.dataset.count) {
      const count = Number(item.dataset.count)
      const note = document.querySelector('.chart p')
      const n = Array.from(items).indexOf(item)+1
      document.querySelector('.stat b').textContent = count
      note.textContent = note.dataset.ko === 'ko'
        ? n === 1 ? '첫 측정에서 한 번에 32개를 했어요.' : n+'차 측정에서 첫 기록보다 '+(count-32)+'개 더 했어요.'
        : n === 1 ? 'First test. 32 push-ups in one set.' : 'Test '+n+'. '+(count-32)+' more than your first test.'
    } else items.forEach(other => document.getElementById(other.getAttribute('aria-controls')).hidden = other !== item)
  })
}
document.querySelectorAll('.plot button').forEach(b => b.style.setProperty('--y',b.style.top))
group('.plot button')
group('.switch button')
const demo = document.querySelector('.demo')
const [past,now] = demo.querySelectorAll('video')
const [a,b] = demo.querySelectorAll('b')
const button = demo.querySelector('button')
const statusText = demo.querySelector('strong')
let phase=0, playing=false
function pause(){
  playing=false
  past.pause()
  now.pause()
  button.textContent=demo.dataset.play
}
function play(){
  playing=true
  button.textContent=demo.dataset.pause
  if(!phase){
    phase=1
    a.textContent=b.textContent='31'
    statusText.textContent=demo.dataset.tie
    past.currentTime=now.currentTime=0
    past.play().catch(pause)
  }
  if(phase===1 && past.paused) past.play().catch(pause)
  now.play().catch(pause)
}
button.onclick=()=>playing?pause():play()
now.ontimeupdate=()=>{
  if(now.currentTime<2.45 || !phase)return
  a.textContent='32'
  b.textContent=phase===1?'32':'33'
  if(phase===2) statusText.textContent=demo.dataset.win
}
now.onended=()=>{
  if(phase===1){
    past.pause()
    past.currentTime=2.65
    phase=2
    now.currentTime=0
    if(playing) play()
  }else{
    phase=0
    playing=false
    button.textContent=demo.dataset.replay
  }
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const watch=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){watch.disconnect();if(!phase)play()}
  },{threshold:.45})
  watch.observe(demo)
}
