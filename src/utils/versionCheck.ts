import { Alert, Linking } from 'react-native';
// @ts-ignore
import { version as CURRENT_VERSION } from '@root/package.json';

const VERSION_URL = 'https://gloomystore.github.io/gloomy-console-versions/latest.json';

interface VersionInfo {
  version: string;
  playStoreUrl: string;
}

// 버전 비교 (semver 형식: x.y.z)
const compareVersions = (current: string, latest: string): number => {
  const currentParts = current.split('.').map(Number);
  const latestParts = latest.split('.').map(Number);

  for (let i = 0; i < 3; i++) {
    const curr = currentParts[i] || 0;
    const lat = latestParts[i] || 0;
    if (lat > curr) return 1;  // 업데이트 필요
    if (lat < curr) return -1; // 현재 버전이 더 높음
  }
  return 0; // 동일
};

export const checkForUpdate = async (): Promise<void> => {
  try {
    const response = await fetch(VERSION_URL, {
      headers: {
        'Cache-Control': 'no-cache',
      },
    });

    if (!response.ok) return;

    const data: VersionInfo = await response.json();

    if (compareVersions(CURRENT_VERSION, data.version) > 0) {
      Alert.alert(
        '업데이트 안내',
        `새로운 버전(${data.version})이 있습니다.\n업데이트하시겠습니까?`,
        [
          { text: '나중에', style: 'cancel' },
          {
            text: '업데이트',
            onPress: () => Linking.openURL(data.playStoreUrl),
          },
        ]
      );
    }
  } catch (error) {
    // 네트워크 오류 시 무시 (오프라인 상태에서도 앱 사용 가능)
    console.log('Version check failed:', error);
  }
};

export const getCurrentVersion = (): string => CURRENT_VERSION;
