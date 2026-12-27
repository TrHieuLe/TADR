'use strict';
// Default package uses a single direct download. A static host with small per-file
// limits can supply a JSON list of same-origin segments in place of "url".
const archiveConfig={url:'downloads/Autumn-English-data.zip',size:168995393};
const archiveName='Autumn-English-data.zip';
const downloadIntro=`<article class="library-card">
  <div class="lib-icon">${Autumn.glyph('download',32)}</div>
  <div><h2>Tải toàn bộ tài liệu</h2><p>Thư mục data gốc · 8 tệp ZIP và 3 PDF · 169 MB</p>
  <small>Gồm bộ KET 5–7, đề mẫu B1, âm thanh và tài liệu ôn bốn kỹ năng.</small></div>`;
function downloadPanel(quick=false){
 const action=quick?jump('#documents','Mở kho tài liệu','primary','paper'):
   archiveConfig.url?`<a class="btn primary" href="${archiveConfig.url}" download="${archiveName}">${Autumn.glyph('download')} Tải file ZIP</a>`:
   `<button class="primary" id="zipStart">${Autumn.glyph('download')} Tải file ZIP</button>`;
 return downloadIntro+action+`<div id="zipStatus" hidden><progress value="0" max="${archiveConfig.size}" aria-label="Tiến trình tải ZIP"></progress><div class="row between"><span role="status"></span><button class="slim" id="zipCancel">Hủy tải</button></div></div></article>`;
}
let transfer;
function stopDownload(){transfer?.abort();transfer=null}
async function collectArchive(config,signal,onprogress){
 const files=[];
 let bytes=0;
 for(const part of config.parts){
   signal.throwIfAborted();
   const res=await fetch('downloads/'+part.name,{signal});
   if(!res.ok)throw Error('Không tải được '+part.name);
   const pieces=[];
   if(res.body){
     const reader=res.body.getReader();
     while(true){
       const item=await reader.read();
       if(item.done)break;
       pieces.push(item.value);bytes+=item.value.length;onprogress(bytes);
     }
   }else{
     const body=await res.blob();pieces.push(body);bytes+=body.size;onprogress(bytes);
   }
   const blob=new Blob(pieces);
   if(blob.size!==part.size)throw Error('Sai dung lượng '+part.name);
   if(part.sha256 && globalThis.crypto?.subtle){
     const hash=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
     const hex=Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('');
     if(hex!==part.sha256)throw Error('Sai nội dung '+part.name);
   }
   files.push(blob);
 }
 signal.throwIfAborted();
 const archive=new Blob(files,{type:'application/zip'});
 if(archive.size!==config.size)throw Error('Chưa tải đủ tài liệu');
 return archive;
}
function bindDownload(){
 const start=$('#zipStart');
 if(!start)return;
 const bar=$('#zipStatus progress'), message=$('#zipStatus span'),cancel=$('#zipCancel');
 start.onclick=async()=>{
   const controller=new AbortController();transfer=controller;
   start.disabled=true;$('#zipStatus').hidden=false;bar.hidden=false;bar.value=0;
   cancel.hidden=false;cancel.onclick=()=>controller.abort();
   message.textContent='Đang chuẩn bị tải…';
   try{
     const archive=await collectArchive(archiveConfig,controller.signal,n=>{
       bar.value=n;message.textContent='Đang tải '+(n/1e6).toFixed(1)+' / 169 MB · '+Math.floor(n/archiveConfig.size*100)+'%';
     });
     const anchor=document.createElement('a'), url=URL.createObjectURL(archive);
     anchor.download=archiveName;anchor.href=url;anchor.className='file';
     anchor.textContent='Lưu lại tệp ZIP';
     message.textContent='Đã kiểm tra đủ 169 MB. Nếu tệp chưa tự tải, chọn liên kết bên dưới.';
     message.append(anchor);anchor.click();
     setTimeout(()=>{URL.revokeObjectURL(url);if(anchor.isConnected)message.textContent='ZIP đã sẵn sàng. Bạn có thể tải lại nếu cần.'},300000);
   }catch(err){
     bar.hidden=true;message.textContent=controller.signal.aborted?'Đã hủy tải.':'Không tải đủ tài liệu. Kiểm tra kết nối và bấm Tải file ZIP để thử lại.';
   }finally{
     start.disabled=false;cancel.hidden=true;if(transfer===controller)transfer=null;
   }
 };
}
