// osascript -l JavaScript pdftext.js FILE [from] [to] | FILE --find "text"
ObjC.import('PDFKit');
function run(a){
  const d=$.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(a[0]));
  if(d.isNil()) return 'cannot open';
  const n=Number(d.pageCount), txt=i=>{const p=d.pageAtIndex(i);const s=p.string;return s.isNil()?'':ObjC.unwrap(s)};
  if(a[1]==='--find'){const q=a[2].toLowerCase(),o=[];for(let i=0;i<n;i++){const t=txt(i).replace(/\s+/g,' ');let k=-1,c=0;while((k=t.toLowerCase().indexOf(q,k+1))>=0&&c++<4)o.push('[p'+(i+1)+'] '+t.slice(Math.max(0,k-150),k+250))}return n+' pages\n'+o.slice(0,60).join('\n')}
  const f=Number(a[1]||1),t=Math.min(n,Number(a[2]||f+4)),o=[n+' pages'];
  for(let i=f-1;i<t;i++)o.push('=== page '+(i+1)+' ===\n'+txt(i));return o.join('\n')
}
