import axios from 'axios';

const BASE_URL = 'https://dummyjson.com';

export const getProducts = async (
  limit = 10,
  skip = 0,
) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/products?limit=${limit}&skip=${skip}`,
    );

    return response.data.products;
  } catch (error) {
    console.log('API ERROR:', error);
    return [];
  }
};