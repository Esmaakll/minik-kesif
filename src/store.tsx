import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { AppData, Child, Observation } from './types'
const KEY='minik-kesif-v1'
const initial: AppData={child:null,observations:[],introSeen:false}
const reactionMigration:Record<string,Observation['reaction']>={cok_ilgilendi:'ilgiyle_katildi',kisa_ilgilendi:'bir_sure_katildi',ilgilenmedi:'bu_sefer_yonelmedi',istemedi:'bugun_istemedi'}
function readSavedData():AppData{try{const raw=localStorage.getItem(KEY);if(!raw)return initial;const saved=JSON.parse(raw) as Partial<AppData>;return {...initial,...saved,observations:(saved.observations||[]).map(o=>({...o,reaction:reactionMigration[o.reaction]||o.reaction,contexts:Array.isArray(o.contexts)?o.contexts:[]}))}}catch{return initial}}
interface Store { data:AppData; setChild:(child:Child)=>void; addObservation:(o:Observation)=>void; attachVideo:(id:string,videoId:string)=>void; removeObservation:(id:string)=>void; setIntroSeen:()=>void; markWeeklyViewed:()=>void; markFeedbackPromptShown:()=>void; markFeedbackNeverAsk:()=>void; markFeedbackDone:()=>void; reset:()=>void }
const Context=createContext<Store|null>(null)
export function StoreProvider({children}:{children:ReactNode}){
 const [data,setData]=useState<AppData>(readSavedData)
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(data))},[data])
 const value:Store={data,setChild:child=>setData(d=>({...d,child})),addObservation:o=>setData(d=>({...d,observations:[o,...d.observations]})),attachVideo:(id,videoId)=>setData(d=>({...d,observations:d.observations.map(o=>o.id===id?{...o,videoId}:o)})),removeObservation:id=>setData(d=>({...d,observations:d.observations.filter(o=>o.id!==id)})),setIntroSeen:()=>setData(d=>({...d,introSeen:true})),markWeeklyViewed:()=>setData(d=>d.weeklyViewed?d:{...d,weeklyViewed:true}),markFeedbackPromptShown:()=>setData(d=>d.feedbackPromptShown?d:{...d,feedbackPromptShown:true}),markFeedbackNeverAsk:()=>setData(d=>({...d,feedbackNeverAsk:true,feedbackPromptShown:true})),markFeedbackDone:()=>setData(d=>({...d,feedbackDone:true,feedbackPromptShown:true})),reset:()=>{localStorage.removeItem(KEY);setData(initial)}}
 return <Context.Provider value={value}>{children}</Context.Provider>
}
export function useStore(){const value=useContext(Context);if(!value)throw new Error('StoreProvider bulunamadı');return value}
