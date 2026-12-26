const {chromium}=require("playwright")
const assert=require("node:assert/strict")
;(async()=>{
 const b=await chromium.launch({channel:"chrome"})
 try{
 const page=await b.newPage()
 const errors=[]
 page.on("pageerror",err=>errors.push(err.message))
 await page.goto("http://127.0.0.1:5177")
 await page.waitForSelector(".tile")
 const report=await page.evaluate(async()=>{
 const {guides,pools}=await import("/guide.ts")
 const {calculate,library,fresh}=await import("/engine.ts")
 const {builds}=await import("/builds.ts")
 const notes=[]
 const issues=[]
 const seen=new Set()
 for(const [h,routes] of guides.entries()){
 const lib=library(h)
 if(builds[h].length!==routes.length)issues.push(h+" 路线错位")
 for(const [target,g] of routes.entries()){
 const run={...fresh(h),target}
 const key=h+" "+g.name
 const check=(ok,msg)=>{if(!ok)issues.push(key+" "+msg)}
 const {slots}=g
 const core=slots.filter(s=>s.min)
 const {progress,count,rate}=calculate(run)
 const ideal=slots.filter(s=>s.count)
 const alt=slots.filter(s=>s.alternatives.length)
 notes.push([key,g.size,slots.length,alt.length])
 check(g.size===ideal.reduce((n,s)=>n+s.count,0),"总张数")
 check(g.stages.length===3&&g.stages.every(x=>x.length>6)&&g.condition.length>8,"阶段目标")
 check(new Set(slots.map(s=>s.id)).size===slots.length,"重复卡位")
 check(progress(slots)===0&&progress(slots,true)===0,"空卡组")
 check(slots.some(s=>s.tier==="过渡")&&slots.some(s=>s.tier==="替代"),"无候选")
 for(const s of slots){
 const c=lib[s.id]
 seen.add((h<4?1:2)+":"+s.id)
 check(c&&c.pool===(h<4?String(h):pools[h-4]),s.id+" 职业错位")
 check(c.cn&&c.en&&c.base&&c.plus&&!/[{}]|待核/.test(c.base+c.plus),s.id+" 效果")
 check(s.min<=s.count&&s.count<=s.max&&s.max>0,s.id+" 张数")
 check(Number.isFinite(rate(s.id).score),s.id+" 分数")
 }
 for(const s of slots.filter(s=>!s.count))run.cards[s.id]=[0,5]
 check(progress(slots,true)===0,"选配进入核心")
 for (const id of Object.keys(run.cards)) delete run.cards[id]
 for(const s of core)run.cards[s.id]=s.upgraded?[0,s.min]:[s.min,0]
 check(progress(slots,true)===100&&progress(slots)<100,"核心分离")
 for(const s of ideal)run.cards[s.id]=[0,s.count]
 check(progress(slots,true)===100&&progress(slots)===100,"完整计分")
 for(const s of core){
 run.cards[s.id]=s.upgraded?[1,s.min-1]:[s.min-1,0]
 check(progress(slots,true)<100&&progress(slots)<100,s.id+" 缺少一张或升级")
 run.cards[s.id]=[0,s.count]
 }
 }
 }
 return {notes,issues,seen:seen.size}
 })
 console.log("routes",report.notes.length,"distinct cards",report.seen)
 for(const i of [1,2,3])console.log(i,Math.min(...report.notes.map(n=>n[i])),Math.max(...report.notes.map(n=>n[i])))
 console.log(report.notes.filter(r=>r[3]===0).map(r=>r[0]))
 assert.deepEqual(report.issues,[])
 const img=Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=","base64")
 const click=selector=>page.locator(selector).first().click({timeout:2800})
 await click('header button:has-text("卡图")')
 page.once("dialog",d=>d.accept())
 await page.setInputFiles('input[type=file][multiple]',["IN_FLAME.png","LimitBreak.png","invalid.png"].map(name=>({name,mimeType:"image/png",buffer:img})))
 await page.waitForSelector('.dialog img, .dialog [role="status"]:has-text("已导入 2")',{timeout:4000})
 await click(".close")
 await page.reload()
 await page.waitForSelector(".face img",{timeout:3000})
 assert.equal(await page.locator(".face img").count(),2)
 await click(".switch button:last-child")
 assert.equal(await page.locator(".face img").count(),0)
 await click(".switch button:first-child")
 await click('.routeViews button:nth-child(2)')
 assert.equal(await page.locator(".tile").count(),3)
 await click('.routeViews button:nth-child(3)')
 assert((await page.locator(".tile").count())>15)
 await click(".tabs button:nth-child(2)")
 assert.equal(await page.locator(".box h3").count()>=1,true)
 assert.deepEqual(errors,[])
 console.log("art, isolation, views passed")
 }finally{await b.close()}
})()
