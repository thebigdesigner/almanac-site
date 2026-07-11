// mobile menu
var mb=document.getElementById('menuBtn'), mn=document.getElementById('mnav');
if(mb&&mn) mb.addEventListener('click',function(){ mn.classList.toggle('open'); });

// testimonials carousel
var slides=[].slice.call(document.querySelectorAll('.slide')), i=0;
if(slides.length){
  function go(n){ slides[i].classList.remove('active'); i=(n+slides.length)%slides.length; slides[i].classList.add('active'); }
  var nx=document.getElementById('next'), pv=document.getElementById('prev');
  if(nx) nx.addEventListener('click',function(){ go(i+1); });
  if(pv) pv.addEventListener('click',function(){ go(i-1); });
  var tAuto=setInterval(function(){ go(i+1); },7000);
  var st=document.getElementById('tstage');
  if(st) st.addEventListener('pointerdown',function(){ clearInterval(tAuto); });
}

// faq accordion
document.querySelectorAll('.q button').forEach(function(b){
  b.addEventListener('click',function(){
    var q=b.parentElement, a=q.querySelector('.a'), o=q.classList.toggle('open');
    b.setAttribute('aria-expanded', o?'true':'false');
    a.style.maxHeight = o ? a.scrollHeight+'px' : 0;
  });
});

// demo form
var df=document.getElementById('demoForm');
if(df) df.addEventListener('submit',function(e){
  e.preventDefault();
  var n=document.getElementById('name').value.trim();
  var c=document.getElementById('charity').value.trim();
  var em=document.getElementById('email').value.trim();
  var inc=document.getElementById('income').value;
  if(!n||!c||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)||!inc){ if(df.reportValidity) df.reportValidity(); return; }
  // TODO: connect to your inbox — a Formspree endpoint or a /api function.
  df.style.display='none';
  document.getElementById('successMsg').textContent='Thanks '+n.split(' ')[0]+" — we've got your details for "+c+" and we'll be in touch within one working day.";
  document.getElementById('formSuccess').classList.add('show');
  document.getElementById('formSuccess').scrollIntoView({behavior:'smooth',block:'center'});
});

// newsletter
var nf=document.getElementById('newsForm');
if(nf) nf.addEventListener('submit',function(e){
  e.preventDefault();
  var v=document.getElementById('newsEmail').value.trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){ document.getElementById('newsEmail').focus(); return; }
  document.getElementById('newsEmail').value='';
  document.getElementById('newsOk').hidden=false;
});

// reveal on scroll
var io=new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }); },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

// count-up animation for the stats strip (runs once, when scrolled into view)
(function(){
  var nums=[].slice.call(document.querySelectorAll('.stat .n[data-count]'));
  if(!nums.length) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function render(el, val){
    var suffix = el.getAttribute('data-suffix');
    el.innerHTML = val + (suffix ? '<span>' + suffix + '</span>' : '');
  }
  function run(el){
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduce) { render(el, target); return; }
    var dur = 1400, start = null;
    function step(ts){
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);           // ease-out cubic
      render(el, Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (!('IntersectionObserver' in window)) { nums.forEach(function(el){ render(el, parseInt(el.getAttribute('data-count'),10)||0); }); return; }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.5 });
  nums.forEach(function(el){ io.observe(el); });
})();
