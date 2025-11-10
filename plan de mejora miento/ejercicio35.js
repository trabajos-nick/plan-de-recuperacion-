

import fs from 'fs';
fs.readFile('log.txt','utf8',(err,data)=>{
  if(err){ console.error(err); return; }
  let nuevo = data + "\nActualizado: " + new Date().toISOString();
  fs.writeFile('log.txt', nuevo, (err)=>{ if(err) console.error(err); else console.log("Archivo actualizado"); });
});
