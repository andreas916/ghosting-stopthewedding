// Copy the user's latest local source into the prepared repository.
// Never modifies the original source; skips local credentials and generated data.
const fs=require('node:fs');
const path=require('node:path');
const readline=require('node:readline/promises');
const {stdin,stdout}=require('node:process');
const repo=path.resolve(__dirname,'..');
const destination=path.join(repo,'mobile');
const skipDirectories=new Set(['node_modules','.git','.expo','dist','coverage','pb_data','backups','__pycache__']);
function excluded(name){
 const low=name.toLowerCase();
 return skipDirectories.has(low)||((low==='.env'||low.startsWith('.env.'))&&low!=='.env.example')||low==='.ds_store'||low.endsWith('.tsbuildinfo')||/\.(db|db-shm|db-wal|log|pem|key|p12|pfx)$/i.test(name);
}
async function main(){
 let entered=process.argv[2];
 if(!entered){const prompt=readline.createInterface({input:stdin,output:stdout});try{entered=await prompt.question('Tempel lokasi folder ghosting-app yang SUDAH berisi logo.png baru, lalu Enter: ');}finally{prompt.close();}}
 let value=(entered||'').trim();if((value.startsWith('"')&&value.endsWith('"'))||(value.startsWith("'")&&value.endsWith("'")))value=value.slice(1,-1);
 if(!value)throw new Error('Lokasi folder belum diisi.');
 const source=path.resolve(value);
 if(!fs.existsSync(path.join(source,'package.json'))||!fs.existsSync(path.join(source,'src','app')))throw new Error('Pilih folder ghosting-app yang memuat package.json dan src/app.');
 const pkg=JSON.parse(fs.readFileSync(path.join(source,'package.json'),'utf8'));
 if(pkg.name!=='ghosting')throw new Error('Folder ini bukan proyek GHOSTING. Pilih folder hasil pengerjaan aplikasi kelompok.');
 if(fs.existsSync(path.join(destination,'package.json')))throw new Error('Folder mobile sudah berisi proyek. Penyalinan dihentikan agar tidak menimpa perubahan.');
 if(destination===source||source.startsWith(destination+path.sep)||destination.startsWith(source+path.sep))throw new Error('Folder sumber dan repositori harus terpisah.');
 let count=0,skipped=0;
 function copy(from,to){
  fs.mkdirSync(to,{recursive:true});
  for(const item of fs.readdirSync(from,{withFileTypes:true})){
   if(excluded(item.name)||item.isSymbolicLink()){skipped++;continue;}
   // Earlier draft report is superseded by the editable documentation in repo/docs.
   if(item.isFile()&&item.name==='Dokumentasi_PAWM_GHOSTING.pdf'){skipped++;continue;}
   const a=path.join(from,item.name),b=path.join(to,item.name);
   if(item.isDirectory())copy(a,b);else if(item.isFile()){fs.copyFileSync(a,b,fs.constants.COPYFILE_EXCL);count++;}
  }
 }
 copy(source,destination);
 console.log(`Selesai: ${count} file source disalin; ${skipped} berkas/folder lokal dilewati.`);
 console.log('Folder asli tidak diubah. Perubahan layar dan assets/logo.png ikut disalin bila tersedia.');
 console.log('Lokasi hasil: '+destination);
 console.log('Langkah berikutnya: buat repositori GitHub kosong, kemudian ikuti PANDUAN_REPOSITORI.md.');
}
main().catch(e=>{console.error('BELUM DISALIN: '+e.message);process.exitCode=1;});
