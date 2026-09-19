import { useQuery } from '@tanstack/react-query';
import { getProductsById } from '../../api/ProductsApi';

const useProductDetails = (productId: string) => {
  const fetchProductDetails = async (productId: string) => await getProductsById(productId);

  return useQuery({
    queryKey: ['productDetails', productId],
    queryFn: () => fetchProductDetails(productId),
    enabled: !!productId,
  });
};
export default useProductDetails;
