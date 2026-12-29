import { Dimensions, FlatList, StatusBar, StyleSheet, Text, View } from 'react-native';

import { I18nextProvider } from 'react-i18next';

import { Product } from '@/src/api/productsResponse.dto';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import '../../../../ReactotronConfig';
import ProductListItem from '../../../components/ProductListItem';
import { useProducts } from '../../../hooks/products/useProducts';
import i18n from '../../../language';
import Colors from '../../../theme/colors';

export default function Index() {
  const router = useRouter();

  const { data, isLoading: loading, fetchNextPage } = useProducts();

  const products = data?.pages?.map((page) => page?.products).flat() || [];

  const productsByCategory = products.reduce((acc: Record<string, Product[]>, product) => {
    const category = product.category;

    acc[category] = [...(acc[category] ?? []), product];

    return acc;
  }, {});

  return (
    <SafeAreaView edges={['top']}>
      <StatusBar barStyle={'default'} />
      <I18nextProvider i18n={i18n}>
        <Text style={styles.title}>Welecom to ELeveate 365</Text>

        <View>
          <FlatList
            data={products}
            numColumns={2}
            keyExtractor={(item) => item?.title}
            key={'products_flat_list'}
            style={styles.flatListStyle}
            renderItem={({ item }) => {
              return (
                <ProductListItem
                  key={item?.title}
                  item={item}
                  onPress={() =>
                    router.push({
                      pathname: `/product/[productId]`,
                      params: {
                        productId: item?.id,
                      },
                    })
                  }
                />
              );
            }}
            onEndReached={() => fetchNextPage()}
            onEndReachedThreshold={0.5}
            refreshing={loading}
            onRefresh={() => console.warn('Refreshing...')}
          />
        </View>
      </I18nextProvider>
    </SafeAreaView>
  );
}

const deviceWidth = Dimensions.get('window').width;
const deviceHeight = Dimensions.get('window').height;
const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    alignSelf: 'center',
    padding: deviceWidth < 300 ? 6 : 10,
    margin: deviceWidth < 300 ? 10 : 15,
    borderRadius: 5,
    borderWidth: 2,
    color: Colors.secondary,
    borderColor: Colors.secondary,
    maxWidth: '50%',
    marginTop: deviceHeight < 300 ? 10 : 25,
  },
  flatListStyle: {
    alignContent: 'stretch',
    padding: 10,
  },
});
