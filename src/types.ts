export type Domain = 'iletisim' | 'hareket' | 'merak' | 'hayal' | 'sosyal' | 'muzik'
export type Reaction = 'ilgiyle_katildi' | 'bir_sure_katildi' | 'bu_sefer_yonelmedi' | 'bugun_istemedi'
export type Context = 'yorgun' | 'ac_uykusuz' | 'kalabalik_ortam' | 'yeni_malzeme' | 'yeni_etkinlik' | 'yetiskin_esliginde' | 'kendi_basina'
export interface Child { id: string; nickname: string; birthMonth: number; birthYear: number; createdAt: string }
export interface Activity { id: string; domain: Domain; title: string; ageGroup: '0-2'|'3-4'|'5-6'; durationMin: number; materials: string[]; steps: string[]; observationTips: string[]; safetyNote?: string }
export interface Observation { id: string; childId: string; activityId?: string; customActivity?: string; videoId?: string; domain: Domain; reaction: Reaction; contexts: Context[]; note?: string; date: string }
export interface AppData { child: Child | null; observations: Observation[]; introSeen: boolean; weeklyViewed?: boolean; feedbackPromptShown?: boolean; feedbackNeverAsk?: boolean; feedbackDone?: boolean }
