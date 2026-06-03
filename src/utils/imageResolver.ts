import { ImageSourcePropType } from 'react-native';

/**
 * Resolves a profile image URL/path to the appropriate React Native Image source.
 * Handles both remote HTTP URLs and local assets.
 */
export function resolveProfileImage(url: string | number | null | undefined): ImageSourcePropType {
  if (!url) {
    return require('../../assets/pfp.png');
  }
  
  if (typeof url === 'string' && (url.startsWith('http://') || url.startsWith('https://'))) {
    return { uri: url };
  }
  
  if (typeof url === 'number') {
    return url;
  }
  
  // Default fallback to the local pfp.png asset
  return require('../../assets/pfp.png');
}
