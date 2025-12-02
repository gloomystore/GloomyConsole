export interface ConsoleLog {
  type: 'log' | 'error' | 'warn' | 'info';
  message: string;
  timestamp: number;
}

export interface CodeSnippet {
  id: string;
  title: string;
  code: string;
  createdAt: number;
  updatedAt: number;
}

export interface LibraryInfo {
  name: string;
  url: string;
  version: string;
  enabled: boolean;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  fontSize: number;
  enableBabel: boolean;
  autoSave: boolean;
}
