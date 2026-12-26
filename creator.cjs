/* Post-build creator profiles. Only named public profile routes receive the gallery. */
const fs=require('node:fs'),path=require('node:path')
const {bios,brands}=require('./profile-data.json')
const [kind,base='dist']=process.argv.slice(2)
const origin='https://face.viktordavkov.com/about/'
const personID=origin+'#viktor-davkov'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const read=f=>fs.readFileSync(f,'utf8')
const save=(f,s)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)}
const publicdir=path.resolve(base)
const roots={face:'about',lab:'about',tb:'about',daily:'viktor-davkov',game:'creators/viktor-davkov',space:'viktor-davkov',gros:'about/viktor-davkov',ig:'about/viktor-davkov',af:'about',ph:'about',duck:'about',works:'about'}
const site=brands[kind]?.title||'DAVKOV.WORKS'
const englishDescription='Viktor Davkov is a web developer, web designer and graphic designer from Macedonia, based in Dubai, UAE. He works with international partners and is the Marketing Director at Imperial Alfa Real Estate.'
const schema={name:'Viktor Davkov',alternateName:'Виктор Давков',url:origin,jobTitle:'Marketing Director',worksFor:{'@type':'Organization',name:'Imperial Alfa Real Estate',url:'https://www.imperialalfa.com/'},workLocation:{'@type':'Place',name:'Dubai, United Arab Emirates'},hasOccupation:['Web Developer','Web Designer','Graphic Designer'].map(name=>({'@type':'Occupation',name})),knowsAbout:['Web development','Web design','Graphic design','Brand identity','Interactive 3D','Marketing'],sameAs:['https://www.imperialalfa.com/authors/viktor-davkov','https://davkov.space/viktor-davkov','https://gameroom.quest/creators/viktor-davkov/','https://thedailycollection.today/viktor-davkov.html']}
function updatePeople(x){
 if(!x||typeof x!=='object')return
 for(const v of Object.values(x))updatePeople(v)
 if([x['@type']].flat().includes('Person')&&/^(Viktor Davkov|Виктор Давков)$/i.test(x.name||'')){
  const sameAs=Array.from(new Set([x.sameAs||[]].flat().filter(s=>typeof s==='string'&&!/davkov\.studio/.test(s)).concat(schema.sameAs)))
  Object.assign(x,schema,{sameAs,description:englishDescription})
  delete x.homeLocation;delete x.address
 }
}
const brandImg=k=>'/viktor-projects/'+k+'.webp'
const css=`
.vd-index,.vd-index *{box-sizing:border-box}
.vd-index{position:relative;display:block;clear:both;grid-column:1/-1;isolation:isolate;width:min(94%,1160px);margin:clamp(32px,6vw,84px) auto;padding:0;border:1px solid #44443e;color:#22221f;background:#f6f4ec;text-transform:none;text-align:start;font:15px/1.28 Arial,sans-serif;letter-spacing:0}
.vd-index>summary{list-style:none;display:flex;justify-content:space-between;gap:16px;align-items:center;cursor:pointer;padding:18px 20px;background:#21211f;color:#f6f4ec;font:14px/1.35 monospace;letter-spacing:.04em;text-transform:uppercase}
.vd-index>summary::-webkit-details-marker{display:none}.vd-index>summary:after{content:'+';color:#ff6929;font:24px/1 monospace}.vd-index[open]>summary:after{content:'−'}
.vd-index>summary:hover,.vd-index>summary:focus-visible{color:#ff6929}
.vd-index .vd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,208px),1fr));gap:1px;background:#cccac3}
.vd-index .vd-grid>a{display:flex;position:relative;flex-direction:column;text-align:start;gap:11px;color:#22221f;background:#f6f4ec;text-decoration:none;border:0;padding:14px;max-width:none;min-width:0;line-height:1.3;transition:background .2s}
.vd-index .vd-grid>a:is(:hover,:focus-visible){background:#ff702f;color:#171715}
.vd-index .vd-grid img{display:block;position:static;width:100%;height:clamp(96px,10vw,142px);object-fit:contain;padding:14%;padding-block:16px;max-width:none;max-height:none;filter:none;opacity:1;border-radius:0;transform:none}
.vd-index .vd-grid b{display:block;font:600 16px/1.2 Arial,sans-serif;letter-spacing:-.025em;text-transform:none;color:inherit}.vd-index .vd-grid small{display:block;font:12px/1.35 monospace;letter-spacing:0;color:inherit}
.vd-index .vd-grid a:after,.vd-index .vd-grid a:before{display:none}
.vd-title{display:block;font:inherit;font-weight:600;margin:.4em 0 .8em;letter-spacing:normal}.vd-bio{white-space:normal;overflow-wrap:anywhere;text-wrap:pretty}
.vd-project-cover{position:relative;display:grid;place-items:center;overflow:hidden;background:var(--vd-color);aspect-ratio:1.91}
.vd-project-cover>img{width:74%!important;height:75%!important;object-fit:contain!important;display:block}
@media(max-width:580px){.vd-index .vd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.vd-index .vd-grid>a{padding:10px;gap:8px}.vd-index .vd-grid b{font-size:14px}.vd-index .vd-grid img{height:92px;padding:12px}.vd-index>summary{font-size:12px;padding:15px}}
`
function linked(h){try{let hostname=new URL(h).hostname.replace(/^www\./,'');return Object.keys(brands).find(k=>new URL(brands[k].url).hostname.replace(/^www\./,'')===hostname)}catch{return ''}}
function gallery(lang,skip=new Set()){
 let cells=brands.works?'':'<a target="_blank" rel="noopener" href="https://davkov.works/"><img loading="lazy" decoding="async" alt="" style="background-color:#f3eee6" src="https://davkov.works/davkov-works.png"><b dir="auto">DAVKOV.WORKS ↗</b>'+(lang==='en'?'<small>Interactive 3D models, PBR textures and HDR lighting</small>':'')+'</a>'
 for(let [k,b] of Object.entries(brands)){
 if(k===kind||skip.has(k))continue
 cells+='<a target="_blank" rel="noopener" href="'+esc(b.url)+'/"><img loading="lazy" decoding="async" alt="" style="background-color:'+b.color+'" src="'+brandImg(k)+'"><b dir="auto">'+esc(b.title)+' ↗</b>'+(lang==='en'?'<small>'+esc(b.info)+'</small>':'')+'</a>'
 }
 return '<details class="vd-index"><summary>'+esc(bios[lang][2])+' · Viktor Davkov</summary><div class="vd-grid">'+cells+'</div></details>'
}
function covers(s){
 const skip=new Set();let styles=''
 if(['tb','gros','daily'].includes(kind)){
 s=s.replace(/<a\b[^>]*href="([^"]+)"[^>]*>[\s\S]*?<\/a>/gi,(a,h)=>{
  let k=linked(h)
  if(!k||(!a.includes('<img')&&kind!=='daily'))return a
  if(kind==='daily'){
   if(a.includes('project-credit')||skip.has(k))return a
   skip.add(k);return a.replace('>','><span class="vd-project-cover" style="--vd-color:'+brands[k].color+'"><img alt="" loading="lazy" src="'+brandImg(k)+'"></span>')
  }
  if(!/assets\/projects\/|desk\/sites\/|site-print/.test(a))return a
  skip.add(k)
  styles+='a[data-vd="'+k+'"]:not(:hover):not(:focus-visible) img{content:url("'+brandImg(k)+'")!important;object-fit:contain!important;box-sizing:border-box!important;padding:10%!important;background:'+brands[k].color+'!important;transform:none!important;filter:none!important}'
  return a.replace('<a ','<a data-vd="'+k+'" ')
 })
 }
 return {s,styles,skip}
}
function update(s,language,profile){
 const lang=bios[language]?language:'en'
 const [title,bio]=bios[lang],role=esc(title),txt=esc(bio)
 const desc=lang==='en'?'Viktor Davkov is a Dubai-based web developer, web designer and graphic designer from Macedonia. Explore his work on '+site+'.':bio
 const oldTitle=/Creative (?:&amp;|&|and) Digital Partner/gi
 s=s.replace(/<script\b([^>]*type=["']application\/ld\+json["'][^>]*)>([\s\S]*?)<\/script>/gi,(m,opt,raw)=>{
  if(!/Viktor Davkov|Виктор Давков/i.test(raw))return m
  try{
   const data=JSON.parse(raw)
   updatePeople(data)
   return '<script'+opt+'>'+JSON.stringify(data).replace(oldTitle,title).replaceAll('<','\\u003c')+'</script>'
  }catch{return m}
 })
 if(['face','lab','game','af','tb','ph'].includes(kind))s=s.replace(oldTitle,role)
 if(!profile)return s
 if(s.includes('data-vd-profile'))return s
 const ttl='Viktor Davkov | '+title+' | '+site
 s=s.replace(/<title>[^<]*<\/title>/i,'<title>'+esc(ttl)+'</title>')
 .replace(/<meta\b[^>]+>/gi,m=>{
 let a=m.match(/(?:name|property)=["']((?:twitter:|og:)?(?:title|description))["']/i)
 if(!a)return m
 return m.replace(/content=(?:"[^"]*"|'[^']*')/i,'content="'+esc(a[1].includes('title')?ttl:desc)+'"')
 })
 if(!/<meta\s+name="description"/.test(s))s=s.replace('</head>','<meta name="description" content="'+esc(desc)+'"></head>')
 const who={'@type':'Person','@id':personID,...schema,description:englishDescription}
 const name=site+' · Viktor Davkov'
 const canonical=s.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1]||''
 const record={'@context':'https://schema.org','@type':'ProfilePage',...(canonical?{url:canonical,'@id':canonical+'#profile'}:{}),name,description:desc,mainEntity:who}
 if(!/"@type"\s*:\s*"ProfilePage"/.test(s))s=s.replace('</head>','<script type="application/ld+json">'+JSON.stringify(record)+'</script></head>')
 const heading='<span class="vd-title">'+role+'</span>'
 let start=s.search(/<main\b/i);if(start<0)start=s.indexOf('<body')
 let head=s.slice(0,start),body=s.slice(start)
 function nth(tag,n,fn){let i=0;body=body.replace(new RegExp('(<'+tag+'(?:\\s[^>]*)?>)([\\s\\S]*?)(</'+tag+'>)','gi'),(whole,a,b,c)=>i++===n?a+fn(b)+c:whole)}
 const para=(n,v)=>nth('p',n,()=>v)
 switch(kind){
 case 'face':para(1,txt);para(2,role);break
 case 'game':para(1,'<strong>'+role+'</strong>');para(7,txt);break
 case 'lab':if(lang==='en'){nth('h2',0,()=>role);para(1,txt)}else{para(0,role);para(1,txt)}break
 case 'tb':para(0,role);nth('h2',2,()=>role);para(8,txt);break
 case 'af':nth('h2',0,()=>role);para(5,txt);break
 case 'ph':para(0,role);nth('p',1,b=>txt+(lang==='en'?' This arcade brings together ten games from the early history of digital play.':''));break
 case 'space':nth('small',0,()=>role);para(0,txt);body=body.replaceAll('https://davkov.studio/',origin);break
 case 'gros':para(2,role);nth('p',9,b=>txt+(b.includes('<a ')?' '+(b.match(/<a [^>]+>.*?<\/a>/)||[''])[0]:''));break
 case 'ig':para(0,role);nth('p',2,b=>txt+(lang==='en'?' I draw the shirts for IGNORANTEES. The coffee, missed messages and office jokes in these collections probably tell you more about me than a résumé would.':''));break
 case 'daily':body=body.replace(/<span>Designer &amp; Developer<\/span>/,'<span>'+role+'</span>');para(0,txt);break
 case 'works':body=body.replace('<!--creator-bio-->',heading+'<p>'+txt+'</p>');break
 }
 if(!body.includes(txt))body=body.replace('</main>','<div class="vd-bio">'+heading+txt+'</div></main>')
 const c=covers(body)
 body=c.s
 const galleryHtml=gallery(lang,c.skip)
 if(body.includes('</main>'))body=body.replace('</main>',galleryHtml+'</main>')
 else body=body.replace('</body>',galleryHtml+'</body>')
 return head.replace('</head>','<style data-vd-profile="1">'+css+c.styles+'</style></head>')+body
}
function run(){
 if(!roots[kind])throw Error('Unknown project')
 const dir=path.join(publicdir,'viktor-projects')
 for(const [k,b] of Object.entries(brands))save(path.join(dir,k+'.webp'),Buffer.from(b.image,'base64'))
 if(kind==='duck'){
  let s='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="https://diskoduck.com/about/"><title>Viktor Davkov</title><style>body{background:#205175;color:#ffefd3;font:18px/1.45 Arial;margin:0}main{margin:auto;max-width:1080px;padding:5vw}h1{font-size:clamp(56px,9vw,126px);letter-spacing:-.07em;line-height:.94;margin:.6em 0 .24em}h2{font-size:clamp(24px,3vw,40px);letter-spacing:-.035em}p{max-width:60ch}a{color:inherit}header{display:flex;align-items:center;justify-content:space-between}header img{width:102px}main .vd-index{width:100%}</style></head><body><main><header><a href="/">← Poor Disko Duck</a><img src="/assets/wordmark.svg" alt="Poor Disko Duck"></header><h1>Viktor Davkov</h1><h2>'+esc(bios.en[0])+'</h2><p>'+esc(bios.en[1])+'</p><p>I drew a duck on roller skates and built a website around his dance. A chalk sketch introduces him before the disco starts.</p><a href="'+origin+'">Viktor’s portfolio ↗</a></main></body></html>'
  save(path.join(publicdir,'about/index.html'),s)
  const sitemap=path.join(publicdir,'sitemap.xml')
  const xml=read(sitemap)
  if(!xml.includes('<loc>https://diskoduck.com/about/</loc>'))save(sitemap,xml.replace('</urlset>','  <url><loc>https://diskoduck.com/about/</loc></url>\n</urlset>'))
  let home=path.join(publicdir,'index.html')
  save(home,read(home).replace(/(<p class="creator-credit">[\s\S]*?<a [^>]*?href=")[^"]+/, '$1/about/'))
 }
 let found=[],changed=0
 function walk(root){
 for(let f of fs.readdirSync(root,{withFileTypes:true})){
 const file=path.join(root,f.name),name=path.relative(publicdir,file).split(path.sep).join('/')
 if(f.isDirectory()){walk(file);continue}
 if(!f.name.endsWith('.html'))continue
 const slug=name.replace(/(?:\/index)?\.html$/,'')
 let profile=slug===roots[kind]||new RegExp('^[a-zA-Z-]{2,8}/'+roots[kind]+'$').test(slug)
 const s=read(file)
 if(!profile&&!/Viktor Davkov|Виктор Давков/i.test(s))continue
 const lang=(s.match(/<html[^>]*\blang=["']([a-z]+)/i)?.[1]||'en').toLowerCase()
 let out=update(s,lang,profile)
 if(profile){
 if(!out.includes('data-vd-profile')||!out.includes(esc((bios[lang]||bios.en)[1])))throw Error('Check profile '+name)
 found.push(name)
 if((kind==='face'||kind==='lab')&&process.env.VERCEL_ENV==='production'){
 out=out.replace(/<meta name="robots" [^>]*>/ig,'<meta name="robots" content="index,follow,max-image-preview:large">')
 }
 }
 if(out!==s){save(file,out);changed++}
 }}
 walk(publicdir)
 if(!found.length)throw Error('Missing profile in '+publicdir)
 if(['face','lab'].includes(kind)&&process.env.VERCEL_ENV==='production'){
 const host=brands[kind].url
 const urls=found.map(f=>'/'+f.replace(/index.html$|\.html$/,''))
 const robots=path.join(publicdir,'robots.txt')
 if(fs.existsSync(robots)&&/Disallow:\s*\/\s*$/m.test(read(robots)))save(robots,'User-agent: *\nDisallow: /\n'+urls.map(x=>'Allow: '+x).join('\n')+'\nAllow: /assets/\nAllow: /viktor-projects/\nAllow: /sitemap-profiles.xml\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: '+host+'/sitemap-profiles.xml\n')
 save(path.join(publicdir,'sitemap-profiles.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(x=>'<url><loc>'+host+x+'</loc></url>').join('')+'</urlset>')
 }
 console.log('VD_PROFILE '+kind+' '+found.length+' profiles, '+changed+' updated')
}
if(require.main===module)run()
module.exports={update,css,gallery,schema}
