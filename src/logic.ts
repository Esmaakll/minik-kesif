import type { Activity, Domain, Observation } from './types'
import { domains } from './data/domains'
export const daysAgo=(n:number)=>Date.now()-n*86400000
export const reportable=(o:Observation)=>o.reaction!=='bugun_istemedi'
export function currentWeekObservations(observations:Observation[]){return observations.filter(o=>reportable(o)&&new Date(o.date).getTime()>daysAgo(7))}
export function weeklyHighlights(observations:Observation[]){return domains.map(d=>({d,total:observations.filter(o=>o.domain===d.id).length,joined:observations.filter(o=>o.domain===d.id&&(o.reaction==='ilgiyle_katildi'||o.reaction==='bir_sure_katildi')).length})).filter(item=>item.total>=3&&item.joined>0)}
export function todaysActivity(activities:Activity[],observations:Observation[]){
 const played=new Set(observations.filter(o=>reportable(o)&&new Date(o.date).getTime()>daysAgo(7)).map(o=>o.activityId).filter(Boolean))
 let pool=activities.filter(a=>!played.has(a.id));if(!pool.length)pool=activities
 const counts=Object.fromEntries(domains.map(d=>[d.id,observations.filter(o=>reportable(o)&&o.domain===d.id&&new Date(o.date).getTime()>daysAgo(14)).length])) as Record<Domain,number>
 const min=Math.min(...Object.values(counts));const preferred=pool.filter(a=>counts[a.domain]===min);pool=preferred.length?preferred:pool
 const day=Math.floor(Date.now()/86400000);return pool[day%pool.length]
}
export function weeklyIdeas(activities:Activity[],observations:Observation[]){
 const recent=observations.filter(o=>reportable(o)&&new Date(o.date).getTime()>daysAgo(14));const counts=Object.fromEntries(domains.map(d=>[d.id,recent.filter(o=>o.domain===d.id).length])) as Record<Domain,number>
 const ordered=[...domains].sort((a,b)=>counts[a.id]-counts[b.id]);const chosen=new Set(ordered.slice(0,2).map(d=>d.id))
 return activities.filter(a=>chosen.has(a.domain)&&!recent.some(o=>o.activityId===a.id)).slice(0,2).length?activities.filter(a=>chosen.has(a.domain)&&!recent.some(o=>o.activityId===a.id)).slice(0,2):activities.filter(a=>chosen.has(a.domain)).slice(0,2)
}
export function ageInYears(month:number,year:number){const now=new Date();return (now.getFullYear()-year)*12+now.getMonth()+1-month}
