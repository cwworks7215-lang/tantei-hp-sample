(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var q=new URLSearchParams(location.search);
  // ヒーローのコピーを行に分ける
  var hc=d.querySelector('.hero-copy');
  if(hc){hc.innerHTML=hc.innerHTML.split(/<br\s*\/?>/i).map(function(t,i){return '<span class="ln" style="--i:'+i+'">'+t.trim()+'</span>'}).join('<br>');}
  // スクロール出現
  var sel='.sec .h2,.sec .h3,.sec .num,.sec .reason-no,.sec figure,.dk,.reason,.voice,.biz,.flow li,.price,.svc,.bike-facts div,.bike-list li,.msg-cols > div,.lead,.greet-lead,.faq,.cmp-t,.shot-title,.c-tel,.c-line,.c-form';
  var els=[].slice.call(d.querySelectorAll(sel)).filter(function(e){return !e.closest('.hero')&&!e.parentElement.closest('.rv-g')});
  var seen=[];
  els.forEach(function(e){ if(seen.some(function(s){return s.contains(e)}))return; seen.push(e); });
  if(!reduce&&'IntersectionObserver' in window){
    seen.forEach(function(e){e.classList.add('rv')});
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.01});
    seen.forEach(function(e){io.observe(e)});
  }
  // 数字のカウントアップ(事実の数字のみ)
  var cus=d.querySelectorAll('.cu');
  if(!reduce&&'IntersectionObserver' in window){
    var io2=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;io2.unobserve(en.target);
      var el=en.target,to=+el.dataset.to,t0=null;
      function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)}
      el.textContent='0';requestAnimationFrame(f);})},{threshold:.6});
    [].forEach.call(cus,function(c){io2.observe(c)});
  }
  // 固定帯
  var ff=d.querySelector('.fixed-footer');
  if(ff&&!reduce){
    var upd=function(){ff.classList.toggle('ff-off',window.scrollY<60)};
    upd();addEventListener('scroll',upd,{passive:true});
  }
  // 比較スライダー
  [].forEach.call(d.querySelectorAll('.cs'),function(cs){
    var inp=cs.querySelector('input'),touched=false;
    function set(p){p=Math.max(0,Math.min(100,p));cs.style.setProperty('--p',p+'%');inp.value=Math.round(p);cs.classList.toggle('cs-noL',p<22);cs.classList.toggle('cs-noR',p>78)}
    function fromX(x){var r=cs.getBoundingClientRect();set((x-r.left)/r.width*100)}
    var drag=false;
    cs.addEventListener('pointerdown',function(e){touched=true;drag=true;try{cs.setPointerCapture(e.pointerId)}catch(_){}fromX(e.clientX)});
    cs.addEventListener('pointermove',function(e){if(drag)fromX(e.clientX)});
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){cs.addEventListener(n,function(){drag=false})});
    inp.addEventListener('input',function(){touched=true;set(+inp.value)});
    if(q.has('cs')){touched=true;set(+q.get('cs'));return}
    if(reduce||!('IntersectionObserver' in window))return;
    var io3=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;io3.disconnect();
      // 50→82→18→50 を一往復
      var keys=[[0,50],[.35,82],[.75,18],[1,50]],dur=2600,t0=null;
      setTimeout(function(){requestAnimationFrame(function step(t){if(touched)return;if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur),i=1;while(keys[i][0]<k)i++;
        var a=keys[i-1],b=keys[i],u=(k-a[0])/(b[0]-a[0]);u=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;set(a[1]+(b[1]-a[1])*u);if(k<1)requestAnimationFrame(step)})},500);
    },{threshold:.6});
    io3.observe(cs);
  });
})();
