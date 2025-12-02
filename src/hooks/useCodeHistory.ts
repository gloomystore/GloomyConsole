import { useState, useCallback, useRef } from 'react';

interface HistoryState {
  past: string[];
  present: string;
  future: string[];
}

const DEBOUNCE_DELAY = 3000; // 3초 디바운스
const MAX_HISTORY = 50;

export const useCodeHistory = (initialCode: string) => {
  const [history, setHistory] = useState<HistoryState>({
    past: [],
    present: initialCode,
    future: [],
  });

  // 현재 코드 값 (디바운스 전)
  const currentCodeRef = useRef(initialCode);
  // 디바운스 타이머
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // 마지막으로 히스토리에 저장된 코드
  const lastSavedCodeRef = useRef(initialCode);

  const updateCode = useCallback((newCode: string) => {
    // 현재 코드 즉시 업데이트 (UI 반영용)
    currentCodeRef.current = newCode;

    // 같은 코드면 무시
    if (lastSavedCodeRef.current === newCode) {
      return;
    }

    // 기존 타이머 취소
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // 3초 후 히스토리에 저장
    debounceTimerRef.current = setTimeout(() => {
      const codeToSave = currentCodeRef.current;

      // 마지막 저장된 코드와 같으면 무시
      if (lastSavedCodeRef.current === codeToSave) {
        return;
      }

      setHistory(prev => {
        const newPast = [...prev.past, prev.present];
        // 50개 제한
        if (newPast.length > MAX_HISTORY) {
          newPast.shift();
        }

        return {
          past: newPast,
          present: codeToSave,
          future: [], // 새로운 변경 시 future 초기화
        };
      });

      lastSavedCodeRef.current = codeToSave;
    }, DEBOUNCE_DELAY);
  }, []);

  const undo = useCallback(() => {
    setHistory(prev => {
      if (prev.past.length === 0) return prev;

      const newPast = [...prev.past];
      const newPresent = newPast.pop()!;

      return {
        past: newPast,
        present: newPresent,
        future: [prev.present, ...prev.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setHistory(prev => {
      if (prev.future.length === 0) return prev;

      const newFuture = [...prev.future];
      const newPresent = newFuture.shift()!;

      return {
        past: [...prev.past, prev.present],
        present: newPresent,
        future: newFuture,
      };
    });
  }, []);

  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  return {
    code: history.present,
    updateCode,
    undo,
    redo,
    canUndo,
    canRedo,
  };
};
