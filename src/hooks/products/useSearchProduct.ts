import { useQuery } from '@tanstack/react-query';
import { getProductsBySearch } from '../../api/ProductsApi';

const useSearchProductDetails = (text: string) => {
  const fetchProductDetails = async (text: string) => await getProductsBySearch(text);

  return useQuery({
    queryKey: ['searchProductDetails', text],
    queryFn: () => fetchProductDetails(text),
    enabled: !!text,
  });
};
export default useSearchProductDetails;
