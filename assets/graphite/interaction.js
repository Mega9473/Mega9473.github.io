(()=>{
 const root=document.documentElement, q=(selector,parent=document)=>parent.querySelector(selector), list=(selector,parent=document)=>Array.from(parent.querySelectorAll(selector)),
 english=()=>root.lang==='en', edition=root.dataset.edition,
 svg=path=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
 const header=q('header'), nav=list('header nav a'), headings=nav.map(a=>q(a.hash));
 const nameplate=q('.nameplate'), lettering=q('span',nameplate);
 let pending=false;
 function update(){
   pending=false;
   const edge=header.getBoundingClientRect().bottom;
   const at=edge+Math.min(.24*innerHeight,180);
   const pastName=nameplate.getBoundingClientRect().bottom<=edge+.5;
   const title=lettering.getBoundingClientRect();
   const visibility=Math.max(0,Math.min(1,1+2*(title.top-edge)/Math.max(1,title.height)));
   let position=-1;
   headings.forEach((h,i)=>{if(h.getBoundingClientRect().top<at) position=i});
   if(scrollY+innerHeight>=root.scrollHeight-3)position=headings.length-1;
   // The large name and the navigation share the orange surface until it clears the header.
   root.toggleAttribute('data-reading',pastName);
   // Fade the large letters as the fixed bar covers them, leaving the wave intact.
   lettering.style.opacity=String(visibility);
   nav.forEach((a,i)=>{if(i===position)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 }
 function sync(){if(!pending){pending=true;requestAnimationFrame(update)}}
 addEventListener('scroll',sync,{passive:true});
 addEventListener('resize',sync);
 const layout=new ResizeObserver(sync);
 [q('main'),header,nameplate].forEach(el=>layout.observe(el));
 sync();
 const dlg=document.createElement('dialog');
 dlg.className='viewer';
 dlg.innerHTML='<button type="button" class="close">'+svg('<path d="m5 5 14 14M19 5 5 19"/>')+'</button><img class="enlarged" alt="">';
 document.body.append(dlg);
 const full=q('img',dlg),close=q('.close',dlg);
 function hide(){if(dlg.open)dlg.close()}
 close.addEventListener('click',hide);
 dlg.addEventListener('click',ev=>{if(ev.target===dlg)hide()});
 const images=list('.publication-visual img');
 for(const img of images){
   const zoom=document.createElement('button');
   zoom.type='button';zoom.className='zoom';zoom.setAttribute('aria-haspopup','dialog');
   img.before(zoom);zoom.append(img);
   zoom.insertAdjacentHTML('beforeend',svg('<path d="M14 4h6v6m-6 0 6-6M4 14v6h6m0-6-6 6"/>'));
   zoom.addEventListener('click',()=>{
     dlg.setAttribute('aria-label',img.alt);full.alt=img.alt;full.src=img.currentSrc||img.src;
     dlg.showModal();
   });
 }
 const accordion=[];
 if(edition==='b'){

   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   const forced=matchMedia('(forced-colors: active)');
   const settle=()=>accordion.forEach(a=>a.settle());
   reduce.addEventListener('change',settle);
   forced.addEventListener('change',settle);
   let width=innerWidth;
   addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;settle()}});
   new MutationObserver(settle).observe(root,{attributes:true,attributeFilter:['lang']});

   // The graphite surface spreads from the plus. The title never changes polarity.
   function wash(row,toggle,timing){
     row.dataset.wash='';
     const icon=q('svg',toggle).getBoundingClientRect();
     const bounds=row.getBoundingClientRect();
     const sheet=getComputedStyle(row,'::before');
     const x=icon.left+icon.width/2, y=icon.top+icon.height/2;
     const dx=x-bounds.left-parseFloat(sheet.left);
     const dy=y-bounds.top-row.clientTop;
     const feather=Math.min(260,Math.max(96,dx*.23));
     const end=Math.hypot(dx,Math.max(dy,bounds.bottom-y))+feather;
     row.style.setProperty('--wash-x',dx+'px');
     row.style.setProperty('--wash-y',dy+'px');
     row.style.setProperty('--feather',feather+'px');
     return row.animate([
       {'--wash-radius':-feather+'px'},
       {'--wash-radius':end+'px'}
     ],{...timing,easing:'cubic-bezier(.28,.18,.23,1)'});
   }
   const articles=list('.publication, [data-fold-papers] .coauthored-item article');
   articles.forEach((article,i)=>{
     const heading=q('h3, h4',article),meta=q('.publication-meta',article);
     const titleBox=q('.publication-text',article)||article;
     const more=document.createElement('div');
     more.className='paper-content';more.id='paper-content-'+i;
     const details=list(':scope > *',titleBox).filter(el=>el!==heading&&el!==meta);
     more.append(...details);
     const fig=q('.publication-visual',article);if(fig)more.append(fig);
     const notice=q('.publication-copyright-notice',article);if(notice)more.append(notice);
     const inner=document.createElement("div");inner.className="paper-inner";
     inner.append(...more.childNodes);more.append(inner);titleBox.append(more);
     const toggle=document.createElement('button');toggle.type='button';toggle.className='paper-toggle';
     toggle.setAttribute('aria-controls',more.id);
     toggle.innerHTML='<span></span>'+svg('<path d="M4 12h16"/><path class="vertical" d="M12 4v16"/>');
     const refresh=()=>{
       if(heading.contains(toggle))return;
       q('span',toggle).replaceChildren(...Array.from(heading.childNodes));heading.append(toggle);
     };
     const row=article.closest('.publication-item');
     const isOpen=()=>toggle.getAttribute('aria-expanded')==='true';
     let runs=[];
     function finish(){
       runs.forEach(run=>{run.onfinish=null;run.cancel()});
       runs=[];
       more.hidden=!isOpen();
       more.removeAttribute('data-folding');
       if(row)row.removeAttribute('data-wash');
       sync();
     }
     function expand(open,animate=false){
       toggle.setAttribute('aria-expanded',String(open));
       more.inert=!open;
       if(!animate||reduce.matches||!more.animate||!CSS.registerProperty||forced.matches){
         finish();
         return;
       }
       if(!runs.length){
         more.hidden=false;
         more.dataset.folding='';
         const timing={duration:row?440:300,fill:'both'};
         if(row)runs.push(wash(row,toggle,timing));
         runs.push(more.animate([
           {gridTemplateRows:'minmax(0, 0fr)',easing:'cubic-bezier(.32,.03,.21,1)'},
           {gridTemplateRows:'minmax(0, 1fr)'}
         ],timing));
         runs.push(inner.animate([
           {opacity:0,offset:0},
           {opacity:0,offset:row ? .18 : .08,easing:'ease-out'},
           {opacity:1,offset:row ? .78 : .88},
           {opacity:1,offset:1}
         ],timing));
         runs[0].onfinish=finish;
         if(!open)runs.forEach(run=>{run.currentTime=timing.duration});
       }
       // Reverse from the current frame, including a second tap mid-transition.
       runs.forEach(run=>{run.playbackRate=open?1:-1.25;run.play()});
     }
     refresh();
     expand(i===0 && article.classList.contains('publication') && !article.closest('[data-start-closed]'));
     toggle.addEventListener('click',()=>expand(!isOpen(),true));
     accordion.push({refresh,expand,article,isOpen,settle:()=>{if(runs.length)finish()}});
   });
   function reveal(){
     const id=location.hash.slice(1);if(!id)return;
     const anchor=document.getElementById(id);if(!anchor)return;
     const found=accordion.find(a=>a.article.contains(anchor));
     if(found&&!found.isOpen()){found.expand(true);requestAnimationFrame(()=>anchor.scrollIntoView({block:'start'}))}
   }
   addEventListener('hashchange',reveal);reveal();
   let printState=[];
   addEventListener('beforeprint',()=>{printState=accordion.map(a=>a.isOpen());accordion.forEach(a=>a.expand(true))});
   addEventListener('afterprint',()=>accordion.forEach((a,i)=>a.expand(printState[i])));
 }
 function refresh(){
   close.setAttribute('aria-label',english()?'Close image':'拡大表示を閉じる');
   images.forEach(img=>img.parentNode.setAttribute('aria-label',(english()?'Enlarge figure — ':'拡大表示　')+img.alt));
   accordion.forEach(a=>a.refresh());
   sync()
 }
 new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['lang']});
 refresh();
})();
