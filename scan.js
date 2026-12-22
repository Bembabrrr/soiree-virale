/* ==================== Soirée Virale : SCANNER UN QR DE SALON (v1.52) ====================
   Bouton 📷 sur l'accueil et dans « 🌐 En ligne » : ouvre la caméra dans l'appli, lit le QR du salon et rejoint tout de suite.
   BarcodeDetector s'il existe, sinon jsqr.js (chargé au premier scan). Chargé APRÈS online.js. */
document.querySelector('style').insertAdjacentText('beforeend',`
#qrScan{position:fixed;inset:0;z-index:100;background:#000;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px}
#qrScan.open{display:flex}
#qrScan video{width:min(92vw,420px);height:min(92vw,420px);object-fit:cover;border-radius:22px;border:3px solid var(--cy);box-shadow:0 0 30px #25f4ee66;background:#111}
#qrScan b{font-size:19px}#qrScan .btn{max-width:320px}
`);
const QS={stream:null,raf:0,det:null,cv:null,on:false};
function qsCode(txt){const m=/[?#&]j=([A-Za-z0-9]{6})(?![A-Za-z0-9])/.exec(String(txt||''));if(m)return m[1].toUpperCase();
  const t=String(txt||'').trim().toUpperCase();return /^[A-Z]{5}[0-9]$/.test(t)?t:null}
function qsStop(){QS.on=false;cancelAnimationFrame(QS.raf);if(QS.stream){QS.stream.getTracks().forEach(t=>t.stop());QS.stream=null}
  const o=document.getElementById('qrScan');if(o){const v=o.querySelector('video');if(v)v.srcObject=null;o.classList.remove('open')}}
function qsLoadLib(){return new Promise(res=>{if(window.jsQR)return res(true);const s=document.createElement('script');s.src='jsqr.js';s.onload=()=>res(!!window.jsQR);s.onerror=()=>res(false);document.head.appendChild(s)})}
async function qrScanOpen(){
  if(OL.role==='host'){toast('Ferme d\'abord ton salon');return}
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('Caméra indisponible');return}
  let o=document.getElementById('qrScan');
  if(!o){o=document.createElement('div');o.id='qrScan';
    o.innerHTML=`<b>📷 Scanne le QR du salon</b><video playsinline muted autoplay></video><div class="hint center" id="qsMsg" style="margin:0">Place le QR code dans le cadre</div><button class="btn ghost" onclick="qsStop()">✕ Annuler</button>`;document.body.appendChild(o)}
  o.classList.add('open');sfx.tap();
  try{QS.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1280},height:{ideal:720}},audio:false})}
  catch(e){qsStop();toast('Autorise la caméra pour scanner');return}
  const v=o.querySelector('video');v.srcObject=QS.stream;try{await v.play()}catch(e){}
  QS.det=null;try{if(window.BarcodeDetector)QS.det=new BarcodeDetector({formats:['qr_code']})}catch(e){QS.det=null}
  if(!QS.det&&!(await qsLoadLib())){qsStop();toast('Scanner indisponible');return}
  QS.cv=QS.cv||document.createElement('canvas');QS.on=true;let last=0;
  const tick=async t=>{if(!QS.on)return;QS.raf=requestAnimationFrame(tick);if(t-last<120||v.readyState<2||!v.videoWidth)return;last=t;
    let txt=null;
    try{if(QS.det){const r=await QS.det.detect(v);if(r&&r[0])txt=r[0].rawValue}
      else{const w=Math.min(640,v.videoWidth),h=Math.round(w*v.videoHeight/v.videoWidth);QS.cv.width=w;QS.cv.height=h;const x=QS.cv.getContext('2d',{willReadFrequently:true});x.drawImage(v,0,0,w,h);
        const d=x.getImageData(0,0,w,h),q=jsQR(d.data,w,h,{inversionAttempts:'attemptBoth'});if(q)txt=q.data}}catch(e){}
    if(!txt||!QS.on)return;const code=qsCode(txt);
    if(!code){const m=document.getElementById('qsMsg');if(m)m.textContent='Ce QR n\'est pas celui d\'un salon';return}
    qsStop();sfx.ok();vibe([60,40,60]);olJoin(code)};
  QS.raf=requestAnimationFrame(tick)}
/* bouton sous les tuiles de l'accueil */
{const row=[...document.querySelectorAll('#home .row')].find(r=>r.querySelector('[onclick*="randGame"]'));
  if(row&&!document.getElementById('qsBtn')){const b=document.createElement('button');b.id='qsBtn';b.className='btn ghost small';b.style.marginTop='8px';b.textContent='📷 Scanner un QR de salon';b.onclick=qrScanOpen;row.insertAdjacentElement('afterend',b)}}
/* bouton dans l'écran « En ligne » (rejoindre) */
{const _r=renders.ol;renders.ol=function(){_r.apply(this,arguments);const b=$('#olBox'),j=b&&b.querySelector('#olJoinIn');
  if(j&&!b.querySelector('.qsIn'))j.insertAdjacentHTML('afterend','<button class="btn cy qsIn" onclick="qrScanOpen()">📷 Scanner un QR</button>')}}
{const _h=window.handleBack;if(typeof _h==='function')window.handleBack=function(){const o=document.getElementById('qrScan');if(o&&o.classList.contains('open')){qsStop();return true}return _h.apply(this,arguments)}}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.52');if(!e){e=['1.52','22 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push("📷 Bouton « Scanner un QR de salon » dans l'appli (accueil et « 🌐 En ligne ») : la caméra lit le QR et te fait rejoindre direct, sans passer par le navigateur.")}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.53');if(!e){e=['1.53','22 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push("😀 25 emoji de réaction au lieu de 10 (les joueurs doivent tous avoir la 1.53 pour voir les nouveaux).")}
if(typeof PATCH!=='undefined'){let e=PATCH.find(p=>p[0]==='1.54');if(!e){e=['1.54','22 décembre 2026',[]];PATCH.unshift(e)}
  e[2].push("🤬 5 emoji de réaction en plus (colère, poing, explosion…) : 30 au total.")}
