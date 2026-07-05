import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Control, Controller, FieldPath, FieldValues, RegisterOptions } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleProp, TextInput, TextStyle, TouchableOpacity, View } from 'react-native';

interface FormInputProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  placeholder: string;
  styles: StyleProp<TextStyle>;
  rules?: RegisterOptions<T>;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
  secureTextEntry?: boolean;
}

const FormInput = <T extends FieldValues>({
  control,
  name,
  placeholder,
  styles,
  rules,
  autoCapitalize = 'none',
  autoCorrect = false,
  secureTextEntry = false,
}: FormInputProps<T>) => {
  const { i18n } = useTranslation();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isArabic = i18n.language === 'ar';

  return (
    <Controller
      rules={rules}
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <View style={{ flexDirection: 'row', alignItems: 'center', position: 'relative', width: '100%' }}>
          <TextInput
            style={[
              styles,
              { textAlign: isArabic ? 'right' : 'left', writingDirection: isArabic ? 'rtl' : 'ltr', flex: 1 },
            ]}
            onChangeText={onChange}
            value={value}
            placeholder={placeholder}
            autoCapitalize={autoCapitalize}
            autoCorrect={autoCorrect}
            secureTextEntry={secureTextEntry && !isPasswordVisible}
          />
          {secureTextEntry && (
            <TouchableOpacity
              onPress={() => setIsPasswordVisible(!isPasswordVisible)}
              style={{
                position: 'absolute',
                right: isArabic ? undefined : 12,
                left: isArabic ? 12 : undefined,
              }}
            >
              <Feather name={isPasswordVisible ? 'eye' : 'eye-off'} size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      )}
    />
  );
};

export default FormInput;
