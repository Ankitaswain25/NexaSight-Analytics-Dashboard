import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProducts } from '../api/products';

export const getProducts = createAsyncThunk('products/getProducts', async () => {
  const data = await fetchProducts();
  return data;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getProducts.pending, (state) => { state.status = 'loading'; })
           .addCase(getProducts.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload; })
           .addCase(getProducts.rejected, (state) => { state.status = 'failed'; });
  }
});

export default productsSlice.reducer;
