import {filterSessions} from '@/utils/filterSessions';import {hasConflict} from '@/utils/hasConflict';import {distanceM} from '@/utils/distance';import {starterSessions} from '@/data/sessions';
describe('TutorHub utilities',()=>{   
 test('filters by subject without case sensitivity',()=>expect(filterSessions(starterSessions,'data structures','All')).toHaveLength(1));   
 test('filters by tutor',()=>expect(filterSessions(starterSessions,'ana cruz','All')).toHaveLength(1));
 test('combines category and query',()=>expect(filterSessions(starterSessions,'web','Programming')).toHaveLength(1));
 test('returns no matches for unrelated search',()=>expect(filterSessions(starterSessions,'xyz','All')).toHaveLength(0));
 test('detects overlapping session times',()=>expect(hasConflict(starterSessions[1], [starterSessions[0]])?.id).toBe(1));
 test('does not treat touching times as conflict',()=>expect(hasConflict({...starterSessions[0],start_time:'13:00',end_time:'14:30'},[{...starterSessions[0],id:99,start_time:'14:30',end_time:'16:00'}])).toBeNull());
 test('does not conflict across days',()=>expect(hasConflict({...starterSessions[0],day:'Tue'},[starterSessions[0]])).toBeNull());
 test('returns null for empty booked sessions',()=>expect(hasConflict(starterSessions[0],[])).toBeNull());
 test('distance between identical coordinates is zero',()=>expect(distanceM(8.45,124.63,8.45,124.63)).toBe(0));
});
