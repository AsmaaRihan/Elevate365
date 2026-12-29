import { Ionicons } from '@expo/vector-icons';
import * as _ from 'lodash';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  StyleSheet,
  TextInput,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchList from '../../../components/searchList';
import useSearchProductDetails from '../../../hooks/products/useSearchProduct';
import colors from '../../../theme/colors';

const SearchBar = () => {
  const { t } = useTranslation();
  const [searchWord, setSearchWord] = useState<string>('');
  const { data: searchProducts, isLoading } = useSearchProductDetails(searchWord);

  useEffect(() => {
    setSearchWord('');
  }, []);

  return (
    <SafeAreaView>
      <KeyboardAvoidingView>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={22} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder={t('search_product')}
            placeholderTextColor={colors.textSecondary}
            autoFocus
            onChangeText={_.debounce((text: string) => {
              setSearchWord(text);
            }, 300)}
            keyboardAppearance="dark"
          />
        </View>
        {searchProducts?.products?.length && <SearchList searchProducts={searchProducts?.products} />}
        {isLoading && <ActivityIndicator animating />}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 12,
    margin: 10,
    paddingHorizontal: 12,
    borderColor: colors.primary,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 16,
    color: colors.text,
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
});
