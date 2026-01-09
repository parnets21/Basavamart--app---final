import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import api from "../../utils/api"

const initialState = {
  items: [],
  totalQuantity: 0,
  status: "idle", // idle | loading | succeeded | failed
  error: null,
}

export const fetchEnquiryCart = createAsyncThunk("enquiry/getMemberEnquiry", async ({ token }, { rejectWithValue }) => {
  try {
    const response = await api.get("/enquiry/getMemberEnquiry", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    console.log(response,"member enquiry..................................")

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
export const removeItemFromEnquiry = createAsyncThunk(
  "enquiry/remove",
  async ({ token, itemId }, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/enquiry/remove/${itemId}`, {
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
export const updateItemEnquiryQuantity = createAsyncThunk(
  "enquiry/updateQuantityEnquiry",
  async ({ token, itemId, newQuantity }, { rejectWithValue }) => {
    try {
      const response = await api.put(
        "/enquiry/updateQuantityEnquiry",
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

export const addToEnquiry = createAsyncThunk("/enquiry/addmemberenquiry", async ({ token, cartItems }, { rejectWithValue }) => {
  try {
    const response = await api.post(
      "/enquiry/addmemberenquiry",
      { cartItems },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
    console.log(response,"member enquiry..................................")
    return response.data
  } catch (error) {
    console.error("Add to cart error:", error)
    return rejectWithValue(error.response?.data?.message || error.message || "Failed to add item to cart")
  }
})

export const selectEnquiryLength = (state) => state.enquiry.items.length

const enquirySlice = createSlice({
  name: "enquiry",
  initialState,
  reducers: {
    addItemToEnquiry(state, action) {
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
    removeEnquiryItem(state, action) {
      const itemId = action.payload
      state.items = state.items.filter((item) => item._id !== itemId)
      state.totalQuantity = state.items.reduce((total, item) => total + item.variant.qty, 0)
    },
    updateEnquiryQuantity(state, action) {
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
      .addCase(fetchEnquiryCart.fulfilled, (state, action) => {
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
      .addCase(fetchEnquiryCart.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(fetchEnquiryCart.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload
      })
      .addCase(addToEnquiry.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(addToEnquiry.fulfilled, (state, action) => {
        if (action.payload && action.payload.cart) {
          state.items = action.payload.cart.items
          state.totalQuantity = action.payload.cart.items.reduce((sum, item) => sum + item.variant.qty, 0)
        }
        state.status = "succeeded"
        state.error = null
      })
      .addCase(addToEnquiry.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload
      })
      .addCase(removeItemFromEnquiry.fulfilled, (state, action) => {
        if (action.payload) {
          state.items = action.payload // Updated cart items
          state.totalQuantity = action.payload.reduce((total, item) => total + item.variant.qty, 0)
        }
        state.error = null
      })
      .addCase(removeItemFromEnquiry.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(updateItemEnquiryQuantity.fulfilled, (state, action) => {
        if (action.payload) {
          state.items = action.payload // Updated cart items
          state.totalQuantity = action.payload.reduce((total, item) => total + item.variant.qty, 0)
        }
        state.error = null
      })
      .addCase(updateItemEnquiryQuantity.rejected, (state, action) => {
        state.error = action.payload
      })
  },
})

export const { addItemToEnquiry, removeEnquiryItem, updateEnquiryQuantity, clearError } = enquirySlice.actions
export default enquirySlice.reducer
