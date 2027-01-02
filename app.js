(() => {
'use strict';
const store = window.STORE;
const products = store.products;
const $ = id => document.getElementById(id);
const byId = id => products.find(p => p.id === id);
const money = n => Number.isFinite(n) ? 'LKR ' + n.toLocaleString('en-LK') : 'Ask for price';
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const save = (key, value) => { try {localStorage.setItem(key,JSON.stringify(value));} catch {} };
const sizes = store.sizes;
const productDialog = $('productDialog'), bagDialog = $('bagDialog'), checkoutDialog = $('checkoutDialog');
let wish = new Set((Array.isArray(read('cbm-wish-v3',[]))?read('cbm-wish-v3',[]):[]).filter(id=>byId(id)));
let rawBag=read('cbm-bag-v3',[]);
let bag=(Array.isArray(rawBag)?rawBag:[]).filter(x=>x && byId(x.id) && Number.isFinite(byId(x.id).price) && sizes.includes(x.size) && Number.isInteger(x.qty) && x.qty>0).map(x=>({...x,qty:Math.min(x.qty,99)}));
let filter='All', onlyWish=false, current=null, chosenSize=sizes.includes('M')?'M':sizes[0];
let toastTimer;
function toast(message){const t=$('toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3000);}
function openDialog(dialog){if (!dialog.open) dialog.showModal();document.body.style.overflow='hidden';}
function closeDialog(dialog){if(dialog.open)dialog.close();}
for(const dialog of [productDialog,bagDialog,checkoutDialog]){
 dialog.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeDialog(dialog);else if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(dialog);}});
 dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.style.overflow='';if(dialog===productDialog)stopSpin();});
}
const menu=$('menuButton'), nav=$('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
function whatsapp(text){const number=String(store.whatsapp).replace(/\D/g,'');if(!number){toast('Store WhatsApp is not configured.');return;}window.open('https://wa.me/'+number+'?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');}
const heroItems=[byId(store.featuredId),...products.filter(p=>p.id!==store.featuredId)].filter(Boolean);
if(!heroItems.length&&products.length)heroItems.push(products[0]);
let heroIndex=0;
function setHero(index){
 heroIndex=index; const p=heroItems[index];if(!p)return;
 const image=$('heroDress');image.src=p.image;image.alt=p.name;
 image.classList.toggle('garment-mask',!!p.mask);image.style.maskImage=p.mask?'url("'+p.mask+'")':'none';const back=$('heroDressBack');back.hidden=!p.back;if(p.back)back.src=p.back;else back.removeAttribute('src');$('heroRotator').classList.toggle('dual-turn',!!p.back);$('heroRotator').classList.toggle('single-turn',!p.back);
 $('heroName').textContent=p.name;
 $('heroPages').innerHTML=heroItems.map((x,i)=>'<button class="'+(i===index?'active':'')+'" data-slide="'+i+'" aria-label="Show '+esc(x.name)+'" aria-pressed="'+(i===index)+'"></button>').join('');
}
$('heroPages').addEventListener('click',e=>{const button=e.target.closest('[data-slide]');if(button)setHero(Number(button.dataset.slide));});
$('heroView').addEventListener('click',()=>heroItems[heroIndex]&&openProduct(heroItems[heroIndex].id,true));
$('heroDetails').addEventListener('click',()=>heroItems[heroIndex]&&openProduct(heroItems[heroIndex].id));

for(let i=0;i<15;i++){const b=document.createElement('i');b.className='particle';b.textContent=i%3===0?'✦':'·';b.style.cssText='--x:'+((i*47+9)%94)+'%;--y:'+((i*31+5)%81)+'%;--s:'+(i%3===0?15:29)+'px;--duration:'+(4+i%5)+'s;--delay:-'+(i*.47)+'s';$('particles').append(b);}
function setWishlist(id){if(wish.has(id)){wish.delete(id);toast('Removed from wishlist');}else{wish.add(id);toast('Saved to wishlist');}save('cbm-wish-v3',[...wish]);renderProducts();if(current)updateDetailWish();}
function updateDetailWish(){const active=wish.has(current.id);$('detailWish').textContent=active?'♥ Remove from wishlist':'♡ Save to wishlist';$('detailWish').setAttribute('aria-pressed',String(active));}
function renderProducts(){
 const query=$('search').value.trim().toLowerCase();
 let list=products.filter(p=>(filter==='All'||(filter==='New'?p.new:p.category===filter))&&(!onlyWish||wish.has(p.id))&&(p.name+' '+p.category).toLowerCase().includes(query));
 const sort=$('sort').value;if(sort!=='default')list.sort((a,b)=>{if(!Number.isFinite(a.price))return Number.isFinite(b.price)?1:0;if(!Number.isFinite(b.price))return -1;return sort==='low'?a.price-b.price:b.price-a.price;});
 $('wishCount').textContent=wish.size;
 $('wishlistButton').setAttribute('aria-pressed',String(onlyWish));
 $('clearWishlist').hidden=!onlyWish;
 $('resultCount').textContent=(onlyWish?'Wishlist · ':'')+list.length+' '+(list.length===1?'style':'styles');
 $('products').innerHTML=list.length?list.map((p,i)=>'<article class="product-card" style="animation-delay:'+Math.min(i,5)*.045+'s"><div class="product-img-wrap"><button class="product-media '+(p.back||p.cutout?'cutout':'')+'" data-open="'+esc(p.id)+'" aria-label="View '+esc(p.name)+'"><span class="catalog-float"><span class="catalog-rotator '+(p.back?'dual-turn':'single-turn')+'" style="--turn-delay:-'+(i*1.23)+'s"><img class="turn-face front-face" src="'+esc(p.image)+'" alt="'+esc(p.name)+'" loading="lazy">'+(p.back?'<img class="turn-face back-face" src="'+esc(p.back)+'" alt="" aria-hidden="true" loading="lazy">':'')+'</span></span>'+(p.back?'<span class="media-note">FRONT / BACK</span>':p.cutout?'<span class="media-note">3D LOOK</span>':'')+'</button>'+(p.new?'<span class="new-tag">NEW</span>':'')+'<button class="wish-btn '+(wish.has(p.id)?'active':'')+'" aria-label="'+(wish.has(p.id)?'Remove from':'Add to')+' wishlist: '+esc(p.name)+'" aria-pressed="'+wish.has(p.id)+'" data-wish="'+esc(p.id)+'">'+(wish.has(p.id)?'♥':'♡')+'</button></div><div class="product-info"><h3>'+esc(p.name)+'</h3><p class="price">'+money(p.price)+'</p><button class="btn secondary" data-open="'+esc(p.id)+'">View 3D look <span>↗</span></button></div></article>').join(''):'<div class="no-results">'+(onlyWish?'No matching saved frocks.':'No frocks match your filters.')+'<br><button class="plain" id="resetFilters">Browse all frocks</button></div>';
}
function resetFilters(){filter='All';onlyWish=false;$('search').value='';$('sort').value='default';document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter==='All'));renderProducts();}
$('filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderProducts();});
$('products').addEventListener('click',e=>{const w=e.target.closest('[data-wish]'),p=e.target.closest('[data-open]');if(w)setWishlist(w.dataset.wish);else if(p)openProduct(p.dataset.open);else if(e.target.id==='resetFilters')resetFilters();});
$('search').addEventListener('input',renderProducts);$('sort').addEventListener('change',renderProducts);
$('wishlistButton').addEventListener('click',()=>{resetFilters();onlyWish=true;renderProducts();$('shop').scrollIntoView({behavior:'smooth'});});
$('clearWishlist').addEventListener('click',resetFilters);
// 3D-style viewer: uses actual supplied front/back photographs (not a 3D mesh).
let angle=0, spinFrame=0, previousTime=0, drag=null, lastFace='', resumeTimer=0, spinPhase=0;
function applyAngle(next){
 if(!current)return;
 angle=current.back?((next%360)+360)%360:Math.max(-27,Math.min(27,next));
 const image=$('viewImage');
 const isBack=!!current.back&&angle>90&&angle<270;
 const face=isBack?'back':'front';
 if(lastFace!==face){image.src=isBack?current.back:current.image;image.alt=current.name+' — '+face+' view';lastFace=face;}
 const turned=isBack?angle-180:(angle>270?angle-360:angle);
 image.style.transform='perspective(950px) rotateY('+turned+'deg) scale('+(1-Math.abs(Math.sin(turned*Math.PI/180))*.055)+')';
 $('frontView').classList.toggle('active',!isBack);$('backView').classList.toggle('active',isBack);
}
function stopSpin(){if(spinFrame)cancelAnimationFrame(spinFrame);spinFrame=0;previousTime=0;clearTimeout(resumeTimer);resumeTimer=0;}
function startSpin(){
 if(spinFrame||!current||!productDialog.open||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 if(!current.back)spinPhase=Math.asin(Math.max(-1,Math.min(1,angle/24)))*780;
 function step(time){if(!productDialog.open){stopSpin();return;}const dt=previousTime?Math.min(45,time-previousTime):0;previousTime=time;spinPhase+=dt;applyAngle(current.back?angle+dt*.026:Math.sin(spinPhase/780)*24);spinFrame=requestAnimationFrame(step);}
 spinFrame=requestAnimationFrame(step);
}
function resumeSpin(delay=2300){clearTimeout(resumeTimer);resumeTimer=setTimeout(()=>{if(productDialog.open)startSpin();},delay);}
function openProduct(id,auto=true){
 const p=byId(id);if(!p)return;stopSpin();current=p;chosenSize=sizes.includes('M')?'M':sizes[0];lastFace='';angle=0;spinPhase=0;
 $('detailName').textContent=p.name;$('detailPrice').textContent=money(p.price);$('detailDescription').textContent=p.description??'';
 $('backView').hidden=!p.back;
 $('viewHint').textContent=p.back?'ස්වයංක්‍රීය front / back rotation · Drag කරලා හරවන්න':p.cutout?'Floating photo tilt · Drag කරලා හරවන්න':'Drag karala harawanna · Single photo tilt preview';
 $('detailTry').hidden=!(p.mask||p.tryOn);
 $('addBag').innerHTML=Number.isFinite(p.price)?'Add to bag <span>＋</span>':'Ask price on WhatsApp <span>↗</span>';
 renderSizes();updateDetailWish();applyAngle(0);if(p.back){const preload=new Image();preload.src=p.back;}openDialog(productDialog);startSpin();
}
function renderSizes(){$('sizes').innerHTML=sizes.map(s=>'<button class="'+(s===chosenSize?'active':'')+'" data-size="'+esc(s)+'" aria-pressed="'+(s===chosenSize)+'">'+esc(s)+'</button>').join('');}
$('sizes').addEventListener('click',e=>{const b=e.target.closest('[data-size]');if(b){chosenSize=b.dataset.size;renderSizes();}});
$('frontView').addEventListener('click',()=>{stopSpin();applyAngle(0);resumeSpin(2800);});
$('backView').addEventListener('click',()=>{stopSpin();applyAngle(180);resumeSpin(2800);});

const stage=$('viewStage');
stage.addEventListener('pointerdown',e=>{if(e.button!==0)return;stopSpin();drag={id:e.pointerId,x:e.clientX,angle};stage.setPointerCapture(e.pointerId);});
stage.addEventListener('pointermove',e=>{if(drag?.id===e.pointerId)applyAngle(drag.angle+(e.clientX-drag.x)*.65);});
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>stage.addEventListener(ev,()=>{if(drag){drag=null;resumeSpin();}}));
stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();stopSpin();applyAngle(e.key==='Home'?0:e.key==='End'&&current.back?180:angle+(e.key==='ArrowLeft'?-20:20));resumeSpin();}});
$('detailWish').addEventListener('click',()=>current&&setWishlist(current.id));
$('addBag').addEventListener('click',()=>{
 if(!current)return;
 if(!Number.isFinite(current.price)){whatsapp('Hello Craft By Meesha! I would like to ask about the price and availability of '+current.name+' (size '+chosenSize+').');return;}
 const row=bag.find(x=>x.id===current.id&&x.size===chosenSize);
 if(row)row.qty=Math.min(99,row.qty+1);else bag.push({id:current.id,size:chosenSize,qty:1});
 const name=current.name;updateBag();closeDialog(productDialog);toast(name+' added to bag');openDialog(bagDialog);
});
$('detailTry').addEventListener('click',()=>{if(current&&(current.mask||current.tryOn)){setTry(current.id);closeDialog(productDialog);$('tryon').scrollIntoView({behavior:'smooth'});}});
function total(){return bag.reduce((sum,x)=>sum+byId(x.id).price*x.qty,0);}
function updateBag(){
 save('cbm-bag-v3',bag);$('bagCount').textContent=bag.reduce((sum,x)=>sum+x.qty,0);$('bagTotal').textContent=money(total());$('checkoutButton').disabled=!bag.length;
 $('bagItems').innerHTML=bag.length?bag.map((x,i)=>{const p=byId(x.id);return '<article class="bag-item"><img src="'+esc(p.image)+'" alt=""><div><h3>'+esc(p.name)+'</h3><p>Size '+esc(x.size)+' · '+money(p.price)+'</p><strong>'+money(p.price*x.qty)+'</strong><div class="quantity"><button data-row="'+i+'" data-change="-1" aria-label="Decrease quantity">−</button><span>'+x.qty+'</span><button data-row="'+i+'" data-change="1" aria-label="Increase quantity">+</button><button class="remove" data-row="'+i+'" data-change="remove">Remove</button></div></div></article>';}).join(''):'<div class="no-results">Your bag is empty.<br>Find a frock you love in our collection.</div>';
}
$('bagItems').addEventListener('click',e=>{const b=e.target.closest('[data-change]');if(!b)return;const index=Number(b.dataset.row);if(!bag[index])return;if(b.dataset.change==='remove')bag.splice(index,1);else{bag[index].qty=Math.min(99,bag[index].qty+Number(b.dataset.change));if(bag[index].qty<=0)bag.splice(index,1);}updateBag();});
$('bagButton').addEventListener('click',()=>openDialog(bagDialog));
$('checkoutButton').addEventListener('click',()=>{if(!bag.length)return;$('checkoutSummary').innerHTML=bag.map(x=>'<p>'+esc(byId(x.id).name)+' · '+esc(x.size)+' × '+x.qty+' — '+money(byId(x.id).price*x.qty)+'</p>').join('')+'<strong>Subtotal: '+money(total())+'</strong>';closeDialog(bagDialog);openDialog(checkoutDialog);});
$('checkoutForm').addEventListener('submit',e=>{e.preventDefault();if(!bag.length){closeDialog(checkoutDialog);return;}const f=new FormData(e.target);const rows=bag.map(x=>byId(x.id).name+' | Size '+x.size+' | Qty '+x.qty+' | '+money(byId(x.id).price*x.qty));const msg=['NEW COD ORDER — CRAFT BY MEESHA','',...rows,'','Subtotal: '+money(total()),'Delivery fee: please confirm','Payment: Cash on Delivery','','Name: '+f.get('name'),'Phone: '+f.get('phone'),'Address: '+f.get('address'),'District: '+f.get('district'),'Note: '+(f.get('note')||'None')].join('\n');whatsapp(msg);closeDialog(checkoutDialog);e.target.reset();toast('Review and press Send in WhatsApp. Your bag is kept until you remove the items.');});
// On-device pose alignment for the garment layer only. No photo is sent to a server.
// Fixed MediaPipe release is downloaded when first used. No keys/accounts/backend.
const tryProducts=products.filter(p=>p.mask||p.tryOn);
const photoStage=$('photoStage'),overlay=$('garmentOverlay'),photoImage=$('photoImage');
let tryId=tryProducts.find(p=>p.id===store.featuredId)?.id||tryProducts[0]?.id;
let photoURL='',photoSize=null,pose=null,manualShoulders=null,photoGeneration=0,fitGeneration=0;
let offset={x:0,y:0},markMode=0,markFirst=null,overlayDrag=null,modelPromise=null;
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
const profiles={
 'blue-milkmaid':{span:.29,y:.075,waist:.30,ratio:980/760},
 'olive-princess':{span:.37,y:.055,waist:.30,ratio:980/760},
 'long-sleeve':{span:.28,y:.06,waist:.30,ratio:980/760},
 'stripe-summer':{span:.38,y:.06,waist:.37,ratio:980/760},
 'scarlet-grace':{span:.40,y:.065,waist:.37,ratio:980/760},
 'blush-princess':{span:.48,y:.075,waist:.27,ratio:980/760},
 'layered-mini':{span:.36,y:.11,waist:null,ratio:980/760},
 'mermaid':{span:.36,y:.06,waist:.33,ratio:980/760},
 'midi-pink':{span:.29,y:.06,waist:.36,ratio:980/760},
 'royal-ruby':{span:.43,y:.065,waist:.31,ratio:1439/1093}
};
function status(message,badge){$('tryStatus').textContent=message;if(badge)$('fitBadge').textContent=badge;}
function imageFrame(){
 const w=photoStage.clientWidth,h=photoStage.clientHeight;
 if(!photoSize||!w||!h)return {x:0,y:0,w,h};
 const factor=Math.min(w/photoSize.w,h/photoSize.h), iw=photoSize.w*factor,ih=photoSize.h*factor;
 return {x:(w-iw)/2,y:(h-ih)/2,w:iw,h:ih};
}
function pointInFrame(pt,fr){return{x:fr.x+pt.x*fr.w,y:fr.y+pt.y*fr.h};}
function fitGeometry(fr,p){
 const g=profiles[p.id]||{span:.35,y:.07,waist:.32,ratio:1.29};
 // The fallback is labelled as approximate. For real pose results these are image positions, not sizing advice.
 let cx=fr.x+fr.w*.5,cy=fr.y+fr.h*.225;
 let shoulder=Math.min(fr.w*.37,fr.h*.18),rotation=0,hipDistance=0;
 const points=manualShoulders||pose?.shoulders;
 if(points){
  const [a,b]=points.map(q=>pointInFrame(q,fr)).sort((l,r)=>l.x-r.x);
  cx=(a.x+b.x)/2;cy=(a.y+b.y)/2;
  shoulder=Math.hypot(b.x-a.x,b.y-a.y);
  rotation=clamp(Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI,-35,35);
  if(!manualShoulders&&pose?.hips){
   const [h1,h2]=pose.hips.map(q=>pointInFrame(q,fr));
   hipDistance=Math.hypot((h1.x+h2.x)/2-cx,(h1.y+h2.y)/2-cy);
  }
 }
 const w=clamp(shoulder/g.span,fr.w*.10,fr.w*1.7);
 let h=w*g.ratio;
 if(hipDistance&&g.waist)h=clamp(hipDistance*.72/(g.waist-g.y),h*.78,h*1.20);
 return {cx,cy,w,h,rotation,anchor:g.y};
}
function updateOverlay(){
 const s=Number($('scale').value)/100,w=Number($('width').value)/100,l=Number($('length').value)/100,t=Number($('tilt').value);
 $('scaleValue').textContent=Math.round(s*100)+'%';$('widthValue').textContent=Math.round(w*100)+'%';$('lengthValue').textContent=Math.round(l*100)+'%';$('tiltValue').textContent=t+'°';
 $('demoDress').style.setProperty('--try-transform','rotate('+t+'deg) scale('+s*w+','+s*l+')');
 if(!photoURL||!byId(tryId))return;
 const fr=imageFrame(),g=fitGeometry(fr,byId(tryId));if(!fr.w||!fr.h)return;
 overlay.style.left=(g.cx+offset.x*fr.w)+'px';overlay.style.top=(g.cy+offset.y*fr.h)+'px';
 overlay.style.width=g.w+'px';overlay.style.height=g.h+'px';
 overlay.style.transformOrigin='50% '+(g.anchor*100)+'%';
 overlay.style.transform='translate(-50%, -'+(g.anchor*100)+'%) rotate('+(g.rotation+t)+'deg) scale('+(s*w)+','+(s*l)+')';
}
function resetFineTune(){
 offset={x:0,y:0};['scale','width','length'].forEach(id=>$(id).value=100);$('tilt').value=0;updateOverlay();
}
function cancelMark(){markMode=0;markFirst=null;$('markDot').hidden=true;photoStage.style.cursor='';photoStage.classList.remove('marking');}
function setTry(id){
 const p=byId(id);if(!p||!(p.mask||p.tryOn))return;tryId=id;
 $('demoDress').src=p.image;$('demoDress').alt=p.name;overlay.style.backgroundImage='url("'+p.image+'")';overlay.style.maskImage=p.mask?'url("'+p.mask+'")':'none';
 $('chosenTryName').textContent=p.name;$('chosenTryPrice').textContent=money(p.price);
 if(!$('tryOptions').children.length)$('tryOptions').innerHTML=tryProducts.map(x=>'<button class="try-option" data-try="'+esc(x.id)+'"><img src="'+esc(x.image)+'" alt="">'+esc(x.name)+'</button>').join('');
 $('tryOptions').querySelectorAll('[data-try]').forEach(b=>{const selected=b.dataset.try===id;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));if(selected&&$('tryOptions').scrollWidth>$('tryOptions').clientWidth){const list=$('tryOptions');list.scrollLeft+=b.getBoundingClientRect().left-list.getBoundingClientRect().left-(list.clientWidth-b.clientWidth)/2;}});
 resetFineTune();
}
function loadPoseModel(){
 if(!modelPromise){
  modelPromise=(async()=>{
   const root='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21';
   const {FilesetResolver,PoseLandmarker}=await import(root+'/+esm');
   const files=await FilesetResolver.forVisionTasks(root+'/wasm');
   return PoseLandmarker.createFromOptions(files,{
    baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',delegate:'CPU'},
    runningMode:'IMAGE',numPoses:1,minPoseDetectionConfidence:.5,minPosePresenceConfidence:.5,outputSegmentationMasks:false
   });
  })().catch(error=>{modelPromise=null;throw error;});
 }
 return modelPromise;
}
function timeout(p,ms){return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('Model load timed out')),ms);p.then(x=>{clearTimeout(timer);resolve(x);},e=>{clearTimeout(timer);reject(e);});});}
function usable(p){return p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1&&(p.visibility??1)>=.5&&(p.presence??1)>=.5;}
function readPose(result){
 const v=result?.landmarks?.[0];if(!v||!usable(v[11])||!usable(v[12]))return null;
 const dx=(v[11].x-v[12].x)*photoSize.w,dy=(v[11].y-v[12].y)*photoSize.h;
 if(Math.hypot(dx,dy)<photoSize.h*.04||Math.abs(dx)<Math.abs(dy)*.9)return null;
 const copy=p=>({x:p.x,y:p.y});
 const hips=usable(v[23])&&usable(v[24])&&((v[23].y+v[24].y)/2>(v[11].y+v[12].y)/2+.045)?[copy(v[23]),copy(v[24])]:null;
 return {shoulders:[copy(v[11]),copy(v[12])],hips};
}
function fallbackStatus(){status('Auto Fit එකට photo එකේ position හඳුනාගන්න බැරි වුණා. Approximate preview එකක් පෙන්වනවා. අවශ්‍ය නම් Fine tune එකෙන් shoulders දෙක mark කරන්න.','APPROXIMATE PREVIEW');}
async function autoFit(){
 if(!photoURL)return;const generation=++fitGeneration,source=photoURL;
 cancelMark();manualShoulders=null;pose=null;resetFineTune();$('fitAdjust').open=false;
 const current=()=>generation===fitGeneration&&source===photoURL;
 $('fitLoading').hidden=false;$('autoFit').disabled=true;
 status('Auto Fit සකස් වෙනවා… පළමු වරට ටිකක් වෙලා යන්න පුළුවන්.','AUTO FITTING');
 try{
  const model=await timeout(loadPoseModel(),30000);if(!current())return;
  const photo=new Image();photo.src=source;await photo.decode();if(!current())return;
  // Downsample only in memory; the input remains on the customer device.
  const shrink=Math.min(1,1024/Math.max(photo.naturalWidth,photo.naturalHeight));
  const input=document.createElement('canvas');input.width=Math.max(1,Math.round(photo.naturalWidth*shrink));input.height=Math.max(1,Math.round(photo.naturalHeight*shrink));
  input.getContext('2d').drawImage(photo,0,0,input.width,input.height);
  const result=model.detect(input);if(!current())return;
  pose=readPose(result);input.width=input.height=1;
  if(pose){resetFineTune();status('Frock එක auto position කළා. තව frock එකක් තෝරලා බලන්න.','AUTO FIT PREVIEW');}
  else fallbackStatus();
 }catch(error){if(current())fallbackStatus();}
 finally{if(current()){$('fitLoading').hidden=true;$('autoFit').disabled=false;}}
}
$('tryOptions').addEventListener('click',e=>{const b=e.target.closest('[data-try]');if(b)setTry(b.dataset.try);});
['scale','width','length','tilt'].forEach(id=>$(id).addEventListener('input',updateOverlay));
$('autoFit').addEventListener('click',autoFit);
$('resetPreview').addEventListener('click',()=>{cancelMark();resetFineTune();});
$('changePhoto').addEventListener('click',()=>$('userPhoto').click());
$('userPhoto').addEventListener('change',e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 if(!f.type.startsWith('image/')){toast('Choose an image file.');return;}
 if(f.size>20*1024*1024){toast('Please choose a photo smaller than 20 MB.');return;}
 const generation=++photoGeneration,url=URL.createObjectURL(f),pre=new Image();
 pre.onload=()=>{
  if(generation!==photoGeneration){URL.revokeObjectURL(url);return;}
  ++fitGeneration;if(photoURL)URL.revokeObjectURL(photoURL);photoURL=url;photoSize={w:pre.naturalWidth,h:pre.naturalHeight};photoImage.src=url;photoImage.hidden=false;
  $('emptyPreview').hidden=true;$('demoDress').hidden=true;overlay.hidden=false;photoStage.classList.add('has-photo');$('photoActions').hidden=false;$('fitAdjust').hidden=false;
  autoFit();
 };
 pre.onerror=()=>{URL.revokeObjectURL(url);if(generation===photoGeneration)toast('This image could not be opened. Try JPG or PNG.');};pre.src=url;
});
$('clearPhoto').addEventListener('click',()=>{
 ++photoGeneration;++fitGeneration;if(photoURL)URL.revokeObjectURL(photoURL);
 photoURL='';photoSize=null;pose=null;manualShoulders=null;cancelMark();photoImage.removeAttribute('src');photoImage.hidden=true;overlay.hidden=true;
 $('demoDress').hidden=false;$('emptyPreview').hidden=false;photoStage.classList.remove('has-photo');
 $('photoActions').hidden=true;$('fitAdjust').hidden=true;$('fitAdjust').open=false;$('fitLoading').hidden=true;$('autoFit').disabled=false;
 resetFineTune();status('','STYLE PREVIEW');
});
$('markPosition').addEventListener('click',()=>{
 if(!photoURL)return;++fitGeneration;$('fitLoading').hidden=true;$('autoFit').disabled=false;markMode=1;markFirst=null;$('markDot').hidden=true;photoStage.style.cursor='crosshair';
 status('Photo එකේ එක් උරහිසක් tap කරන්න. ඊළඟට අනෙක් උරහිස tap කරන්න.','MARK SHOULDERS');
});
function pointFromEvent(e){const r=photoStage.getBoundingClientRect(),fr=imageFrame();return{x:clamp((e.clientX-r.left-photoStage.clientLeft-fr.x)/fr.w,0,1),y:clamp((e.clientY-r.top-photoStage.clientTop-fr.y)/fr.h,0,1)};}
photoStage.addEventListener('click',e=>{
 if(!photoURL||!markMode)return;
 const pt=pointFromEvent(e);
 if(markMode===1){markFirst=pt;markMode=2;const m=pointInFrame(pt,imageFrame());$('markDot').style.left=m.x+'px';$('markDot').style.top=m.y+'px';$('markDot').hidden=false;status('අනෙක් උරහිස tap කරන්න.');}
 else{if(Math.hypot(pt.x-markFirst.x,pt.y-markFirst.y)<.035){status('අනෙක් උරහිස tap කරන්න.');return;}manualShoulders=[markFirst,pt];cancelMark();resetFineTune();status('Frock position එක සකස් කළා.','MANUAL PREVIEW');}
});
overlay.addEventListener('pointerdown',e=>{
 if(!photoURL||markMode||e.button!==0)return;e.preventDefault();
 ++fitGeneration;$('fitLoading').hidden=true;$('autoFit').disabled=false;
 overlayDrag={id:e.pointerId,x:e.clientX,y:e.clientY,ox:offset.x,oy:offset.y};overlay.setPointerCapture(e.pointerId);
});
overlay.addEventListener('pointermove',e=>{if(overlayDrag?.id!==e.pointerId)return;const fr=imageFrame();offset={x:overlayDrag.ox+(e.clientX-overlayDrag.x)/fr.w,y:overlayDrag.oy+(e.clientY-overlayDrag.y)/fr.h};updateOverlay();status('Frock එක move කළා.','MANUAL PREVIEW');});
['pointerup','pointercancel','lostpointercapture'].forEach(ev=>overlay.addEventListener(ev,()=>{overlayDrag=null;}));
if('ResizeObserver' in window)new ResizeObserver(updateOverlay).observe(photoStage);else window.addEventListener('resize',updateOverlay);
$('tryDetails').addEventListener('click',()=>tryId&&openProduct(tryId));
if(!tryProducts.length){$('tryOptions').textContent='No preview styles yet.';$('userPhoto').disabled=true;$('tryDetails').disabled=true;}
$('socialLinks').innerHTML=[['WhatsApp','https://wa.me/'+String(store.whatsapp).replace(/\D/g,''),'primary'],['Instagram',store.instagram,'secondary'],['Facebook',store.facebook,'secondary'],['TikTok',store.tiktok,'secondary']].filter(x=>x[1]).map(([label,url,cls])=>'<a class="btn '+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>').join('');
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('pending');x.target.classList.add('visible');observer.unobserve(x.target);}}),{threshold:.04});document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('pending');observer.observe(el);});
}
setHero(0);if(tryId)setTry(tryId);renderProducts();updateBag();
})();
