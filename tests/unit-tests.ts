import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { activities } from '../src/data/activities'
import { tr } from '../src/data/tr'
import { reportTextTemplates, buildFamilyReport, canCreateFamilyReport, reportBlocks, type ReportOptions } from '../src/report/report'
import { currentWeekObservations, weeklyHighlights } from '../src/logic'
import { clearAllData } from '../src/dataActions'
import { buildFeedbackText } from '../src/feedbackText'
import type { Child, Observation } from '../src/types'

const exceptionHost='Bu rapor, ailenin günlük oyun ve rutinlerdeki gözlemlerinden oluşturulmuştur. Bir test, tanı veya yetenek değerlendirmesi değildir. Tek bir an çocuğun kalıcı özelliğini göstermez.'
const forbidden=[/\bilgilen\w*/i,/\bilgisiz\w*/i,/\bilgisi\s+yok\w*/i,/\bsev(?:miyor|meyen|medi|mez|memiş)\w*/i,/\byetenek\w*/i,/\bzayıf\w*/i,/\bgeride\w*/i,/\beksik\w*/i,/\bbaşarısız\w*/i,/\bdahi(?:lik|ler|nin|ye|den|yle|dir|de|da)?\b/i,/\b(?:a?normal)\w*/i,/\brisk\w*/i,/\bpuan\w*/i,/\byüzde\w*/i,/\bsıral\w*/i,/\bmeslek\w*/i]
function flatten(value:unknown):string[]{if(typeof value==='string')return [value];if(Array.isArray(value))return value.flatMap(flatten);if(value&&typeof value==='object')return Object.values(value).flatMap(flatten);return []}
function forbiddenHits(value:string){const scanText=value===exceptionHost?value.replace('yetenek değerlendirmesi değildir',''):value;return forbidden.flatMap(pattern=>{const match=pattern.exec(scanText);return match?[match[0]]:[]})}
const child:Child={id:'child-1',nickname:'GİZLİ_TAKMA_AD',birthMonth:1,birthYear:2023,createdAt:new Date().toISOString()}
const now=new Date();const start=new Date(now);start.setDate(now.getDate()-7);start.setHours(0,0,0,0)
function observation(overrides:Partial<Observation>={}):Observation{return {id:'o-1',childId:child.id,activityId:'a01',domain:'muzik',reaction:'ilgiyle_katildi',contexts:[],note:'GİZLİ_NOT',date:new Date(now.getTime()-86400000).toISOString(),...overrides}}
const privateOptions:ReportOptions={anonymize:true,includeNotes:false,includeContexts:false,includeQuestions:false}
function luminance(hex:string){const rgb=hex.slice(1,7).match(/../g)!.map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]}
function contrast(a:string,b:string){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function token(css:string,name:string){const match=css.match(new RegExp(`${name}\\s*:\\s*(#[\\da-fA-F]{6,8})`));assert.ok(match,`Eksik tasarım tokeni: ${name}`);return match[1]}

export async function run(){let count=0
 const strings=[...flatten(tr),...flatten(reportTextTemplates),...flatten(activities)]
 const hits=strings.flatMap(text=>forbiddenHits(text).map(hit=>`${hit}: ${text}`))
 assert.deepEqual(hits,[],'Yasaklı ifade bulundu');count++
 const single=buildFamilyReport(child,[observation()],start,now,privateOptions)
 assert.ok(single.domains.every(area=>!/(ilgisi\\s+(?:var|yok)|ilgilenmiyor)/i.test(area.sentence)))
 assert.equal(single.domains.find(area=>area.domain==='muzik')?.enough,false);assert.deepEqual(weeklyHighlights(currentWeekObservations([observation()])),[]);count++
 const refused=observation({id:'refused',reaction:'bugun_istemedi',contexts:['yorgun'],note:'REFUSAL_PRIVATE'})
 const eligible=Array.from({length:4},(_,i)=>observation({id:`eligible-${i}`,date:new Date(now.getTime()-(i+1)*86400000).toISOString(),note:`note-${i}`}))
 const week=currentWeekObservations([refused,...eligible]);assert.equal(week.length,4);assert.ok(week.every(item=>item.reaction!=='bugun_istemedi'))
 const periodReport=buildFamilyReport(child,[refused,...eligible],start,now,{...privateOptions,includeContexts:true,includeNotes:true});assert.equal(periodReport.observationsCount,4);assert.ok(!periodReport.contexts.some(item=>item.label===tr.contexts.yorgun));assert.ok(periodReport.domains.every(area=>!area.notes.includes('REFUSAL_PRIVATE')));count++
 assert.equal(canCreateFamilyReport(4),false);assert.equal(canCreateFamilyReport(5),true);count++
 const privateReport=buildFamilyReport(child,[...eligible,observation({id:'eligible-4'})],start,now,privateOptions);const output=[privateReport.childLabel,...reportBlocks(privateReport).map(block=>block.text)].join('\n');assert.equal(privateReport.childLabel,'Çocuğum');assert.ok(!output.includes(child.nickname));assert.ok(!output.includes('GİZLİ_NOT'));assert.deepEqual(privateReport.contexts,[]);count++
 const state={profile:true,observations:true,video:true};await clearAllData(async()=>{state.video=false},()=>{state.profile=false;state.observations=false});assert.deepEqual(state,{profile:false,observations:false,video:false});count++
 const draft={rating:4,answers:{easy:'evet' as const},reportAvailable:true,lowNote:'',liked:'Kullanımı sevdim',improve:'',contact:'',childNickname:'GİZLİ_TAKMA_AD',childId:'GİZLİ_ID',observations:['GİZLİ_NOT']};const feedback=buildFeedbackText(draft);for(const secret of [draft.childNickname,draft.childId,...draft.observations])assert.ok(!feedback.includes(secret));assert.ok(feedback.includes(tr.feedbackEasy));count++
 const css=readFileSync(new URL('../src/styles.css',import.meta.url),'utf8');const otherCss=['../src/playful.css','../src/feedback-report.css'].map(path=>readFileSync(new URL(path,import.meta.url),'utf8'))
 const root=css.match(/:root\s*\{([^}]*)\}/);assert.ok(root,':root token bloğu bulunamadı');for(const stylesheet of [css,...otherCss]){const outside=stylesheet.replace(/:root\s*\{[^}]*\}/,'');assert.ok(!/#[\da-fA-F]{3,8}\b/.test(outside),'CSS token dışında sabit renk bulundu')};count++
 const fg=token(css,'--color-text'),muted=token(css,'--color-text-muted'),surface=token(css,'--color-surface'),page=token(css,'--color-page'),peach=token(css,'--color-peach'),accent=token(css,'--color-accent'),border=token(css,'--color-border-control'),decorativeBorder=token(css,'--color-border-decorative'),focus=token(css,'--color-focus'),decoration=token(css,'--color-accent-decoration');assert.ok(contrast(fg,surface)>=4.5);assert.ok(contrast(fg,page)>=4.5);assert.ok(contrast(muted,surface)>=4.5);assert.ok(contrast(muted,peach)>=4.5);assert.ok(contrast(fg,accent)>=4.5);assert.ok(contrast(border,surface)>=3);assert.ok(contrast(border,peach)>=3);assert.equal(decorativeBorder,'#E8C9AE');assert.ok(contrast(focus,page)>=3);assert.ok(contrast(decoration,surface)>=3);const domainPairs=[['communication','communication-accent'],['movement','movement-accent'],['curiosity','curiosity-accent'],['imagination','imagination-accent'],['social','social-accent'],['music','music-accent']];for(const [name,accentName] of domainPairs)assert.ok(contrast(token(css,`--color-domain-${accentName}`),token(css,`--color-domain-${name}`))>=3,`${name} ikon kontrastı 3:1 altında`);count++
 console.log(`${count} test grubu çalıştırıldı.`)
}
