document.documentElement.classList.add('js');
const hd=document.getElementById('hd'),links=document.getElementById('links'),burger=document.getElementById('burger');
document.getElementById('y').textContent=new Date().getFullYear();
const onScroll=()=>hd.classList.toggle('scrolled',window.scrollY>10);
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
const items=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
  const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  items.forEach((el,i)=>{el.style.transitionDelay=((i%3)*80)+'ms';io.observe(el)});
}else{items.forEach(el=>el.classList.add('in'))}
