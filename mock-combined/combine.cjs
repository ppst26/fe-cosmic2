const fs=require('fs'),react=require('react'),render=require('react-dom/server').renderToStaticMarkup,icons=require('lucide-react')
const icon=(name,size)=>render(react.createElement(icons[name],{size,'strokeWidth':1.85,'aria-hidden':true}))
const read=p=>fs.readFileSync('../mock-graphite/source/'+p,'utf8')
const matcha=fs.readFileSync('../mock-matcha/source/matcha.css','utf8')
const styles=`
<style id="matcha" media="not all">${matcha}</style>
<script>
function setLobbyTheme(light){
 document.getElementById('matcha').media=light?'all':'not all'
 document.documentElement.dataset.theme=light?'matcha':'graphite'
}
try{setLobbyTheme(localStorage.getItem('cosmicbet.mock.theme')==='matcha')}catch{setLobbyTheme(false)}
</script>
<style>
.floating-tools{position:fixed;bottom:calc(24px + env(safe-area-inset-bottom,0px));right:20px;display:grid;gap:12px;z-index:8}
.floating-tools button{position:relative;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;color:#f7fafc;background:#121a24;box-shadow:0 4px 16px #0003,inset 0 1px #ffffff0c;transition:transform .18s,background .18s}
.floating-tools button+button{background:#19222d;color:#e3e8ec}
.floating-tools button+button::after{content:"";position:absolute;right:-1px;top:-2px;width:13px;height:13px;border:2px solid #13212a;background:#31c38d;border-radius:50%;box-shadow:0 0 0 3px #31c38d20}
[data-theme=matcha] .floating-tools button{background:#1c3524}
[data-theme=matcha] .floating-tools button+button{background:#284431}
.floating-tools button:active{transform:scale(.94)}
.floating-tools button:focus-visible{outline:3px solid #82b93b}
@media(hover:hover){.floating-tools button:hover{transform:translateY(-2px);filter:brightness(1.25)}
.floating-tools button:hover::before{content:attr(aria-label);position:absolute;right:calc(100% + 9px);white-space:nowrap;background:#141e21;color:white;font-size:13px;padding:6px 10px;border-radius:8px}}
@media(max-width:767px){.floating-tools{right:12px;bottom:calc(80px + env(safe-area-inset-bottom,0px));gap:10px}.floating-tools button{width:44px;height:44px}}
footer.panel{padding-inline-end:78px}
</style>`
const controls=`<div class="floating-tools" role="group" aria-label="เครื่องมือด่วน">
<button type="button" id="switch-theme" aria-label="เปลี่ยนเป็น Matcha Light">${icon('Palette',21)}</button>
<button type="button" aria-label="ติดต่อ" data-act="ติดต่อ">${icon('MessageCircle',24)}</button>
</div>
<script>
const switchTheme=document.getElementById('switch-theme')
function labelSwitch(){
 const light=document.documentElement.dataset.theme==='matcha'
 switchTheme.setAttribute('aria-label',light?'เปลี่ยนเป็น Dark Graphite':'เปลี่ยนเป็น Matcha Light')
}
labelSwitch()
switchTheme.addEventListener('click',()=>{
 setLobbyTheme(document.documentElement.dataset.theme!=='matcha')
 labelSwitch()
 try{localStorage.setItem('cosmicbet.mock.theme',document.documentElement.dataset.theme)}catch{}
})
</script>`
let html=read('index.html').replace('Graphite','Graphite & Matcha').replace(/<link rel="stylesheet" href="(.+?\.css)">/g,(_,p)=>'<style>'+read(p).replace('.shell{padding-inline:0;gap:14px}', '.shell{gap:14px}')+'</style>').replace('<body',()=>styles+'\n<body').replace(/<script src="ui.js">\s*<\/script>/,()=>controls+'<script>'+read('ui.js')+'</script>').replace(/src="(assets\/[^"]+)"/g,(_,p)=>'src="data:image/'+p.split('.').pop()+';base64,'+fs.readFileSync('../mock-graphite/source/'+p).toString('base64')+'"')
fs.writeFileSync('Cosmicbet.html',html)
const {chromium}=require('C:/Users/PP/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core')
;(async()=>{
const browser=await chromium.launch({executablePath:'C:/Users/PP/AppData/Local/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe'})
try{for(let width of [390,1440,320,768,1024,1280,1912,2560]){
const p=await browser.newPage({viewport:{width,height:850}})
p.setDefaultTimeout(2500)
await p.goto(require('url').pathToFileURL(process.cwd()+'/Cosmicbet.html').href)
const state=()=>p.evaluate(()=>[document.documentElement.dataset.theme,getComputedStyle(document.body).color,document.body.scrollWidth,Array.from(document.images).filter(x=>!x.naturalWidth).length])

const check=async()=>p.evaluate(()=>{
const shell=document.querySelector('.shell'),rect=el=>el.getBoundingClientRect()
const left=rect(innerWidth>=1024?shell.querySelector('.side'):shell.querySelector('main')).left
const right=innerWidth-rect(shell.querySelector('main')).right
const expected=innerWidth>=768?16:10
if(left!==expected||right!==expected||document.body.scrollWidth>innerWidth)throw Error([innerWidth,left,right])
return [left,right]
})
console.log(width,await check())
if(width===1912)await p.screenshot({path:'Graphite-PC.png'})

await p.click('#switch-theme');await check();if(width===1912)await p.screenshot({path:'Matcha-PC.png'})
await p.reload();console.log(await state())
await p.click('#switch-theme');await p.click('.floating-tools button+button');console.log(await p.isVisible('dialog'))
await p.close()
}}finally{await browser.close()}
})()
