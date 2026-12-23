import { Category, TutorSession } from '@/types/tutoring';
export function filterSessions(sessions:TutorSession[], query:string, category:Category|'All'):TutorSession[] {
 const q=query.trim().toLowerCase();
 return sessions.filter(s=>(category==='All'||s.category===category)&&(!q||s.subject.toLowerCase().includes(q)||s.tutor.toLowerCase().includes(q)));
}
