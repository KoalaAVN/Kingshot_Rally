// Join OCR word boxes into visual rows because sparse-text mode often returns each column separately.
function reportRows(words){
 const rows=[];
 for(const word of [...words].sort((a,b)=>a.bbox.y0-b.bbox.y0)){
  const {y0,y1}=word.bbox, mid=(y0+y1)/2;
  const row=rows.find(r=>Math.abs(r.mid-mid)<.55*Math.min(r.height,y1-y0));
  if(row)row.words.push(word);
  else rows.push({mid,height:y1-y0,words:[word]});
 }
 return rows.map(r=>r.words.sort((a,b)=>a.bbox.x0-b.bbox.x0));
}
function parseReport(words,width,layout){
 const troopPatterns=[/보병|infantry/i,/기병|cavalry/i,/궁병|궁수|archer|marksman/i];
 const statPatterns=[/공격|attack|\batk\b/i,/파괴력|살상력|lethality/i,/방어|defen[cs]e|\bdef\b/i,/체력|생명|health|\bhp\b/i];
 const found=new Map(); let troop=-1;
 for(const row of reportRows(words)){
  const label=row.map(w=>w.text).join(' '), compact=label.replace(/([가-힣])\s+(?=[가-힣])/g,'$1');
  const group=troopPatterns.findIndex(r=>r.test(compact));
  if(group>=0)troop=group;
  const stat=statPatterns.findIndex(r=>r.test(compact));
  if(troop<0||stat<0)continue;
  const numbers=row.filter(w=>/^\+?\d[\d,.]*%?$/.test(w.text.trim()));
  if(!numbers.length||numbers.length>2)continue;
  const single=['ally','enemy'].includes(layout);
  if(single&&numbers.length!==1)continue;
  for(const word of numbers){
   let raw=word.text.trim().replace(/[+%]/g,'');
   if(/^\d+,\d{1,2}$/.test(raw))raw=raw.replace(',','.');
   else raw=raw.replace(/,/g,'');
   // An unread percent sign can become trailing digits (e.g. 154.5% → 154.596).
   if(!word.text.includes('%')&&/\.\d{3,}$/.test(raw))continue;
   const value=Number(raw);
   if(!Number.isFinite(value)||value<0)continue;
   const left=(word.bbox.x0+word.bbox.x1)/2<width/2;
   const side=single?Number(layout==='enemy'):Number(layout==='left'?!left:left);
   const key=''+side+troop+stat;
   if(found.has(key)&&found.get(key)!==value)found.set(key,null);
   else found.set(key,value);
  }
 }
 return new Map([...found].filter(([,v])=>v!==null));
}
let engineLoader,reportVersion=0;
function loadOcr(){
 if(!engineLoader)engineLoader=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.src='ocr/tesseract.min.js';
  script.onload=resolve;script.onerror=()=>{engineLoader=null;reject(Error('engine'))};document.head.append(script);
 });
 return engineLoader;
}
function clearDraft(){reportVersion++;$('ocrReview').hidden=true;$('draft').replaceChildren();$('ocrStatus').textContent=''}
for(const id of ['shot','reportLayout'])$(id).addEventListener('change',clearDraft);
$('readShot').addEventListener('click',async()=>{
 clearDraft();const version=reportVersion,file=$('shot').files[0];
 if(!file){$('ocrStatus').textContent='먼저 이미지를 선택하세요.';return}
 const layout=$('reportLayout').value;
 $('readShot').disabled=true;$('ocrStatus').textContent='이미지에서 숫자를 읽는 중…';
 let worker,bitmap;
 try{
  bitmap=await createImageBitmap(file);
  const scale=Math.min(2,2200/bitmap.width,4600/bitmap.height);
  const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
  await loadOcr();const base=new URL('ocr/',document.baseURI).href;
  worker=await Tesseract.createWorker('eng+kor',1,{workerPath:base+'worker.min.js',workerBlobURL:false,corePath:base+'tesseract-core-lstm.wasm.js',langPath:base});
  await worker.setParameters({tessedit_pageseg_mode:'11'});
  const {data}=await worker.recognize(canvas);
  if(version!==reportVersion)return;
  const values=parseReport(data.words,canvas.width,layout);
  if(!values.size){$('ocrStatus').textContent='능력치 행을 찾지 못했어요. 병종 이름과 숫자가 보이도록 잘라 다시 시도하세요.';return}
  $('ocrStatus').textContent='인식한 칸: '+values.size;
  $('draft').innerHTML=sides.map((side,s)=>{
   if(layout==='ally'&&s===1||layout==='enemy'&&s===0)return '';
   return '<h3>'+side+'</h3><div class="matrix"><span></span>'+statNames.map(n=>'<span>'+n+'</span>').join('')+troops.map((t,i)=>'<span>'+t+'</span>'+statNames.map((n,j)=>{
    const key=''+s+i+j;return '<input class="draftStat" aria-label="'+side+' '+t+' '+n+'" type="number" step="any" min="0" data-key="'+key+'" value="'+(values.get(key)??'')+'">';
   }).join('')).join('')+'</div>';
  }).join('');
  $('ocrReview').hidden=false;
 }catch{if(version===reportVersion)$('ocrStatus').textContent='이미지를 읽을 수 없어요. PNG 또는 JPG로 다시 시도하세요.'}
 finally{bitmap?.close();if(worker)await worker.terminate();$('readShot').disabled=false}
});
$('applyShot').onclick=()=>{
 const inputs=[...document.querySelectorAll('.draftStat')];
 if(inputs.some(el=>!el.validity.valid)){ $('ocrStatus').textContent='0 이상의 숫자를 입력하세요.';return}
 const filled=inputs.filter(el=>el.value!=='');
 if(!filled.length)return;
 for(const el of filled){$('v'+el.dataset.key).value=el.value;if(el.dataset.key.startsWith('1'))$('useEnemy').checked=true}
 clearDraft();editSettings();$('stats').parentElement.open=true;$('ocrStatus').textContent='능력치를 적용했어요.';
};
