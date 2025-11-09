import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit'
import { searchContent } from '@/services/strapiService'

interface SearchResult {
  id: string
  type: 'service' | 'team' | 'blog'
  title: string
  description: string
  slug: string
  image?: string
}

interface SearchState {
  query: string
  results: SearchResult[]
  isLoading: boolean
  error: string | null
  isSearchOpen: boolean
}

const initialState: SearchState = {
  query: '',
  results: [],
  isLoading: false,
  error: null,
  isSearchOpen: false
}

// Async thunk for search
export const performSearch = createAsyncThunk(
  'search/performSearch',
  async (query: string, { rejectWithValue }) => {
    try {
      const results = await searchContent(query)
      return results
    } catch (error) {
      return rejectWithValue('Search failed')
    }
  }
)

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.query = action.payload
    },
    clearSearch: (state) => {
      state.query = ''
      state.results = []
      state.error = null
    },
    toggleSearch: (state) => {
      state.isSearchOpen = !state.isSearchOpen
    },
    closeSearch: (state) => {
      state.isSearchOpen = false
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(performSearch.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(performSearch.fulfilled, (state, action) => {
        state.isLoading = false
        state.results = action.payload
      })
      .addCase(performSearch.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
        state.results = []
      })
  }
})

export const { setSearchQuery, clearSearch, toggleSearch, closeSearch } = searchSlice.actions
export default searchSlice.reducer