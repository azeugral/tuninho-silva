(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const solta=r=>{$$('[data-srcset]',r).forEach(s=>{s.srcset=s.dataset.srcset;s.removeAttribute('data-srcset')});$$('img[data-src]',r).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')})};
// hero: os shapes giram em sequência e cada volta traz a próxima peça
const hero=$('[data-hero]'),S=$$('.shape'),mural=$('.mural');let visivel=true;
const SERIES=[['guerreira','nebulosa','menina','iemanja','mulher'],['tigre','marilyn','sereia','perna','dragao'],['galo','cranios','olho','praia','caveira']];
const espera=ms=>new Promise(r=>setTimeout(r,ms)),ativos=()=>S.filter(s=>s.offsetParent),suf=innerWidth<=820?'-p':'';
const est=S.map(()=>({ang:0}));
const poe=(s,i,n)=>{const f=$(est[i].ang%360?'.face--a':'.face--b',s),im=new Image();im.alt='';im.width=420;im.height=1386;im.src='assets/hero/'+SERIES[n][i]+suf+'.webp';return im.decode().catch(()=>{}).then(()=>f.replaceChildren(im))};
const gira=(s,i,d)=>{const e=est[i],a=e.ang,b=a+180,c=$('.corpo',s);e.ang=b;
 if(calmo){c.style.transform='rotateY('+b+'deg)';return}
 c.animate([{transform:'translateY(0) rotateY('+a+'deg)',easing:'cubic-bezier(.5,0,.6,.6)'},{transform:'translateY(-2.2%) rotateZ(1.4deg) rotateY('+(a+92)+'deg)',offset:.42,easing:'cubic-bezier(.2,.5,.3,1)'},{transform:'translateY(.5%) rotateY('+(b+7)+'deg)',offset:.8,easing:'ease-in-out'},{transform:'translateY(0) rotateY('+b+'deg)'}],{duration:1050,delay:d,fill:'both'});
 $('.sombra',s).animate([{transform:'scaleX(1)'},{transform:'scaleX(.25)',offset:.42},{transform:'scaleX(1)',offset:.8},{transform:'scaleX(1)'}],{duration:1050,delay:d})};
(async()=>{
 const troca=async n=>{const l=ativos();await Promise.all(l.map(s=>poe(s,S.indexOf(s),n)));l.forEach((s,k)=>gira(s,S.indexOf(s),k*105))};
 await Promise.race([troca(0),espera(2500)]);hero.classList.add('pronto');if(calmo)return;
 for(let n=1;;n=(n+1)%SERIES.length){await espera(5200);while(!visivel||document.hidden)await espera(400);await troca(n)}
})();
if(calmo)mural.remove();else{mural.src='assets/hero/mural'+suf+'.mp4?v=2';mural.play().catch(()=>{})}
new IntersectionObserver(e=>{visivel=e[0].isIntersecting;if(!calmo)visivel?mural.play().catch(()=>{}):mural.pause()},{threshold:.1}).observe(hero);
// topo
const topo=$('[data-topo]'),flu=$('.flutua'),marcar=$('#marcar');
const rola=()=>{topo.classList.toggle('rolou',scrollY>30);flu.classList.toggle('ver',scrollY>innerHeight*.8&&marcar.getBoundingClientRect().top>innerHeight)};
addEventListener('scroll',rola,{passive:true});rola();
const mb=$('[data-menu]'),menu=$('#menu');
const abreMenu=v=>{menu.classList.toggle('aberto',v);mb.setAttribute('aria-expanded',v);mb.textContent=v?'Fechar':'Menu';topo.classList.toggle('rolou',v||scrollY>30)};
mb.addEventListener('click',()=>abreMenu(!menu.classList.contains('aberto')));
$$('a',menu).forEach(a=>a.addEventListener('click',()=>abreMenu(false)));
// trabalhos
const obras=$$('.obra'),mais=$('[data-mais]');let filtro='todos',todas=false;
const aplica=()=>{let n=0;obras.forEach(o=>{const ok=filtro==='todos'||o.dataset.cat===filtro;if(ok)n++;o.hidden=!ok||(!todas&&n>24)});mais.parentElement.hidden=todas||n<=24};
$$('[data-filtro]').forEach(b=>b.addEventListener('click',()=>{$$('[data-filtro]').forEach(x=>x.setAttribute('aria-pressed',x===b));filtro=b.dataset.filtro;todas=false;aplica()}));
mais.addEventListener('click',()=>{todas=true;aplica()});aplica();
let soltou=false;const grade=$('.grade'),g=()=>{if(!soltou){soltou=true;solta(grade)}};
setTimeout(g,2600);['scroll','pointerdown','keydown'].forEach(e=>addEventListener(e,g,{once:true,passive:true}));
// ampliar
const cx=$('[data-caixa]'),ci=$('[data-ci]');let i0=0,volta=null;
const vis=()=>obras.filter(o=>!o.hidden).map(o=>$('button',o));
const abre=i=>{const l=vis();i0=(i+l.length)%l.length;const b=l[i0];ci.src=b.dataset.grande;ci.alt=b.dataset.titulo;$('[data-ct]').textContent=b.dataset.titulo;$('[data-ce]').textContent=b.dataset.estilo;cx.hidden=false;document.body.style.overflow='hidden'};
const fecha=()=>{cx.hidden=true;document.body.style.overflow='';volta&&volta.focus({preventScroll:true})};
obras.forEach(o=>$('button',o).addEventListener('click',e=>{volta=e.currentTarget;abre(vis().indexOf(volta));$('[data-fechar]').focus()}));
$('[data-fechar]').addEventListener('click',fecha);$('[data-ant]').addEventListener('click',()=>abre(i0-1));$('[data-prox]').addEventListener('click',()=>abre(i0+1));
cx.addEventListener('click',e=>{if(e.target===cx)fecha()});
addEventListener('keydown',e=>{if(cx.hidden)return;if(e.key==='Escape')fecha();if(e.key==='ArrowLeft')abre(i0-1);if(e.key==='ArrowRight')abre(i0+1)});
const ideia=$('#f-ideia');
$('[data-quero]').addEventListener('click',()=>{const b=vis()[i0];ideia.value='Quero uma no estilo de "'+b.dataset.titulo+'", que vi no site. '+ideia.value.replace(/^Quero uma no estilo de "[^"]*", que vi no site\. /,'');fecha();marcar.scrollIntoView({behavior:'smooth'})});
$$('[data-marca]').forEach(b=>b.addEventListener('click',()=>{const i=$('input[value="'+b.dataset.marca+'"]');if(i)i.checked=true}));
// pedido -> WhatsApp
const f=$('#form');
f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f),nome=(d.get('nome')||'').trim(),er=$('.erro',f);
 er.hidden=!!nome;if(!nome){$('#f-nome').focus();return}
 const L=['Olá, Tuninho! Sou *'+nome+'* e quero um orçamento.'],add=(r,v)=>{v=(v||'').trim();if(v)L.push('*'+r+':* '+v)};
 add('Estilo',d.get('estilo'));add('Cobertura',d.get('cobertura'));add('Atendimento',d.get('regiao'));add('Local do corpo',d.get('local'));add('Tamanho',d.get('tamanho'));add('Disponibilidade',d.get('disp'));add('Ideia',d.get('ideia'));
 L.push('','(pedido enviado pelo site)');window.open('https://wa.me/5521983449827?text='+encodeURIComponent(L.join('\n')),'_blank','noopener')});
// entrada
if(!calmo){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ok');io.unobserve(x.target)}}),{rootMargin:'0px 0px -6% 0px'});
 $$('.cab,.cobs>li,.passos>li,.anos>li,.telas>li,.quem>*,.dados,.etapas,.form').forEach(el=>{el.classList.add('sobe');io.observe(el)})}
})();
