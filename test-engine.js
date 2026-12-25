/* Простой движок тестов: runTest({title,name,lead,meta,q:[[вопрос,[варианты]]],result(ans)}) */
function runTest(T){
  var app=document.getElementById('app'),i=0,ans=[],lock=false;
  function start(){app.innerHTML='<p class="mu">'+T.meta+'</p><h1>'+T.title+'</h1><p class="lead">'+T.lead+'</p><div class="wide"><button class="btn" id="go">Начать тест</button></div><p class="mu">'+T.note+'</p>';document.getElementById('go').onclick=function(){i=0;ans=[];ask()};}
  function ask(){var q=T.q[i];
    app.innerHTML='<div class="row" style="justify-content:space-between"><a class="mu" href="/besplatno" style="text-decoration:none;padding:8px 0">← все тесты</a><span class="mu">'+(i+1)+' из '+T.q.length+'</span></div><div class="bar"><i style="width:'+((i+1)/T.q.length*100)+'%"></i></div><h2 tabindex="-1" style="outline:0">'+q[0]+'</h2>'+q[1].map(function(o,k){return '<button class="opt'+(ans[i]===k?' on':'')+'" data-k="'+k+'">'+o+'</button>'}).join('')+(i?'<button class="lnk" id="bk">← назад</button>':'');
    app.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){if(lock)return;lock=true;ans[i]=+b.dataset.k;app.querySelectorAll('.opt').forEach(function(x){x.classList.toggle('on',x===b)});setTimeout(function(){lock=false;i++;if(i<T.q.length)ask();else done()},200)}});
    var bk=document.getElementById('bk');if(bk)bk.onclick=function(){if(!lock){i--;ask()}};
    app.querySelector('h2').focus({preventScroll:true});scrollTo(0,0)}
  function done(){app.innerHTML=T.result(ans)+window.testCta(T.name,T.vy)+'<button class="lnk" id="again">Пройти заново</button><p class="mu">'+T.note+'</p>';document.getElementById('again').onclick=start;scrollTo(0,0)}
  start();
}
