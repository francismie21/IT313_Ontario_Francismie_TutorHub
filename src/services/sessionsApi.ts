import { starterSessions } from '@/data/sessions';
import { supabase } from '@/services/supabase';
import { TutorSession } from '@/types/tutoring';

export async function getSessions(): Promise<TutorSession[]> {
  if (!supabase) return starterSessions;

  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .order('id');

  if (error) {
    console.log('SUPABASE ERROR:', error.message, error.details);
    throw error;
  }

  return (data ?? []) as TutorSession[];
}
