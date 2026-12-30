import type { SaveHistoryInput, HistoryRecord } from '../data/history';
import { toJson } from '../data/history';
import { supabase } from './supabase';

function requireSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured for this deployment.');
  }
  return supabase;
}

export async function saveHistoryRecord(input: SaveHistoryInput) {
  const client = requireSupabase();
  const { error } = await client.from('user_history').insert({
    kind: input.kind,
    source_text: input.sourceText,
    language: input.language,
    target_platform:
      input.kind === 'analysis' ? input.targetPlatform : null,
    tone: input.kind === 'transmute' ? input.tone : null,
    result: input.kind === 'draft' ? null : toJson(input.result),
  });
  if (error) throw error;
}

export async function listHistoryRecords(userId: string) {
  const client = requireSupabase();
  const { data, error } = await client
    .from('user_history')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(100);
  if (error) throw error;
  return data satisfies HistoryRecord[];
}

export async function deleteHistoryRecord(id: string, userId: string) {
  const client = requireSupabase();
  const { error } = await client
    .from('user_history')
    .delete()
    .eq('id', id)
    .eq('user_id', userId);
  if (error) throw error;
}
