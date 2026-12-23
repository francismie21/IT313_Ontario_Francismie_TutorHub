import { TutorSession } from '@/types/tutoring';
export function hasConflict(candidate:TutorSession, bookedSessions:TutorSession[]):TutorSession|null {
 const start=candidate.start_time; const end=candidate.end_time;
 return bookedSessions.find(s=>s.id!==candidate.id&&s.day===candidate.day&&start<s.end_time&&end>s.start_time)??null;
}
