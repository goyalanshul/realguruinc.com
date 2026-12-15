(() => {
  const section = document.querySelector('.collection');
  const deck = section.querySelector('.deck');
  const slides = [...deck.children];
  const cities = section.querySelector('.cities');
  const controls = section.querySelector('.controls');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let start, swiped = false;
  let index = 0;
  function show(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach((slide,i) => {
      slide.inert = i !== index;
      slide.dataset.position = ['front','right','left'][(i-index+3)%3];
    });
    [...cities.children].forEach((btn,i) => btn.setAttribute('aria-pressed',String(i === Number(index===1))));
    controls.querySelector('.count').textContent = '0'+(index+1);
    controls.style.setProperty('--step', index);
    section.querySelector('.sr').textContent = (index+1)+' of 3. '+slides[index].querySelector('img').alt;
  }
  cities.hidden = controls.hidden = false;
  cities.firstElementChild.onclick = () => show(0);
  cities.lastElementChild.onclick = () => show(1);
  controls.firstElementChild.onclick = () => show(index-1);
  controls.lastElementChild.onclick = () => show(index+1);
  section.addEventListener('keydown', e => {
    if(!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const onSlide = deck.contains(e.target);
    show(index+(e.key==='ArrowRight'?1:-1));
    if(onSlide) slides[index].querySelector('a').focus({preventScroll:true});
  });
  // A native link drag cancels the pointer sequence before the swipe finishes.
  deck.addEventListener('dragstart', event => event.preventDefault());
  deck.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button) return;
    swiped = false;
    start = [e.clientX, e.clientY];
  });
  deck.addEventListener('pointercancel', () => start=null);
  window.addEventListener('pointerup', e => {
    if(!start || !e.isPrimary) return;
    const dx=e.clientX-start[0], dy=e.clientY-start[1];
    start=null;
    if(Math.abs(dx)>36 && Math.abs(dx)>Math.abs(dy)*1.3) {
      swiped = true;
      show(index+(dx<0?1:-1));
    }
  });
  deck.addEventListener('click',e=>{
    if (e.detail && swiped) e.preventDefault();
  },true);
  for(const area of [deck,...document.querySelectorAll('.project-card[data-category="commercial"]')]) {
    let frame;
    function reset(){
      cancelAnimationFrame(frame);
      area.style.removeProperty('--rx');
      area.style.removeProperty('--ry');
    }
    area.addEventListener('pointermove', e=>{
      if(reduce.matches || e.pointerType!=='mouse' || e.buttons) return;
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const r=area.getBoundingClientRect();
        area.style.setProperty('--ry', ((e.clientX-r.left)/r.width-.5)*8+'deg');
        area.style.setProperty('--rx', (.5-(e.clientY-r.top)/r.height)*6+'deg');
      });
    });
    area.addEventListener('pointerleave',reset);
    area.addEventListener('focusin',reset);
    reduce.addEventListener('change',reset);
  }
  const field=document.querySelector('#cf-project'), chosen=document.querySelector('#chosen');
  function confirmProject(){
    chosen.textContent=field.selectedOptions[0].textContent;
    chosen.hidden = false;
  }
  field.addEventListener('change',confirmProject);
  document.querySelectorAll('[data-enquiry-project]').forEach(a=>a.addEventListener('click',confirmProject));
  window.addEventListener('pageshow', confirmProject);
  confirmProject();
})();
