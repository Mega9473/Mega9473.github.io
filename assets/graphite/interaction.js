(()=>{
 const root=document.documentElement, q=(selector,parent=document)=>parent.querySelector(selector), list=(selector,parent=document)=>Array.from(parent.querySelectorAll(selector)),
 english=()=>root.lang==='en', edition=root.dataset.edition,
 svg=path=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
 const header=q('header'), nav=list('header nav a'), headings=nav.map(a=>q(a.hash));
 let pending=false;
 function update(){
   pending=false;
   const at=header.offsetHeight+Math.min(.24*innerHeight,180);
   let position=-1;
   headings.forEach((h,i)=>{if(h.getBoundingClientRect().top<at) position=i});
   if(scrollY+innerHeight>=root.scrollHeight-3)position=headings.length-1;
   nav.forEach((a,i)=>{if(i===position)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 }
 function sync(){if(!pending){pending=true;requestAnimationFrame(update)}}
 addEventListener('scroll',sync,{passive:true});
 addEventListener('resize',sync);
 new ResizeObserver(sync).observe(q('main'));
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
     titleBox.append(more);
     const toggle=document.createElement('button');toggle.type='button';toggle.className='paper-toggle';
     toggle.setAttribute('aria-controls',more.id);
     toggle.innerHTML='<span></span>'+svg('<path d="M4 12h16"/><path class="vertical" d="M12 4v16"/>');
     const refresh=()=>{
       if(heading.contains(toggle))return;
       q('span',toggle).replaceChildren(...Array.from(heading.childNodes));heading.append(toggle);
     };
     function expand(open){
       more.hidden=!open;toggle.setAttribute('aria-expanded',String(open));sync()
     }
     refresh();
     expand(i===0 && article.classList.contains('publication') && !article.closest('[data-start-closed]'));
     toggle.addEventListener('click',()=>expand(more.hidden));
     accordion.push({refresh,expand,article,more});
   });
   function reveal(){
     const id=location.hash.slice(1);if(!id)return;
     const anchor=document.getElementById(id);if(!anchor)return;
     const found=accordion.find(a=>a.article.contains(anchor));
     if(found&&found.more.hidden){found.expand(true);requestAnimationFrame(()=>anchor.scrollIntoView({block:'start'}))}
   }
   addEventListener('hashchange',reveal);reveal();
   let printState=[];
   addEventListener('beforeprint',()=>{printState=accordion.map(a=>a.more.hidden);accordion.forEach(a=>a.expand(true))});
   addEventListener('afterprint',()=>accordion.forEach((a,i)=>a.expand(!printState[i])));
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
