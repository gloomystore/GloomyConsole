import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTO_SAVE_KEY = '@gloomyconsole:autosave';
const SNIPPETS_KEY = '@gloomyconsole:snippets';

export interface SavedSnippet {
  id: string;
  title: string;
  code: string;
  createdAt: number;
  updatedAt: number;
}

class StorageService {
  // 자동 저장
  async saveAutoSave(code: string): Promise<void> {
    try {
      await AsyncStorage.setItem(AUTO_SAVE_KEY, JSON.stringify({
        code,
        timestamp: Date.now(),
      }));
    } catch (error) {
      console.error('Failed to auto-save:', error);
    }
  }

  // 자동 저장 불러오기
  async loadAutoSave(): Promise<string | null> {
    try {
      const data = await AsyncStorage.getItem(AUTO_SAVE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        return parsed.code;
      }
      return null;
    } catch (error) {
      console.error('Failed to load auto-save:', error);
      return null;
    }
  }

  // 스니펫 저장
  async saveSnippet(title: string, code: string): Promise<SavedSnippet> {
    try {
      const snippets = await this.loadSnippets();
      const newSnippet: SavedSnippet = {
        id: Date.now().toString(),
        title,
        code,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      snippets.unshift(newSnippet);
      await AsyncStorage.setItem(SNIPPETS_KEY, JSON.stringify(snippets));
      return newSnippet;
    } catch (error) {
      console.error('Failed to save snippet:', error);
      throw error;
    }
  }

  // 스니펫 목록 불러오기
  async loadSnippets(): Promise<SavedSnippet[]> {
    try {
      const data = await AsyncStorage.getItem(SNIPPETS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to load snippets:', error);
      return [];
    }
  }

  // 스니펫 삭제
  async deleteSnippet(id: string): Promise<void> {
    try {
      const snippets = await this.loadSnippets();
      const filtered = snippets.filter(s => s.id !== id);
      await AsyncStorage.setItem(SNIPPETS_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error('Failed to delete snippet:', error);
      throw error;
    }
  }
}

export default new StorageService();
