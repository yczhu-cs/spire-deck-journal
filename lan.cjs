// Serve the built client only. Never expose the project tree or a Vite dev server.
const {createServer}=require("node:http")
const os=require("node:os")
const {readFileSync,readdirSync}=require("node:fs")
const path=require("node:path")
const {isIPv4}=require("node:net")
const addresses=Object.entries(os.networkInterfaces()).flatMap(([label,entries])=>entries.filter(a=>!a.internal&&isIPv4(a.address)&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address)).map(a=>({label,...a})))
const address=process.argv[2]||addresses.find(x=>/WLAN|Wi-Fi|无线/i.test(x.label))?.address||addresses[0]?.address
const local=addresses.find(x=>x.address===address)
if(!local)throw Error("No private IPv4 interface. Check Wi-Fi, then pass its IPv4 address.")
const number=addr=>addr.split(".").reduce((num,part)=>num*256+Number(part),0)
const mask=number(local.netmask)
const subnet=number(address)&mask
const root=path.join(__dirname,"dist")
const files=new Map()
function load(){
 const page=readFileSync(path.join(root,"index.html"))
 const assets=readdirSync(path.join(root,"assets")).filter(x=>/^[\w.-]+\.(css|js|svg|png|webp|jpg|woff2)$/.test(x))
 for(const asset of assets)files.set("/assets/"+asset,readFileSync(path.join(root,"assets",asset)))
 files.set("/",page)
 files.set("/index.html",page)
}
const types={".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".png":"image/png",".webp":"image/webp",".jpg":"image/jpeg",".woff2":"font/woff2"}
const port=4173
load()
createServer((req,res)=>{
 const ip=req.socket.remoteAddress
 if(!ip||!isIPv4(ip)||(number(ip)&mask)!==subnet||req.headers.host!==address+":"+port){
 res.writeHead(403).end()
 return
 }
 if(!["GET","HEAD"].includes(req.method)){res.writeHead(405).end();return}
 const url=req.url.split("?")[0]
 if(url==="/"||url==="/index.html"){
 try{load()}catch{/* during a rebuild serve the last successful bundle */}
 }
 const body=files.get(url)
 if(!body){res.writeHead(404).end();return}
 res.writeHead(200,{"Content-Type":types[path.extname(url)]||"text/html; charset=utf-8","Content-Length":body.length,"Cache-Control":url.startsWith("/assets/")?"private,max-age=3600":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"})
 res.end(req.method==="HEAD"?undefined:body)
}).listen(port,address,()=>console.log("iPad: http://"+address+":"+port+"/"))
