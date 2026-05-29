const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");
const axios = require("axios");

const API_URL = "http://localhost:3000";
const token = "123456";

export const fetchGoals = createAsyncThunk("goals/fetchGoals", async () => {
  const response = await axios.get(`${API_URL}/getGoals`, { headers: { Authorization: token } });
  return response.data;
});

export const addGoalAsync = createAsyncThunk("goals/addGoalAsync", async (goal) => {
  const response = await axios.post(`${API_URL}/addGoal`, goal, { headers: { Authorization: token } });
  return response.data;
});

export const removeGoalAsync = createAsyncThunk("goals/removeGoalAsync", async (id) => {
  await axios.delete(`${API_URL}/removeGoal/${id}`, { headers: { Authorization: token } });
  return id;
});

const goalSlice = createSlice({
  name: "goals",
  initialState: { list: [], status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGoals.fulfilled, (state, action) => { state.list = action.payload; })
      .addCase(addGoalAsync.fulfilled, (state, action) => { state.list.push(action.payload); })
      .addCase(removeGoalAsync.fulfilled, (state, action) => {
        state.list = state.list.filter(goal => goal._id !== action.payload);
      });
  }
});

export default goalSlice.reducer;