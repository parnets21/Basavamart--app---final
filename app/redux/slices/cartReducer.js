/* import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import api from '../../utils/api';

const initialState = {
  items: [],
  totalQuantity: 0,
  status: 'idle', // idle | loading | succeeded | failed
};

export const fetchCart = createAsyncThunk(
  'cart/getCart',
  async ({token}, {rejectWithValue}) => {
    try {
      const response = await api.get('/cart/getCart', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // If the cart data is returned, return it
      if (response.status === 200) {
        return response.data; // Cart items
      }
    } catch (error) {
      if (error.response && error.response.status === 400) {
        // If the cart is not found, return an empty cart
        return {items: []};
      }
      // Handle other errors
      return rejectWithValue(error.response?.data || 'Failed to fetch cart');
    }
  },
);

// Async action to remove an item from the cart
export const removeItemFromCart = createAsyncThunk(
  'cart/removeItem',
  async ({token, itemId}, {rejectWithValue}) => {
    try {
      const response = await api.delete(`/cart/remove/${itemId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.items; // Updated cart items
    } catch (error) {
      console.error(error.message);
      return rejectWithValue(error.response?.data || 'Failed to remove item');
    }
  },
);

// Async action to update item quantity
export const updateItemQuantity = createAsyncThunk(
  'cart/updateQuantity',
  async ({token, itemId, newQuantity}) => {
    try {
      const response = await api.put(
        '/cart/updateQuantity',
        {itemId, newQuantity},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return response.data.cart.items; // Updated cart items
    } catch (error) {
      console.error(error);
    }
  },
);

export const addToCart = createAsyncThunk(
  'cart/add',
  async ({token, cartItems}) => {
    // console.log(token,cartItems)
    try {
      const response = await api.post(
        '/cart/add',
        {cartItems},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      return response.data;
    } catch (error) {
      console.log(error.message);
    }
  },
);

export const selectCartLength = state => state.cart.items.length;

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItemToCart(state, action) {
      const newItem = action.payload;
      const existingItem = state.items.find(
        item =>
          item.productId === newItem.productId &&
          item.variant.hsn === newItem.variant.hsn,
      );

      if (existingItem) {
        existingItem.variant.qty += newItem.variant.qty;
        existingItem.totalPrice =
          existingItem.variant.qty * existingItem.variant.price;
      } else {
        state.items.push(newItem);
      }

      state.totalQuantity += newItem.variant.qty;
    },
    removeItem(state, action) {
      const itemId = action.payload;
      state.items = state.items.filter(item => item._id !== itemId);
      state.totalQuantity = state.items.reduce(
        (total, item) => total + item.variant.qty,
        0,
      );
    },
    updateQuantity(state, action) {
      const {itemId, newQuantity} = action.payload;
      const item = state.items.find(item => item._id === itemId);
      if (item) {
        item.variant.qty = newQuantity;
        item.totalPrice = newQuantity * item.variant.price;
        state.totalQuantity = state.items.reduce(
          (total, item) => total + item.variant.qty,
          0,
        );
      }
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        if (action.payload) {
          // If the cart is empty (items array is empty), set the state accordingly
          if (action.payload.items.length === 0) {
            state.items = [];
            state.totalQuantity = 0;
          } else {
            state.items = action.payload.items; // Set fetched items
            state.totalQuantity = action.payload.items.reduce(
              (sum, item) => sum + item.variant.qty,
              0,
            );
          }
          state.status = 'succeeded'; // Update status
        }
      })
      .addCase(fetchCart.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchCart.rejected, state => {
        state.status = 'failed';
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        if (action.payload && action.payload.cart) {
          state.items = action.payload.cart.items;
          state.totalQuantity = action.payload.cart.items.reduce(
            (sum, item) => sum + item.variant.qty,
            0,
          );
        }
      })
      .addCase(removeItemFromCart.fulfilled, (state, action) => {
        if (action.payload) {
          state.items = action.payload; // Updated cart items
          state.totalQuantity = action.payload.reduce(
            (total, item) => total + item.variant.qty,
            0,
          );
        }
      })
      .addCase(updateItemQuantity.fulfilled, (state, action) => {
        if (action.payload) {
          state.items = action.payload; // Updated cart items
          state.totalQuantity = action.payload.reduce(
            (total, item) => total + item.variant.qty,
            0,
          );
        }
      });
  },
});

export const {addItemToCart, removeItem, updateQuantity} = cartSlice.actions;
export default cartSlice.reducer;
 */



import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import api from "../../utils/api"

const initialState = {
  items: [],
  totalQuantity: 0,
  status: "idle", // idle | loading | succeeded | failed
  error: null,
}

export const fetchCart = createAsyncThunk("cart/getCart", async ({ token }, { rejectWithValue }) => {
  try {
    const response = await api.get("/cart/getCart", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    // If the cart data is returned, return it
    if (response.status === 200) {
      return response.data // Cart items
    }
  } catch (error) {
    if (error.response && error.response.status === 400) {
      // If the cart is not found, return an empty cart
      return { items: [] }
    }
    // Handle other errors
    return rejectWithValue(error.response?.data || "Failed to fetch cart")
  }
})

// Async action to remove an item from the cart
export const removeItemFromCart = createAsyncThunk(
  "cart/removeItem",
  async ({ token, itemId }, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/cart/remove/${itemId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      return response.data.items // Updated cart items
    } catch (error) {
      console.error(error.message)
      return rejectWithValue(error.response?.data || "Failed to remove item")
    }
  },
)

// Async action to update item quantity
export const updateItemQuantity = createAsyncThunk(
  "cart/updateQuantity",
  async ({ token, itemId, newQuantity }, { rejectWithValue }) => {
    try {
      const response = await api.put(
        "/cart/updateQuantity",
        { itemId, newQuantity },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )
      return response.data.cart.items // Updated cart items
    } catch (error) {
      console.error(error)
      return rejectWithValue(error.response?.data || "Failed to update quantity")
    }
  },
)

export const addToCart = createAsyncThunk("cart/add", async ({ token, cartItems }, { rejectWithValue }) => {
  try {
    const response = await api.post(
      "/cart/add",
      { cartItems },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
    return response.data
  } catch (error) {
    console.error("Add to cart error:", error)
    return rejectWithValue(error.response?.data?.message || error.message || "Failed to add item to cart")
  }
})

export const selectCartLength = (state) => state.cart.items.length

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItemToCart(state, action) {
      const newItem = action.payload
      const existingItem = state.items.find(
        (item) => item.productId === newItem.productId && item.variant.hsn === newItem.variant.hsn,
      )

      if (existingItem) {
        existingItem.variant.qty += newItem.variant.qty
        existingItem.totalPrice = existingItem.variant.qty * existingItem.variant.price
      } else {
        state.items.push(newItem)
      }

      state.totalQuantity += newItem.variant.qty
    },
    removeItem(state, action) {
      const itemId = action.payload
      state.items = state.items.filter((item) => item._id !== itemId)
      state.totalQuantity = state.items.reduce((total, item) => total + item.variant.qty, 0)
    },
    updateQuantity(state, action) {
      const { itemId, newQuantity } = action.payload
      const item = state.items.find((item) => item._id === itemId)
      if (item) {
        item.variant.qty = newQuantity
        item.totalPrice = newQuantity * item.variant.price
        state.totalQuantity = state.items.reduce((total, item) => total + item.variant.qty, 0)
      }
    },
    clearError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        if (action.payload) {
          // If the cart is empty (items array is empty), set the state accordingly
          if (action.payload.items.length === 0) {
            state.items = []
            state.totalQuantity = 0
          } else {
            state.items = action.payload.items // Set fetched items
            state.totalQuantity = action.payload.items.reduce((sum, item) => sum + item.variant.qty, 0)
          }
          state.status = "succeeded" // Update status
          state.error = null
        }
      })
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload
      })
      .addCase(addToCart.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        if (action.payload && action.payload.cart) {
          state.items = action.payload.cart.items
          state.totalQuantity = action.payload.cart.items.reduce((sum, item) => sum + item.variant.qty, 0)
        }
        state.status = "succeeded"
        state.error = null
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload
      })
      .addCase(removeItemFromCart.fulfilled, (state, action) => {
        if (action.payload) {
          state.items = action.payload // Updated cart items
          state.totalQuantity = action.payload.reduce((total, item) => total + item.variant.qty, 0)
        }
        state.error = null
      })
      .addCase(removeItemFromCart.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(updateItemQuantity.fulfilled, (state, action) => {
        if (action.payload) {
          state.items = action.payload // Updated cart items
          state.totalQuantity = action.payload.reduce((total, item) => total + item.variant.qty, 0)
        }
        state.error = null
      })
      .addCase(updateItemQuantity.rejected, (state, action) => {
        state.error = action.payload
      })
  },
})

export const { addItemToCart, removeItem, updateQuantity, clearError } = cartSlice.actions
export default cartSlice.reducer
