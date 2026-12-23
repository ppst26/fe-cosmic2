const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const dialog=$('dialog'),content=$('#content')
function openPanel(title,body){
 $('dialog h2').textContent=title
 content.innerHTML=body
 if(!dialog.open)dialog.showModal()
}
let timer
function toast(message){
 const out=$('output')
 out.textContent=message;out.hidden=false
 clearTimeout(timer);timer=setTimeout(()=>out.hidden=true,2200)
}
function activate(id){
 all('.cat').forEach(b=>b.classList.toggle('current',b.dataset.act===id))
}
activate('top')
all('.cover').forEach(b=>b.setAttribute('aria-label',b.dataset.act))
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]')
 if(!b)return
 const a=b.dataset.act
 if(a==='close')return dialog.close()
 if(a==='menu')return openPanel('เมนู','<div class="grid grid-cols-2 gap-2">'+$('#menu').innerHTML+'</div>')
 if(a==='search'){
  openPanel('ค้นหาเกมและค่ายเกม','<input class="w-full" placeholder="ชื่อเกม หรือค่ายเกม" aria-label="ค้นหา"><div id="results" class="grid grid-cols-2 gap-2 mt-3"></div>')
  const input=content.querySelector('input')
  input.oninput=()=>{
   const list=all('main .cover').filter(c=>c.dataset.act.toLowerCase().includes(input.value.trim().toLowerCase()))
   $('#results').replaceChildren(...list.map(c=>{const item=document.createElement('button');item.className='tile';item.dataset.act=c.dataset.act;item.textContent=c.dataset.act;return item}))
   if(!list.length)$('#results').textContent='ไม่พบเกม'
  }
  input.oninput();input.focus();return
 }
 if(a==='show'){
  const row=b.closest('section').querySelector('.covers')
  b.firstChild.nodeValue=row.classList.toggle('expanded')?'ย่อรายการ ':'ดูทั้งหมด '
  return
 }
 if(a==='copy'){
  const input=$('#ref input')
  try{await navigator.clipboard.writeText(input.value);toast('คัดลอกแล้ว')}
  catch{input.select();toast(document.execCommand('copy')?'คัดลอกแล้ว':'เลือกลิงก์เพื่อคัดลอก')}
  return
 }
 if(a==='fav'){
  const state=b.getAttribute('aria-pressed')!=='true'
  b.setAttribute('aria-pressed',state);toast(state?'เพิ่มในรายการโปรดแล้ว':'ลบออกจากรายการโปรดแล้ว');return
 }
 if(a==='latest'||a==='mult'){
  $('#hof').classList.toggle('multi',a==='mult')
  all('#hof button').forEach(c=>c.className=c===b?'lime py-2':'tile py-2');return
 }
 if(a==='refresh')return toast('ยอดเครดิตตัวอย่าง ฿ 100,966.65')
 if(a==='install')return openPanel('เพิ่มไปยังหน้าจอหลัก','<h3>Android</h3><p>เปิดเว็บไซต์ใน Chrome แล้วเลือก ⋮ → เพิ่มลงในหน้าจอหลัก</p><hr><h3>iOS</h3><p>เปิดเว็บไซต์ใน Safari แล้วเลือก แชร์ → เพิ่มไปยังหน้าจอโฮม</p>')
 const target=document.getElementById(a)
 if(target&&target.getClientRects().length){
  dialog.close()
  if(['top','slots','casino','fish','sport'].includes(a))activate(a)
  target.scrollIntoView();return
 }
 const match=all('main .cover').find(item=>item.dataset.act===a)
 openPanel(a==='vip'?'VIP Gold':a,(match?'<img style="max-width:150px;margin:0 auto 16px;border-radius:12px" alt="" src="'+match.querySelector('img').src+'">':'')+'<p>ตัวอย่างหน้าจอเท่านั้น ยังไม่ได้เชื่อมต่อระบบจริง</p>')
})
