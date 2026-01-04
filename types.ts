
export interface Language {
  code: string;
  name: string;
  native: string;
}

export interface ExampleSentence {
  original: string;
  translation: string;
}

export interface DictionaryEntry {
  id: string;
  term: string;
  definition: string;
  imageUrl: string;
  examples: ExampleSentence[];
  usageNote: string;
  timestamp: number;
}

export interface NotebookItem extends DictionaryEntry {}

export type ViewState = 'HOME' | 'SEARCH_RESULT' | 'NOTEBOOK' | 'STUDY' | 'STORY';
