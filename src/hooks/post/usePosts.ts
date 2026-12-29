import { useQuery } from '@tanstack/react-query';
import { getAllProducts } from '../../api/ProductsApi';

export const usePosts = () => {
  const fetchPosts = async ({ pageParam = 0 }) => {
    return await getAllProducts(pageParam);
  };

  return useQuery({
    queryKey: ['posts'],
    queryFn: () => fetchPosts({ pageParam: 0 }),
  });
};
