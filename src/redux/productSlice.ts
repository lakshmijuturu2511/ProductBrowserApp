import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {Product} from '../types/Product';

interface ProductState {
  products: Product[];
  favorites: Product[];
}

const initialState: ProductState = {
  products: [],
  favorites: [],
};

const productSlice = createSlice({
  name: 'products',

  initialState,

  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload;
    },

    addFavorite: (state, action: PayloadAction<Product>) => {
      const exists = state.favorites.find(
        item => item.id === action.payload.id,
      );

      if (!exists) {
        state.favorites.push(action.payload);
      }
    },

    removeFavorite: (state, action: PayloadAction<number>) => {
      state.favorites = state.favorites.filter(
        item => item.id !== action.payload,
      );
    },
  },
});

export const {
  setProducts,
  addFavorite,
  removeFavorite,
} = productSlice.actions;

export default productSlice.reducer;