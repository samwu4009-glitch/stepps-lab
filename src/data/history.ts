import type { Language, PlatformId } from './steppsData';
import type {
  AnalyzeResult,
  TransmuteResult,
} from './workspaceData';
import type { HistoryKind, Json } from '../types/database.types';

export type SaveHistoryInput =
  | {
      kind: 'draft';
      sourceText: string;
      language: Language;
    }
  | {
      kind: 'analysis';
      sourceText: string;
      language: Language;
      result: AnalyzeResult;
      targetPlatform: PlatformId | 'all';
    }
  | {
      kind: 'transmute';
      sourceText: string;
      language: Language;
      result: TransmuteResult;
      tone: 'editorial' | 'punchy' | 'narrative';
    };

export interface HistoryRecord {
  id: string;
  user_id: string;
  kind: HistoryKind;
  source_text: string;
  language: Language;
  target_platform: string | null;
  tone: string | null;
  result: Json | null;
  created_at: string;
}

export function toJson(value: object): Json {
  return JSON.parse(JSON.stringify(value)) as Json;
}
