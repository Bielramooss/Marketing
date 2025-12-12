// controls modal calc, nav active link, page transition, and year
document.addEventListener('DOMContentLoaded', function(){

  // set footer year
  var y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();

  // mark active nav link
  (function markActive(){
    var links = document.querySelectorAll('.navbar .nav-link');
    var file = window.location.pathname.split('/').pop();
    if(!file) file = 'index.html';
    links.forEach(function(a){
      var href = a.getAttribute('href') || '';
      if(href === file || (href === 'index.html' && file === 'index.html')) a.classList.add('active');
    });
  })();

  // modal populate
  document.querySelectorAll('[data-bs-toggle="modal"]').forEach(function(btn){
    btn.addEventListener('click', function(e){
      var plan = e.currentTarget.getAttribute('data-plan') || '';
      setTimeout(function(){
        var modal = document.getElementById('calcModal');
        if(!modal) return;
        var pn = modal.querySelector('#planName');
        var extra = modal.querySelector('#extraCount');
        var total = modal.querySelector('#totalCost');
        if(pn) pn.value = (plan==='pro') ? 'PRO' : (plan==='intermediario' ? 'Intermediário' : 'Básico');
        if(extra) extra.value = 0;
        if(total) total.value = 'R$ 0';
      }, 40);
    });
  });

  // calculate
  var calcBtn = document.getElementById('calcBtn');
  if(calcBtn){
    calcBtn.addEventListener('click', function(){
      var count = Number(document.getElementById('extraCount').value) || 0;
      var total = count * 30;
      document.getElementById('totalCost').value = 'R$ ' + total.toLocaleString('pt-BR');
    });
  }

  // page transition: intercept internal links to animate
  document.querySelectorAll('a[href$=".html"]').forEach(function(a){
    if(a.target && a.target === '_blank') return;
    a.addEventListener('click', function(e){
      var href = a.getAttribute('href');
      // allow if anchor on same page
      if(href.startsWith('#')) return;
      e.preventDefault();
      document.documentElement.classList.add('site-fade-out');
      setTimeout(function(){ window.location.href = href; }, 260);
    });
  });

  // fade-in on load
  document.documentElement.classList.add('site-fade-in');
  setTimeout(function(){ document.documentElement.classList.remove('site-fade-in'); }, 380);

});
