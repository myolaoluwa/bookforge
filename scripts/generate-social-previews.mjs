import { chromium } from '@playwright/test'
import sharp from 'sharp'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import cards from '../lib/bookforge/share-cards.json' with {type:'json'}

const asset = path => fileURLToPath(new URL('../public/' + path, import.meta.url))
const data = (path, mime) => 'data:' + mime + ';base64,' + readFileSync(asset(path)).toString('base64')
const logo = readFileSync(asset('brand/binding.svg'),'utf8')
const css = `
@font-face{font-family:Display;src:url(${data('fonts/cormorant-latin.woff2','font/woff2')})}
@font-face{font-family:Text;src:url(${data('fonts/manrope-latin.woff2','font/woff2')})}
body{margin:0;background:#0c201d;color:#fff9eb;font:32px Text}
img,main{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
main{box-sizing:border-box;padding:55px 0 0 68px;background:linear-gradient(90deg,#071c19 1%,rgba(7,27,24,.94) 26%,rgba(7,27,24,.67) 45%,transparent 64%)}
header{display:flex;align-items:center;gap:14px;font:50px Display;letter-spacing:-2px}
svg{width:56px}
h1{font:100px/.94 Display;letter-spacing:-4px;margin:64px 0 27px;width:max-content}
p{margin:0;letter-spacing:-1px}
footer{position:absolute;bottom:63px;color:#f1c88b;font-weight:650;display:flex;align-items:center;gap:22px}
i{width:30px;height:3px;background:currentColor;position:relative;transform:rotate(-45deg)}
i:after{content:"";position:absolute;right:0;top:-9px;width:18px;height:18px;border:solid currentColor;border-width:3px 3px 0 0;transform:rotate(45deg)}
`
const browser=await chromium.launch({channel:'msedge'})
try {
  const page=await browser.newPage({viewport:{width:1200,height:630}})
  for (const card of Object.values(cards)) {
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style>
      <img src="${data('craft/study-'+card.art+'.webp','image/webp')}">
      <main><header>${logo}BookForge</header><h1>${card.first}<br>${card.second}</h1>
      <p>${card.line}</p><footer>${card.action}<i></i></footer></main>`)
    await page.evaluate(async limit=>{
      await Promise.all([document.fonts.ready,document.images[0].decode()])
      const h=document.querySelector('h1')
      for(let px=99;h.offsetWidth>limit && px>70;px--)h.style.fontSize=px+'px'
    },card.art==='pages'?410:card.art==='publishing'?540:607)
    const result=await sharp(await page.screenshot()).png({palette:true,colours:256,dither:.45,effort:8})
      .toFile(asset('brand/share/'+card.file))
    console.log(card.file,result.size)
  }
} finally {await browser.close()}
