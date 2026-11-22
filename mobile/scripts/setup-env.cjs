const fs=require('fs');
if(fs.existsSync('.env')){console.log('.env sudah ada; tidak ditimpa.');}
else{fs.copyFileSync('.env.example','.env');console.log('.env dibuat. Alamat API publik siap digunakan.');}
