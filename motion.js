(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const pending = new WeakMap()
  const play = (el, frames, duration=320, delay=0) => {
    if (!el || reduce.matches || !el.animate) return
    pending.get(el)?.cancel()
    const animation = el.animate(frames, {duration, delay, fill:'backwards', easing:'cubic-bezier(.18,.76,.24,1)'})
    pending.set(el,animation)
  }
  const appear = (el,delay=0,distance=10,ms=360) =>
    play(el,[{opacity:.12,translate:'0 '+distance+'px'},{opacity:1,translate:'0 0'}],ms,delay)
  const plotIn = el => {
    el.querySelectorAll('.chart,.mplot').forEach(svg=>play(svg,
      [{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],530,60))
    el.querySelectorAll('.track i').forEach((bar,i)=>play(bar,
      [{transform:'scaleX(0)'},{transform:'scaleX(1)'}],400,35*i))
  }
  const menu = document.querySelector('#menu')
  const navBox = document.querySelector('nav')
  menu.setAttribute('aria-expanded','false')
  function dismiss(){
    navBox.classList.remove('on')
    menu.setAttribute('aria-expanded','false')
  }
  document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()})
  document.addEventListener('click',e=>{
    if(menu.contains(e.target))menu.setAttribute('aria-expanded',navBox.classList.contains('on'))
    else dismiss()
    const b=e.target.closest('button')
    if(!b)return
    if(b.closest('.choices')){
      appear(document.querySelector('#results'),0,7,250)
      plotIn(document.querySelector('#results'))
    }
    const scope=b.closest('.paper,#editions,#lab')
    if(scope && b.closest('.tabs')){
      const panel=scope.querySelector('#banknote,#shelf,#result')
      appear(panel,0,5,210)
    }
    const item=b.closest('#results article')
    if(item && b.closest('.tabs')){
      const area=item.querySelector('#strat,#hold,#pnl,#weights,#palmPlot,#curve')
      appear(area,0,4,180)
    }
  })
  document.addEventListener('toggle',e=>{
    if(e.target.matches('details[open]'))appear(e.target.querySelector('.exp,.all,pre'),0,6,240)
  },true)
  if(reduce.addEventListener) reduce.addEventListener('change',()=>{
    if(reduce.matches)document.getAnimations().forEach(a=>a.cancel())
  })
  if(!location.hash && !location.search){
    document.querySelectorAll('.bio > *').forEach((el,i)=>appear(el,i*50,12,470))
    appear(document.querySelector('.paper'),50,12,500)
    plotIn(document.querySelector('.paper'))
  }
  if('IntersectionObserver' in window){
    const reveal=new IntersectionObserver(entries=>{
      let n=0
      for(const entry of entries){
        if(!entry.isIntersecting)continue
        reveal.unobserve(entry.target)
        if(entry.boundingClientRect.top<60)continue
        appear(entry.target,(n++%3)*42,12,410)
        if(entry.target.classList.contains('card'))plotIn(entry.target)
      }
    },{threshold:.04})
    document.querySelectorAll('.heading,.choices,.card,#experience details,.book').forEach(el=>reveal.observe(el))
  }
})()
