/* Меню на телефоне, увеличение скриншотов и призыв на консультацию после каждого теста */
(function(){
  var TG='https://t.me/omar_nebo?text=';
  // testCta(название теста, на «вы») — вернёт блок с призывом
  window.testCta=function(name,vy){
    var href=TG+encodeURIComponent('КОНСУЛЬТАЦИЯ\nПосле теста «'+name+'»');
    return '<aside class="tcta"><img src="/konsult-hero.jpg" alt="Омар Зейналов" loading="lazy"><div><p class="tcta-h">Тест показал, где болит. Дальше разберём почему</p><p>'+
      (vy?'На консультации найдём, откуда взялся ваш сценарий, и составим план, как из него выйти.':'На консультации найдём, откуда взялся твой сценарий, и составим план, как из него выйти.')+
      '</p><p><b>90 минут онлайн · 10 000 ₽</b></p><a class="tcta-b" href="'+href+'" target="_blank" rel="noopener">Записаться на консультацию</a><p class="tcta-l"><a href="/razbor">или бесплатный разбор, 15–30 минут</a><a href="/besplatno">другие тесты →</a></p></div></aside>';
  };
  var s=document.createElement('style');
  s.textContent='.tcta{overflow:hidden;border-radius:24px;background:#e8c64f;color:#1a1500;font:400 17px/1.5 Montserrat,Arial,sans-serif;margin:8px 0;width:100%}.tcta img{display:block;width:100%;height:260px;object-fit:cover;object-position:50% 25%;border-radius:0}.tcta>div{padding:24px;display:grid;gap:14px}.tcta p{margin:0;color:#1a1500}.tcta .tcta-h{font:700 28px/1.2 Oswald,"Arial Narrow",Arial,sans-serif;text-transform:uppercase}.tcta .tcta-b{display:block;text-align:center;background:#1a1500;color:#e8c64f;font-weight:700;padding:18px 20px;border-radius:99px;text-decoration:none}.tcta .tcta-l{display:grid;justify-items:center;gap:4px}.tcta .tcta-l a{color:#1a1500;padding:8px;font-weight:600}@media(min-width:620px){.tcta{display:grid;grid-template-columns:220px 1fr}.tcta img{height:100%}}';
  document.head.appendChild(s);
  if(!document.querySelector('link[href*="Oswald"]')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Oswald:wght@700&display=swap';document.head.appendChild(l)}
  document.addEventListener('DOMContentLoaded',function(){
    var h=document.querySelector('.hd'),b=h&&h.querySelector('.mb');
    if(b){var set=function(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Закрыть меню':'Открыть меню');document.body.style.overflow=o?'hidden':''};
      b.onclick=function(){set(!h.classList.contains('open'))};
      h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
      document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
      matchMedia('(min-width:901px)').addEventListener('change',function(){set(false)})}
    var d=document.querySelector('dialog.zoom');
    if(d){document.querySelectorAll('.shot').forEach(function(x){x.onclick=function(){var i=x.querySelector('img'),o=d.querySelector('img');o.src=i.src;o.alt=i.alt;d.showModal()}});d.onclick=function(e){if(e.target.tagName!=='IMG')d.close()}}
    // тесты внутри статей: призыв появляется, когда человек отметил хотя бы один пункт
    document.querySelectorAll('.test[data-results]').forEach(function(t){t.addEventListener('change',function(){
      if(t.nextElementSibling&&t.nextElementSibling.classList.contains('tcta'))return;
      var h1=document.querySelector('h1');t.insertAdjacentHTML('afterend',window.testCta(document.title.split(' — ')[0].split(' · ')[0]))})});
  });
})();
