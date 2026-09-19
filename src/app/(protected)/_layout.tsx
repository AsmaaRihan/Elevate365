import { Redirect, Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../Contex/AuthContext/authContext';

export default function ProtectedLayout() {
  const { t } = useTranslation();

  const { isLoggedIn, isReady } = useAuth();

  if (!isReady) {
    return null;
  }

  if (!isLoggedIn) {
    return <Redirect href="/login" />;
  }
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false, title: t('home') }} />
      <Stack.Screen name="product" options={{ headerShown: false, title: t('products') }} />
    </Stack>
  );
}
