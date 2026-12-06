import * as Haptics from 'expo-haptics';
export function successFeedback() { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(()=>{}); }
