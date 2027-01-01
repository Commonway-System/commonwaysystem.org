// Uses the Pattern and Retrofit indexes of the BUILT site (:5180) the way a reader does: type, reload, open a card,
// Back, a #section link under a filter, list view, a problem filter, and no JavaScript. At 1280 and 375. Exits by itself.
//   node scripts/qa/index-pages.mjs      (from the repo root)
import { readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
const pp = createRequire('/Users/kevinyoung/Documents/pro-how-com/scripts/qa/package.json')('puppeteer-core')
const b = await pp.launch({ executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true })
const B='http://localhost:5180', w=ms=>new Promise(r=>setTimeout(r,ms))
const errs=[]
// Cards on the pages: every pattern once, plus Freeway-scale Transit, listed in two groups.
const folders=d=>readdirSync(d,{withFileTypes:true}).filter(e=>e.isDirectory()).length
const inner=d=>readdirSync(d,{withFileTypes:true}).filter(e=>e.isDirectory()).reduce((n,e)=>n+folders(`${d}/${e.name}`),0)
const TOTAL=inner('src/routes/patterns')+1, ELEMENTS=folders('src/routes/patterns/elements'), RETROFITS=inner('src/routes/retrofits')
async function tab(wd,h=900){const c=await b.createBrowserContext();const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.setViewport({width:wd,height:h});return p}
const vis=p=>p.$$eval('a.pic',a=>a.filter(x=>x.getClientRects().length).length)
const out=(n,ok,x='')=>console.log(ok?'PASS':'FAIL',n,x)
async function pat(wd){const p=await tab(wd);await p.goto(B+'/patterns/',{waitUntil:'networkidle0'});out(wd+' all',await vis(p)===TOTAL,await vis(p))
 await p.type('input[type=search]','roundabout');await w(400);const n=await vis(p);out(wd+' type',n>1&&n<20&&p.url().includes('q=roundabout'),n+' '+p.url())
 await p.reload({waitUntil:'networkidle0'});out(wd+' reload',await vis(p)===n)
 await p.evaluate(()=>document.querySelector('a.pic:not([hidden])')&&[...document.querySelectorAll('a.pic')].find(x=>x.getClientRects().length).click());await w(1500);const u=p.url();await p.goBack();await w(1500);out(wd+' back',await vis(p)===n,u)
 await p.goto(B+'/patterns/?group=network#local-street-patterns',{waitUntil:'networkidle0'});await w(500);const y=await p.$eval('#local-street-patterns',e=>e.getBoundingClientRect().top);out(wd+' hash clears filter',y>0&&y<400,y)
 await p.goto(B+'/patterns/?view=list&group=element',{waitUntil:'networkidle0'});out(wd+' list+group',await vis(p)===ELEMENTS,await vis(p))
 await p.goto(B+'/retrofits/',{waitUntil:'networkidle0'});out(wd+' retrofits',await vis(p)===RETROFITS)
 await p.evaluate(()=>[...document.querySelectorAll('button,label')].find(l=>/Slow buses/.test(l.textContent)).click());await w(400);out(wd+' problem',await vis(p)>0&&await vis(p)<RETROFITS,p.url())
 const j=await tab(wd);await j.setJavaScriptEnabled(false);await j.goto(B+'/patterns/');out(wd+' no js',await vis(j)===TOTAL)}
await Promise.all([pat(1280),pat(375)]);console.log('page errors',errs);await b.close()
