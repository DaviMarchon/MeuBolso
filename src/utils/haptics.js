import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export async function successFeedback() {
  try {
    if (Platform.OS === 'android') {
      await Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Confirm);
    } else {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  } catch (error) {
    console.warn('MeuBolso: falha no feedback tátil.', error);
  }
}