import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchGithubUser = createAsyncThunk(
  "github/fetchUser",
  async (username, thunkAPI) => {
    try {
      const res = await fetch(`https://api.github.com/users/${username}`, {
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        return thunkAPI.rejectWithValue(data.message || "Request failed");
      }
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue("Network error");
    }
  }
);

const githubSlice = createSlice({
  name: "github",
  initialState: {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGithubUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGithubUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchGithubUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default githubSlice.reducer;
