const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");
const axios = require("axios");

const API_URL = "http://localhost:3000";
const token = "123456"; // Tu ApiKey de seguridad

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const response = await axios.get(`${API_URL}/getTasks`, { headers: { Authorization: token } });
  return response.data;
});

export const addTaskAsync = createAsyncThunk("tasks/addTaskAsync", async (task) => {
  const response = await axios.post(`${API_URL}/addTask`, task, { headers: { Authorization: token } });
  return response.data;
});

export const removeTaskAsync = createAsyncThunk("tasks/removeTaskAsync", async (id) => {
  await axios.delete(`${API_URL}/removeTask/${id}`, { headers: { Authorization: token } });
  return id;
});

const taskSlice = createSlice({
  name: "tasks",
  initialState: { list: [], status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.fulfilled, (state, action) => { state.list = action.payload; })
      .addCase(addTaskAsync.fulfilled, (state, action) => { state.list.push(action.payload); })
      .addCase(removeTaskAsync.fulfilled, (state, action) => {
        state.list = state.list.filter(task => task._id !== action.payload);
      });
  }
});

export default taskSlice.reducer;
