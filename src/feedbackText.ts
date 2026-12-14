import { tr } from './data/tr'

type Answer='evet'|'kismen'|'hayir'|''
export interface FeedbackDraft { rating:number; answers:Record<string,Answer>; reportAvailable:boolean; lowNote:string; liked:string; improve:string; contact:string }
export function buildFeedbackText(draft:FeedbackDraft){
 const lines=[tr.appName+' — '+tr.feedbackTitle]
 if(draft.rating)lines.push(`${tr.feedbackRating}: ${draft.rating}/5`)
 const questions=[['easy',tr.feedbackEasy],['games',tr.feedbackGames],['language',tr.feedbackLanguage],['report',tr.feedbackReport]] as const
 for(const [key,label] of questions){if(key==='report'&&!draft.reportAvailable)continue;const answer=draft.answers[key];if(answer)lines.push(`${label}: ${tr.answerLabels[answer]}`)}
 if(draft.rating>0&&draft.rating<3&&draft.lowNote.trim())lines.push(`${tr.feedbackHard}: ${draft.lowNote.trim()}`)
 if(draft.liked.trim())lines.push(`${tr.feedbackLiked}: ${draft.liked.trim()}`)
 if(draft.improve.trim())lines.push(`${tr.feedbackImprove}: ${draft.improve.trim()}`)
 if(draft.contact.trim())lines.push(`${tr.feedbackContact}: ${draft.contact.trim()}`)
 return lines.join('\n')
}
