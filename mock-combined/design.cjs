const fs=require('fs'),yaml=require('../node_modules/.pnpm/js-yaml@4.3.2/node_modules/js-yaml')
const read=f=>fs.readFileSync(f,'utf8'),html=read('Cosmicbet.html')
const groups={
'Brand & Accent':{
primary:['#c6ff0f','#c8ed71','จุดกลางของปุ่มหลัก'],accent:['#c4fc20','#326125','หัวข้อ ไอคอน และตัวเลขที่เน้น'],'on-chrome':['#c4fc20','#d6f77d','สีแบรนด์บนแถบเข้ม'],focus:['#c4fc20','#679835','วงโฟกัส 2px']},
Surface:{
canvas:['#060809','#faf5eb','สีต้นของพื้นหลัง'],header:['#141719','#14231a','สีต้นของแถบบนและล่าง'],sidebar:['#0f1214','#203520','สีต้นของเมนูซ้าย'],panel:['#171a1c','#fffcf6','สีต้นของการ์ด'],tile:['#1c2022','#fffaf0','สีต้นของปุ่มรอง'],input:['#05070896','#fffdf9','ช่องกรอกข้อมูล'],floating:['#121a24','#1c3524','ปุ่มพาเลต'],chat:['#19222d','#284431','ปุ่มติดต่อ']},
Text:{'inverse-ink':['#000000','#000000','ข้อความแจ้งผล'],ink:['#f6f7f8','#302619','ข้อความหลัก'],'ink-muted':['#abb2b6','#6b5d4c','คำอธิบายและชื่อรอง'],'on-primary':['#101302','#16240e','ข้อความบนปุ่มไลม์'],'ink-chrome':['#f6f7f8','#fffdf3','ข้อความบนแถบเข้ม'],'on-active':['#101302','#fffef4','หมวดที่เลือกในแถวแนวนอน'],'input-ink':['#d6dbdf','#302619','ข้อความในช่องกรอก']},
'Borders & Hairlines':{hairline:['#ffffff12','#67482124','ขอบการ์ดและเส้นในตาราง'],'input-line':['#ffffff24','#ded2bf','เส้นขอบช่องกรอก'],'divider':['#ffffff20','#67482124','เส้นแบ่งในเนื้อหา'],'chrome-line':['#ffffff12','#ffffff24','ขอบแถบเข้ม']},
Semantic:{online:['#31c38d','#31c38d','จุดสถานะแชตจำลอง'],reward:['#ffce58','#956308','มงกุฎและถ้วยรางวัล'],payout:['#c4fc20','#326125','ยอดชนะและตัวคูณ']},
Other:{overlay:['#000000bb','#14231992','พื้นหลัง dialog'],track:['#282b2c','#e8dfd0','รางความคืบหน้า'],'favorite-bg':['#000000bb','#000000bb','พื้นปุ่มรูปหัวใจบนภาพ']}}
const G=Object.assign({},...Object.values(groups))
const gradientNames=['bg','header','side','panel','tile','primary','active']
const raw=[read('../mock-graphite/source/theme.css'),read('../mock-matcha/source/matcha.css')]
const gradients=raw.map((s,i)=>Object.fromEntries(gradientNames.map(k=>[k,s.match(new RegExp('--'+k+':([^;]+)'))?.[1]||s.match(/--primary:([^;]+)/)[1]])))
const type={brand:['33px',700,1,'-2px','Arial'],hero:['4.6cqw',900,1.15,'-0.12cqw'],amount:['9.4cqw',700,.94,'-0.65cqw','Arial'],balance:['20px',700,1.4],section:['19px',700,1.35],offer:['18px',600,1.45],title:['16px',700,1.35],nav:['16px',600,1.45],body:['15px',500,1.45],button:['15px',750,1.45],row:['14px',500,1.45],caption:['13px',500,1.45],'mobile-nav':['12px',500,1.45],'mobile-caption':['11px',500,1.45],'mobile-cover':['10px',500,1.45]}
const rounded={thumb:'7px',row:'8px',field:'9px',tile:'10px',panel:'14px',sidebar:'18px',action:'30px',pill:'24px',circle:'50%'}
const spacing={xs:'4px',compact:'6px',track:'7px',sm:'8px',mobile:'10px',md:'12px',panel:'13px',column:'14px',page:'16px',lg:'24px',xl:'32px'}
const rows=[
['header','header','header','ink-chrome','body','-','สูง 64px บน PC และ 52px บนมือถือ ตรึงที่ด้านบน'],
['sidebar','.side','side','ink-chrome','nav','sidebar','ห่าง Header 15px เลื่อนภายในได้เมื่อพื้นที่แนวตั้งจำกัด'],
['nav-active','.side .cat.current','primary','on-primary','nav','tile','เมนูซ้ายที่เลือกใช้ไลม์ในทั้งสองธีม'],
['hero','.hero','-','ink-chrome','hero','panel','ภาพคนด้านขวา ข้อความฝั่งซ้าย ขนาดอักษรขึ้นกับความกว้างแบนเนอร์'],
['button-primary','.lime.action','primary','on-primary','button','action','ปุ่มฝากและ CTA บนแบนเนอร์ แยกขนาดด้วยบริบท'],
['button-secondary','.tile.action','tile','ink','button','action','ปุ่มถอนในส่วนยอดเงิน ใช้สีแถบเข้มเมื่ออยู่ใน Header'],
['category','.categories .cat','tile','ink','body','tile','เลื่อนตามแนวนอนเมื่อพื้นที่ไม่พอ'],
['category-active','.categories .current','active','on-active','body','tile','Graphite ใช้ไลม์ ส่วน Matcha ใช้เขียวเข้ม'],
['wallet','.panel .lucide-wallet','panel','ink','balance','panel','ยอดเครดิตอยู่เหนือ VIP บนมือถือ'],
['vip','progress','-','accent','caption','tile','รางสูง 9px มีค่า EXP และเปอร์เซ็นต์กำกับเสมอ'],
['shortcuts','.shortcuts button','tile','ink','caption','tile','ไอคอน 41px แสดง 4 ช่องบนมือถือ หรือ 3 × 2 ในแถบขวา'],
['game-section','.group-row','panel','ink','section','panel','หัวข้อซ้ายและดูทั้งหมดขวา เว้นก่อนการ์ด 11px หรือ 8px บนมือถือ'],
['game-card','.cover','-','ink','mobile-cover','tile','ภาพอัตราส่วน 0.92 ใช้ object-fit cover และตัดภาพตามมุม'],
['favorite','.fav','-','on-chrome','caption','circle','วางมุมขวาบน ใช้ aria-pressed และเติมสีหัวใจเมื่อเลือก'],
['notice','.panel .lucide-megaphone','panel','ink','row','panel','ประกาศหนึ่งบรรทัด ตัดท้ายข้อความยาว'],
['referral','#ref','panel','ink','section','panel','ลิงก์อ่านอย่างเดียวและปุ่มคัดลอก พร้อมข้อความผลลัพธ์'],
['input','#ref input','-','input-ink','body','field','ใช้ input และ input-line เป็นพื้นและขอบของช่อง'],
['jackpot','.payout','tile','ink','caption','tile','ภาพเกม ชื่อผู้เล่นแบบปิดบัง ยอด และไอคอนเล่น'],
['event','#events .offer','panel','ink','offer','tile','การ์ดหลักเต็มแถว ตามด้วยการ์ดรองสองใบ'],
['promotion','#promo .offer','panel','ink','offer','tile','หัวเรื่องและคำอธิบายทางซ้าย ไอคอนทางขวา'],
['hall-of-fame','#hof','panel','ink','section','panel','ตั้งแต่ 768px แสดงตารางคู่ จอเล็กกว่านี้ใช้แท็บสลับทีละตาราง'],
['winner-row','.win','-','ink','row','-','ชิดยอดชนะด้านขวา ใช้เส้น hairline คั่นแถว'],
['provider','.logo','tile','ink','caption','tile','โลโก้ใช้ contain สูง 35px เลื่อนเป็นแนวนอน'],
['footer','footer.panel','panel','ink','caption','panel','แบรนด์ หมวดเกม และธนาคาร เว้นด้านขวา 78px สำหรับปุ่มลอย'],
['bottom-nav','.bottom','header','ink-chrome','mobile-nav','-','ห้าช่องเท่ากัน เผื่อ safe area ที่ขอบล่าง'],
['theme-switch','#switch-theme','-','ink-chrome','body','circle','สลับธีมทันที เก็บค่าด้วย cosmicbet.mock.theme'],
['chat','.floating-tools button+button','-','ink-chrome','body','circle','ปุ่มติดต่อพร้อมจุดสถานะ เปิด dialog จำลอง'],
['dialog','dialog','panel','ink','section','panel','กว้างไม่เกิน 450px หรือ 92vw สูงไม่เกิน 80dvh'],
['toast','output','primary','inverse-ink','body','pill','ข้อความผลลัพธ์ลอยเหนือแถบล่าง 2.2 วินาที']]
const theme=i=>({colors:Object.fromEntries(Object.entries(G).map(([k,v])=>[k,v[i]])),gradients:gradients[i]})
const data={version:'alpha',name:'Cosmicbet',website:'https://fe-cosmic2-one.vercel.app/',description:'ระบบออกแบบหน้า Lobby ของ Cosmicbet สำหรับ Graphite และ Matcha ใช้ Tailwind จัดหน้าและ CSS กำหนดพื้นผิว',seo:{title:'Cosmicbet · Graphite & Matcha',tags:['Thai UI','Responsive','Tailwind CSS']},...theme(0),themes:{matcha:theme(1)},typography:Object.fromEntries(Object.entries(type).map(([k,[fontSize,fontWeight,lineHeight,letterSpacing='0px',fontFamily='Thai, Arial, sans-serif']])=>[k,{fontFamily,fontSize,fontWeight,lineHeight,letterSpacing}])),rounded,spacing,components:Object.fromEntries(rows.map(([k,selector,g,c,t,r,usage])=>[k,{selector,...(g==='-'?{}:{background:'{gradients.'+g+'}'}),textColor:'{colors.'+c+'}',typography:'{typography.'+t+'}',...(r==='-'?{}:{rounded:'{rounded.'+r+'}'}),usage}]))}
const table=(heads,lines)=>['| '+heads.join(' | ')+' |','| '+heads.map(()=> '---').join(' | ')+' |',...lines.map(a=>'| '+a.join(' | ')+' |')].join('\n')
const code=v=>'\u0060'+v+'\u0060'
let md='---\n'+yaml.dump(data,{lineWidth:-1,forceQuotes:true,quotingType:'"'})+'---\n\n'
md+='# Cosmicbet Design System\n\n## Overview\n\nGraphite ใช้พื้นเกือบดำและสีไลม์สำหรับการเลือกกับการกระทำหลัก ส่วน Matcha ใช้พื้นครีมและข้อความน้ำตาลเข้ม เก็บ Header และ Sidebar ไว้ในโทนเขียวเข้ม ทั้งคู่ใช้ลำดับเนื้อหาและขนาดคอมโพเนนต์ร่วมกัน\n\nอ่าน colors และ gradients ที่ระดับบนสุดเป็น Graphite เมื่อเลือก Matcha ให้แทนที่สองกลุ่มด้วย themes.matcha ก่อนแก้ค่าอ้างอิงใน components ชื่อสีในเอกสารเป็นชื่อเชิงความหมาย ส่วนชื่อ gradient ตรงกับตัวแปร CSS เมื่อเติม -- ข้างหน้า\n\n'
for(const [g,values] of Object.entries(groups))md+='### '+g+'\n\n'+table(['Token','Graphite','Matcha','ใช้กับ'],Object.entries(values).map(([k,[a,b,u]])=>[code(k),code(a),code(b),u]))+'\n\n'
md+='## Gradients\n\nใช้ background สำหรับค่าที่ไล่สี ค่าเดี่ยวใน Surface คือจุดเริ่มต้นสำหรับเทียบสี\n\n'+table(['CSS','Graphite','Matcha'],gradientNames.map(k=>[code('--'+k),...gradients.map(g=>code(g[k]))]))+'\n\nGraphite ใช้ --primary สำหรับ active โดยตรง ส่วน Matcha ใช้ --active เฉพาะแถวหมวดและเมนูใน dialog ปุ่มในแถบเข้มของ Matcha ใช้ linear-gradient(145deg,#ffffff14,#03090433) และข้อความ #fffdf3\n\n'
md+='## Typography\n\nThai เป็นชื่อฟอนต์ Noto Sans Thai ที่ฝังไว้ใน HTML ใช้ Arial สำหรับอักษรละตินสำรอง ค่า 1cqw เท่ากับ 1% ของความกว้างแบนเนอร์\n\n'+table(['Style','Size','Weight','Line height','Tracking'],Object.entries(type).map(([k,[s,w,h,l]])=>[k,s,w,h,l||'0']))+'\n\n## Radii and spacing\n\n'+[rounded,spacing].map(o=>table(Object.keys(o),[Object.values(o)])).join('\n\n')+'\n\n## Components\n\n'+table(['ชื่อ','CSS selector','การใช้งาน'],rows.map(([k,s,,,,u])=>[k,code(s),u]))+'\n\n'+read('notes.tmp')
fs.writeFileSync('design.md',md)
yaml.load(md.split('---\n')[1])
const font=html.match(/@font-face\{font-family:Thai;[^}]+\}/)[0]
const board=`<!doctype html><html lang="th"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Cosmicbet • Design System</title><style>
${font}
*{box-sizing:border-box}body{margin:0;color:var(--ink);background:var(--bg) fixed;font:500 15px/1.5 Thai,Arial,sans-serif}main,header>div{width:min(1120px,94%);margin:auto}header{background:var(--header);color:#fff;position:sticky;top:0;z-index:3}header>div,h2,.row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}header>div{padding:14px 0}h1{font:700 clamp(28px,5vw,52px)/1.1 Arial;letter-spacing:-.04em;margin:36px 0 10px}h2{font-size:18px;margin:30px 0 12px}small,p{font-size:13px;color:var(--ink-muted);font-weight:500}button{cursor:pointer;background:var(--tile);color:inherit;border:1px solid var(--hairline);border-radius:10px;font:inherit;padding:8px 14px}header button{color:white;background:#ffffff0a;border-color:#ffffff1f}button[aria-pressed=true],.cta,output{background:var(--primary);color:var(--on-primary)}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr));padding:8px;border-radius:18px;background:var(--panel);gap:7px;border:1px solid var(--hairline)}.swatch{text-align:left;padding:9px;font-size:13px;overflow-wrap:anywhere}.swatch:hover{outline:1px solid var(--accent)}.chip{display:block;height:74px;border:1px solid var(--hairline);border-radius:7px;margin-bottom:11px}code{display:block;font-size:12px;color:var(--ink-muted);margin-top:4px;overflow-wrap:anywhere}.wide{grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr))}.wide button{display:flex;flex-direction:column}.wide .chip{width:100%}.row,details{padding:14px;border-bottom:1px solid var(--hairline)}summary{cursor:pointer;font-weight:600}main{padding-bottom:90px}output{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);padding:10px 20px;border-radius:24px}a{color:var(--accent)}@media(max-width:600px){header button{font-size:12px;padding:7px}.grid:not(.wide){grid-template-columns:repeat(2,minmax(0,1fr))}}
</style><header><div><strong><i>cosmicbet</i>　/　UI</strong><div><button onclick="paint(0)">Graphite</button> <button onclick="paint(1)">Matcha</button></div></div></header>
<main><h1>Design System</h1><p>เลือกธีมเพื่อเทียบสี กดที่ตัวอย่างเพื่อคัดลอกค่า CSS</p><div id="colors"></div>
<h2>Components in use</h2><div class="grid wide"><div class="row"><strong>เครดิตของคุณ</strong><div><button class="cta">ฝาก</button> <button>ถอน</button></div></div><div class="row"><button style="background:var(--active);color:var(--on-active)">โฮม</button><button>คาสิโน</button><button>สล็อต</button></div></div>
<h2>Typography</h2>${Object.entries(type).map(([k,[s,w,h,l]])=>'<div class="row"><code>'+k+' · '+s+' / '+w+' / '+h+'</code><span style="font-size:clamp(11px,'+s+',36px);font-weight:'+w+';letter-spacing:'+(l||0)+'">'+(k==='amount'?'150%':k==='brand'?'cosmicbet':'เกมยอดนิยม · Cosmicbet')+'</span></div>').join('')}
<h2>Radii</h2><div class="grid">${Object.entries(rounded).map(([k,v])=>'<div class="row"><div style="width:48px;height:48px;border-radius:'+v+';background:var(--primary)"></div><code>'+k+' '+v+'</code></div>').join('')}</div>
<h2>Spacing</h2><div class="grid">${Object.entries(spacing).map(([k,v])=>'<div class="row"><div style="width:'+v+';height:16px;background:var(--accent)"></div><code>'+k+' '+v+'</code></div>').join('')}</div>
<h2>Components <small>29 รายการ</small></h2>${rows.map(([k,s,,,,u])=>'<details><summary>'+k+'</summary><code>'+s+'</code><p>'+u+'</p></details>').join('')}
</main><output hidden></output>
<script>
const groups=${JSON.stringify(groups)},g=${JSON.stringify(gradients)}
function paint(i){
const root=document.documentElement.style
document.querySelectorAll('header button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
const area=document.querySelector('#colors')
area.innerHTML=''
for(const [title,items] of Object.entries({...groups,Gradients:g[i]})){
const wide=title==='Gradients'
area.insertAdjacentHTML('beforeend','<h2>'+title+'<small>'+Object.keys(items).length+' tokens</small></h2><div class="grid '+(wide?'wide':'')+'"></div>')
for(const [k,v] of Object.entries(items)){
const val=wide?v:v[i]
root.setProperty('--'+k,val)
let b=document.createElement('button')
b.className='swatch'
b.innerHTML='<span class="chip" style="background:'+val+'"></span><strong>'+k+'</strong><code>'+val+'</code>'
b.title=wide?'คัดลอก CSS':v[2]
b.onclick=async()=>{const o=document.querySelector('output');try{await navigator.clipboard.writeText(val);o.textContent='คัดลอก '+k+' แล้ว'}catch{prompt('คัดลอกค่า',val);return}o.hidden=false;setTimeout(()=>o.hidden=true,1400)}
area.lastElementChild.append(b)
}
}
}
paint(0)
</script></html>`
fs.writeFileSync('Design-System.html',board)
console.log(rows.length,Object.keys(G).length,md.length)

