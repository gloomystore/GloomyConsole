// 다크 테마 색상 (매우 약간의 보라빛이 감도는 무채색)
export const darkColors = {
  background: '#0d0d0f',      // 가장 어두운 배경
  surface: '#141416',          // 카드/섹션 배경
  surfaceLight: '#1a1a1e',     // 약간 밝은 표면
  border: '#2a2a30',           // 테두리
  textPrimary: '#e8e8ec',      // 주요 텍스트
  textSecondary: '#8a8a94',    // 보조 텍스트
  accent: '#9d8cff',           // 악센트 (연한 보라)
  accentMuted: '#6b5fb8',      // 음소거된 악센트
};

// 라이트 테마 색상
export const lightColors = {
  background: '#f5f5f7',       // 밝은 배경
  surface: '#ffffff',          // 카드/섹션 배경
  surfaceLight: '#e8e8ec',     // 약간 어두운 표면
  border: '#d0d0d8',           // 테두리
  textPrimary: '#1a1a1e',      // 주요 텍스트
  textSecondary: '#6a6a74',    // 보조 텍스트
  accent: '#7b68ee',           // 악센트 (보라)
  accentMuted: '#9d8cff',      // 음소거된 악센트
};

export type ThemeColors = typeof darkColors;
export type ThemeMode = 'dark' | 'light';

// 기본 내보내기 (하위 호환성)
export const colors = darkColors;
