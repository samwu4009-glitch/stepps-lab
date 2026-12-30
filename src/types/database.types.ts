export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type HistoryKind = 'draft' | 'analysis' | 'transmute';
export type SupportedLanguage = 'en' | 'zh-CN' | 'zh-TW';

export interface Database {
  public: {
    Tables: {
      reference_content: {
        Row: {
          id: string;
          category: 'principle' | 'platform';
          position: number;
          title_en: string;
          title_zh_cn: string;
          title_zh_tw: string;
          summary_en: string;
          summary_zh_cn: string;
          summary_zh_tw: string;
          details: Json;
          updated_at: string;
        };
        Insert: {
          id: string;
          category: 'principle' | 'platform';
          position?: number;
          title_en: string;
          title_zh_cn: string;
          title_zh_tw: string;
          summary_en: string;
          summary_zh_cn: string;
          summary_zh_tw: string;
          details?: Json;
          updated_at?: string;
        };
        Update: {
          id?: string;
          category?: 'principle' | 'platform';
          position?: number;
          title_en?: string;
          title_zh_cn?: string;
          title_zh_tw?: string;
          summary_en?: string;
          summary_zh_cn?: string;
          summary_zh_tw?: string;
          details?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      user_history: {
        Row: {
          id: string;
          user_id: string;
          kind: HistoryKind;
          source_text: string;
          language: SupportedLanguage;
          target_platform: string | null;
          tone: string | null;
          result: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string;
          kind: HistoryKind;
          source_text: string;
          language: SupportedLanguage;
          target_platform?: string | null;
          tone?: string | null;
          result?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          kind?: HistoryKind;
          source_text?: string;
          language?: SupportedLanguage;
          target_platform?: string | null;
          tone?: string | null;
          result?: Json | null;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      history_kind: HistoryKind;
    };
    CompositeTypes: Record<string, never>;
  };
}
