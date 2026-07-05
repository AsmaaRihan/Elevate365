import colors from '@/src/theme/colors';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FormInput from '../components/formInput';
import { useAuth } from '../Contex/AuthContext/authContext';
import { mapLoginErrorToMessage } from '../utils/loginErrorMessages';

type LoginFormData = {
  username: string;
  password: string;
};

export default function LoginScreen() {
  const { t } = useTranslation();
  const [loginErrorMessage, setLoginErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { logIn } = useAuth();

  const onSubmit = async (data: LoginFormData) => {
    try {
      setIsLoading(true);
      setLoginErrorMessage('');

      await logIn({ username: data.username, password: data.password });
    } catch (error) {
      const message = mapLoginErrorToMessage(error, t);

      setLoginErrorMessage(message);
    }

    setIsLoading(false);
  };

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<LoginFormData>({ defaultValues: { username: '', password: '' } });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Elevate 365</Text>

      {isLoading ? (
        <ActivityIndicator style={styles.loadingStyle} animating color={colors.primary} />
      ) : (
        <>
          <FormInput
            control={control}
            name="username"
            placeholder={t('username')}
            styles={styles.input}
            rules={{ required: true }}
          />

          <FormInput
            control={control}
            name="password"
            placeholder={t('password')}
            styles={styles.input}
            rules={{ required: true }}
            secureTextEntry
          />

          <TouchableOpacity
            disabled={!isValid || isLoading}
            style={[styles.button, (!isValid || isLoading) && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
          >
            <Text style={styles.buttonText}>{t('login')}</Text>
          </TouchableOpacity>
          {loginErrorMessage ? <Text style={styles.errorText}>{loginErrorMessage}</Text> : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    color: colors.primary,
  },
  input: {
    width: '100%',
    height: 48,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: 'transparent',
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: colors.border,
    opacity: 0.5,
  },
  buttonText: {
    color: colors.background,
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorText: {
    color: colors.error,
    alignSelf: 'flex-start',
    paddingVertical: 10,
  },
  loadingStyle: { padding: 50 },
});
