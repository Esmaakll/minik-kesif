import { reportBlocks, type ReportBlock } from './report'
import type { FamilyReport } from './report'

const encoder=new TextEncoder()
function themeColor(token:string){const value=getComputedStyle(document.documentElement).getPropertyValue(token).trim();if(!value)throw new Error(`Tema rengi bulunamadı: ${token}`);return value}
function canvasPage(){const canvas=document.createElement('canvas');canvas.width=1240;canvas.height=1754;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas desteklenmiyor');ctx.fillStyle=themeColor('--color-surface');ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle=themeColor('--color-accent-deep');ctx.fillRect(0,0,canvas.width,8);return {canvas,ctx,y:112}}
function wrappedLines(ctx:CanvasRenderingContext2D,text:string,max:number){const output:string[]=[];for(const paragraph of text.split('\n')){let line='';for(const word of paragraph.split(/\s+/)){const next=line?`${line} ${word}`:word;if(ctx.measureText(next).width>max&&line){output.push(line);line=word}else line=next}output.push(line)}return output}
function drawBlocks(blocks:ReportBlock[]):HTMLCanvasElement[]{
 const pages:ReturnType<typeof canvasPage>[]=[];let page=canvasPage();pages.push(page);const width=1240,pad=100,max=width-pad*2,bottom=160
 for(const block of blocks){let font='400 30px Segoe UI, Arial, sans-serif';let color=themeColor('--color-text');let gap=19;let lineHeight=43
  if(block.kind==='title'){font='800 52px Segoe UI, Arial, sans-serif';color=themeColor('--color-text');gap=17;lineHeight=64}
  if(block.kind==='meta'){font='500 23px Segoe UI, Arial, sans-serif';color=themeColor('--color-text-muted');gap=8;lineHeight=34}
  if(block.kind==='heading'){font='700 32px Segoe UI, Arial, sans-serif';color=themeColor('--color-text');gap=13;lineHeight=42}
  if(block.kind==='quote'){font='400 25px Segoe UI, Arial, sans-serif';color=themeColor('--color-text-muted');gap=8;lineHeight=38}
  page.ctx.font=font;const lines=wrappedLines(page.ctx,block.text,max)
  if(page.y+lines.length*lineHeight+gap>page.canvas.height-bottom){page=canvasPage();pages.push(page);page.ctx.font=font}
  if(block.kind==='heading'){page.ctx.fillStyle=themeColor('--color-accent-deep');page.ctx.fillRect(pad-14,page.y-5,4,42)}
  page.ctx.fillStyle=color;for(const line of lines){page.ctx.fillText(line,pad,page.y);page.y+=lineHeight}page.y+=gap
 }
 pages.forEach((item,index)=>{item.ctx.font='500 18px Segoe UI, Arial, sans-serif';item.ctx.fillStyle=themeColor('--color-text-muted');item.ctx.fillText(`Minik Keşif · ${index+1} / ${pages.length}`,pad,item.canvas.height-55)})
 return pages.map(x=>x.canvas)
}
function dataUrlBytes(url:string){const base64=url.slice(url.indexOf(',')+1);const binary=atob(base64);const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return bytes}
function makePdf(canvases:HTMLCanvasElement[]):Uint8Array{
 const pagesCount=canvases.length;const objectCount=2+pagesCount*3;const objects=new Map<number,Uint8Array>();const kids:string[]=[]
 for(let i=0;i<pagesCount;i++){const pageId=3+i*3,contentId=pageId+1,imageId=pageId+2;kids.push(`${pageId} 0 R`);const image=dataUrlBytes(canvases[i].toDataURL('image/jpeg',0.92));const content=encoder.encode(`q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n`)
  objects.set(pageId,encoder.encode(`${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`))
  objects.set(contentId,encoder.encode(`${contentId} 0 obj\n<< /Length ${content.length} >>\nstream\nq\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\nendstream\nendobj\n`))
  const imageHeader=encoder.encode(`${imageId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvases[i].width} /Height ${canvases[i].height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.length} >>\nstream\n`);const imageEnd=encoder.encode('\nendstream\nendobj\n');const all=new Uint8Array(imageHeader.length+image.length+imageEnd.length);all.set(imageHeader);all.set(image,imageHeader.length);all.set(imageEnd,imageHeader.length+image.length);objects.set(imageId,all)
 }
 objects.set(1,encoder.encode('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'));objects.set(2,encoder.encode(`2 0 obj\n<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${pagesCount} >>\nendobj\n`))
 const chunks:Uint8Array[]=[encoder.encode('%PDF-1.4\n% Minik Kesif\n')];let offset=chunks[0].length;const offsets=new Array(objectCount+1).fill(0)
 for(let id=1;id<=objectCount;id++){offsets[id]=offset;const bytes=objects.get(id)!;chunks.push(bytes);offset+=bytes.length}
 const xrefOffset=offset;let xref=`xref\n0 ${objectCount+1}\n0000000000 65535 f \n`;for(let id=1;id<=objectCount;id++)xref+=`${String(offsets[id]).padStart(10,'0')} 00000 n \n`;xref+=`trailer\n<< /Size ${objectCount+1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;chunks.push(encoder.encode(xref))
 const length=chunks.reduce((sum,chunk)=>sum+chunk.length,0);const result=new Uint8Array(length);let at=0;for(const chunk of chunks){result.set(chunk,at);at+=chunk.length}return result
}
export async function createReportPdf(report:FamilyReport){const canvases=drawBlocks(reportBlocks(report));const bytes=makePdf(canvases);return new File([bytes],`minik-kesif-aile-raporu-${report.periodEnd.toISOString().slice(0,10)}.pdf`,{type:'application/pdf'})}
