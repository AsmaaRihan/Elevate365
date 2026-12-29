import api from './axiosConfig';
import { Product, ProductsResponse } from './productsResponse.dto';

export const getAllProducts = async (skip = 0): Promise<ProductsResponse> => {
  try {
    const res = await api.get('/products', { params: { skip } });

    return res.data;
  } catch (err) {
    console.log('products err', err);
    return Promise.reject(err);
  }
};

export const getProductsBySearch = async (searchQuery: string): Promise<ProductsResponse> => {
  try {
    const res = await api.get(`/products/search`, {
      params: {
        q: searchQuery,
      },
    });

    return res.data;
  } catch (err) {
    console.log('products search err', err);

    return Promise.reject(err);
  }
};

export const getProductsById = async (productId: string): Promise<Product> => {
  try {
    const res = await api.get(`/products/${productId}`);

    return res.data;
  } catch (err) {
    console.log('product Id err', err);
    return Promise.reject(err);
  }
};
