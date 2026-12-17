const http=require('http')
let todos=[{id:1,text:'Learn Docker',done:false}]
let added=0
const send=(res,code,obj)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(obj))}
const server=http.createServer((req,res)=>{
  if(req.url==='/health')return send(res,200,{status:'ok'})
  if(req.url==='/statistics')return send(res,200,{added_todos:added})
  if(req.url==='/todos'&&req.method==='GET')return send(res,200,todos)
  if(req.url==='/todos'&&req.method==='POST'){let b='';req.on('data',c=>b+=c);req.on('end',()=>{const{text}=JSON.parse(b||'{}');if(!text)return send(res,400,{error:'text required'});const t={id:Date.now(),text,done:false};todos.push(t);added++;send(res,201,t)});return}
  const m=req.url.match(/^\/todos\/(\d+)$/)
  if(m&&req.method==='DELETE'){todos=todos.filter(t=>t.id!=m[1]);return send(res,204,{})}
  if(m&&req.method==='PUT'){let b='';req.on('data',c=>b+=c);req.on('end',()=>{const d=JSON.parse(b||'{}');todos=todos.map(t=>t.id==m[1]?{...t,...d}:t);send(res,200,todos.find(t=>t.id==m[1]))});return}
  send(res,404,{error:'not found'})
})
if(require.main===module)server.listen(process.env.PORT||3000,()=>console.log('todo-backend listening'))
module.exports=server
