const http=require('http'),fs=require('fs'),path=require('path');
const port=process.env.PORT||3000,file=path.join(__dirname,'public','index.html');
http.createServer((req,res)=>{res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});fs.createReadStream(file).pipe(res)})
.listen(port,()=>console.log(`Programa en http://localhost:${port}`));
