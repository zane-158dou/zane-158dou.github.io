// Navigation and restoring deep links
const menu=$('#menu'), navigation=$('nav')
function setMenu(show){
 navigation.classList.toggle('on',show)
 menu.setAttribute('aria-expanded',String(show))
 menu.textContent=show?'×':'☰'
}
menu.onclick=()=>setMenu(!navigation.classList.contains('on'))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&navigation.classList.contains('on')){setMenu(false);menu.focus()}
})
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))setMenu(false)})
function restore(initial=false){
 const u=new URL(location.href)
 const p=u.searchParams
 const role=p.get('track')
 const id=u.hash.slice(1)
 const key=p.get('project')
 if(roleIds.includes(role)&&track!==role){track=role;shelf()}
 const n=modules.findIndex(m=>m[0]===p.get('course'))
 if(n!==courseIndex)choose(n)
 const c=Math.max(0,checkNames.indexOf(p.get('check')))
 if(initial||test!==c)lab(c)
 const expLink=exp.find(r=>r[0]===key)
 if(expLink)document.getElementById(key).open=true
 if(initial){
   const target=expLink?expLink[0]:id==='work-detail'?'experience':id||(role&&!key?'editions':'')
   if(target)document.getElementById(target)?.scrollIntoView({behavior:'instant'})
 }
 if(key&&!expLink)showStudy(key)
 else if(dialog.open){
   dialog.close()
   const trigger=returnControl
   requestAnimationFrame(()=>{
     if(!dialog.open&&trigger?.isConnected)trigger.focus({preventScroll:true})
   })
 }
 $$('.back-study').forEach(b=>b.remove())
 if(history.state?.origin)addReturn(id==='lab'?'check':'course')
}
restore(true)
window.addEventListener('popstate',()=>restore())
const sections=nav.map(id=>document.getElementById(id))
const navItems=$$('nav a')
let active=-2
function current(){
 const index=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3?nav.length-1:
 sections.findLastIndex(el=>el.getBoundingClientRect().top<=120)
 if(index===active)return
 active=index
 navItems.forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
current()
window.addEventListener('scroll',current,{passive:true})
window.addEventListener('resize',current)
