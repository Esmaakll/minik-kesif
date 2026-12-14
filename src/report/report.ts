import { activities } from '../data/activities'
import { domains } from '../data/domains'
import { tr } from '../data/tr'
import { reportable } from '../logic'
import type { Child, Context, Domain, Observation } from '../types'

export interface ReportOptions { anonymize:boolean; includeNotes:boolean; includeContexts:boolean; includeQuestions:boolean }
export const canCreateFamilyReport=(observationCount:number)=>observationCount>=5
export const reportTextTemplates={joined:'Son haftalarda {activities} katıldığı birkaç an kaydedildi. İsterseniz farklı biçimlerde yeniden deneyebilirsiniz.',observed:'Bu dönemde {activities} dair gözlemler kaydedildi. Farklı bir günde yeniden keşfedebilirsiniz.'}
export interface DomainReport { domain:Domain; activities:string[]; sentence:string; notes:string[]; enough:boolean }
export interface FamilyReport { childLabel:string; ageMonths:number; periodStart:Date; periodEnd:Date; generatedAt:Date; observationsCount:number; domains:DomainReport[]; contexts:{label:string;count:number}[]; repeated:string[]; retry:string[]; ideas:string[]; includeQuestions:boolean; options:ReportOptions }
const contextNames:Record<Context,string>=tr.contexts
const titleFor=(o:Observation)=>activities.find(a=>a.id===o.activityId)?.title||o.customActivity||''
const isJoined=(o:Observation)=>o.reaction==='ilgiyle_katildi'||o.reaction==='bir_sure_katildi'
function dateKey(iso:string){return new Date(iso).toLocaleDateString('sv-SE')}
function niceDate(date:Date){return date.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})}

export function buildFamilyReport(child:Child,all:Observation[],periodStart:Date,periodEnd:Date,options:ReportOptions):FamilyReport{
 const period=all.filter(o=>reportable(o)&&new Date(o.date)>=periodStart&&new Date(o.date)<=new Date(periodEnd.getTime()+86400000-1))
 const months=Math.max(0,(periodEnd.getFullYear()-child.birthYear)*12+periodEnd.getMonth()+1-child.birthMonth)
 const domainReports=domains.map(({id})=>{
  const observations=period.filter(o=>o.domain===id);const names=[...new Set(observations.map(titleFor).filter(Boolean))];const joined=observations.filter(isJoined)
  const enough=observations.length>=3
  let sentence=tr.reportNotEnough
  if(enough&&joined.length>=2){const examples=names.slice(0,2).join(' ve ');sentence=reportTextTemplates.joined.replace('{activities}',examples||'bu alandaki etkinliklere')}
  else if(enough){sentence=reportTextTemplates.observed.replace('{activities}',names.slice(0,2).join(' ve ')||'bu alandaki etkinliklere')}
  const notes=options.includeNotes?observations.map(o=>o.note?.trim()).filter((x):x is string=>Boolean(x)).slice(0,2):[]
  return {domain:id,activities:names,sentence,notes,enough}
 })
 const contexts=options.includeContexts?Object.keys(contextNames).map(key=>({label:contextNames[key as Context],count:period.filter(o=>o.contexts.includes(key as Context)).length})).filter(x=>x.count>0):[]
 const repeatDomains=domains.flatMap(({id,title})=>{const matches=period.filter(o=>o.domain===id&&isJoined(o));const days=new Set(matches.map(o=>dateKey(o.date)));return days.size>=2?[title]:[]})
 const retry=[...new Set(period.filter(o=>o.reaction==='bu_sefer_yonelmedi').map(titleFor).filter(Boolean))]
 const areaCounts=domains.map(({id})=>({id,count:period.filter(o=>o.domain===id).length})).sort((a,b)=>a.count-b.count)
 const lowAreas=new Set(areaCounts.slice(0,2).map(x=>x.id));const ideas=activities.filter(a=>lowAreas.has(a.domain)&&!period.some(o=>o.activityId===a.id)).slice(0,5).map(a=>a.title)
 return {childLabel:options.anonymize?'Çocuğum':child.nickname,ageMonths:months,periodStart,periodEnd,generatedAt:new Date(),observationsCount:period.length,domains:domainReports,contexts,repeated:repeatDomains,retry,ideas,includeQuestions:options.includeQuestions,options}
}

export interface ReportBlock {kind:'title'|'meta'|'heading'|'body'|'quote';text:string}
export function reportBlocks(report:FamilyReport):ReportBlock[]{
 const blocks:ReportBlock[]=[{kind:'title',text:tr.reportTitle},{kind:'meta',text:`${report.childLabel} · ${tr.reportAge}: ${report.ageMonths} ay`},{kind:'meta',text:`${tr.nicePeriod}: ${niceDate(report.periodStart)} – ${niceDate(report.periodEnd)}`},{kind:'meta',text:`${tr.reportGenerated}: ${niceDate(report.generatedAt)}`},{kind:'body',text:tr.reportIntro},{kind:'heading',text:tr.reportPeriodSummary},{kind:'body',text:tr.reportCount.replace('{count}',String(report.observationsCount))},{kind:'body',text:`${tr.reportDomains}: ${report.domains.filter(d=>d.activities.length).map(d=>domains.find(x=>x.id===d.domain)?.title).join(', ')||'—'}`},{kind:'heading',text:tr.reportDomainHeading}]
 for(const item of report.domains){blocks.push({kind:'heading',text:domains.find(d=>d.id===item.domain)?.title||''});blocks.push({kind:'body',text:item.sentence});if(item.activities.length)blocks.push({kind:'body',text:`${tr.reportActivities}: ${item.activities.join(', ')}`});for(const note of item.notes)blocks.push({kind:'quote',text:`“${note}”`})}
 if(report.contexts.length){blocks.push({kind:'heading',text:tr.reportContextHeading});blocks.push({kind:'body',text:report.contexts.map(c=>`${c.label} (${c.count})`).join(' · ')})}
 if(report.repeated.length){blocks.push({kind:'heading',text:tr.reportRepeats});blocks.push({kind:'body',text:report.repeated.join(', ')})}
 if(report.retry.length){blocks.push({kind:'heading',text:tr.reportRetry});blocks.push({kind:'body',text:report.retry.join(', ')})}
 if(report.ideas.length){blocks.push({kind:'heading',text:tr.reportIdeas});blocks.push({kind:'body',text:report.ideas.join(' · ')})}
 if(report.includeQuestions){blocks.push({kind:'heading',text:tr.reportQuestions},{kind:'body',text:`• ${tr.reportNoQuestions1}`},{kind:'body',text:`• ${tr.reportNoQuestions2}`})}
 blocks.push({kind:'body',text:tr.reportDisclaimer});return blocks
}
export const formatReportDate=niceDate
