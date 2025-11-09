import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { subscribeEmail } from '@/services/strapiService'

interface SubscriptionState {
  email: string
  loading: boolean
  error: string | null
  success: boolean
}

const initialState: SubscriptionState = {
  email: '',
  loading: false,
  error: null,
  success: false
}

// Async thunk for subscription
export const subscribeToNewsletter = createAsyncThunk(
  'subscription/subscribe',
  async (email: string, { rejectWithValue }) => {
    try {
      const response = await subscribeEmail(email)
      return response
    } catch (error: any) {
      if (error.response?.status === 400) {
        return rejectWithValue('DUPLICATE_EMAIL')
      }
      return rejectWithValue('SUBSCRIPTION_FAILED')
    }
  }
)

const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    resetSubscription: (state) => {
      state.loading = false
      state.error = null
      state.success = false
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(subscribeToNewsletter.pending, (state) => {
        state.loading = true
        state.error = null
        state.success = false
      })
      .addCase(subscribeToNewsletter.fulfilled, (state) => {
        state.loading = false
        state.success = true
        state.error = null
      })
      .addCase(subscribeToNewsletter.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
        state.success = false
      })
  }
})

export const { resetSubscription, setEmail } = subscriptionSlice.actions
export default subscriptionSlice.reducer