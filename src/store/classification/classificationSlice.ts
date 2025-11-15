import api from "@/api/api";
import type { PayloadAction } from "@reduxjs/toolkit";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Classification interface
export interface Classification {
  id: number;
  name: string;
  description: string;
}

// Slice state
interface ClassificationState {
  classifications: Classification[];
  loader: boolean;
  successMessage: string;
  errorMessage: string;
}

// Initial state
const initialState: ClassificationState = {
  classifications: [],
  loader: false,
  successMessage: "",
  errorMessage: "",
};

// Payload type
interface AddClassificationPayload {
  name: string;
  description: string;
}

export const addClassification = createAsyncThunk<
  Classification,
  AddClassificationPayload,
  { rejectValue: string }
>("classification/addClassification", async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/add-classification", payload);
    return data;
  } catch (error: any) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data ||
      error?.message ||
      "Unknown error";

    return rejectWithValue(message); // <-- returns string
  }
});

export const getAllClassification = createAsyncThunk<
  Classification,
  AddClassificationPayload,
  { rejectValue: string }
>("classification/addClassification", async (payload, { rejectWithValue }) => {
  try {
    const { data } = await api.post("/add-classification", payload);
    return data;
  } catch (error: any) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data ||
      error?.message ||
      "Unknown error";

    return rejectWithValue(message); // <-- returns string
  }
});

// Slice
export const classificationSlice = createSlice({
  name: "classification",
  initialState,
  reducers: {
    messageClear: (state) => {
      state.errorMessage = "";
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addClassification.pending, (state) => {
        state.loader = true;
        state.successMessage = "";
        state.errorMessage = "";
      })
      .addCase(
        addClassification.fulfilled,
        (state, action: PayloadAction<Classification>) => {
          state.loader = false;
          state.classifications.push(action.payload); // add new classification to the state
          state.successMessage = "Classification added successfully!";
        }
      )
      .addCase(addClassification.rejected, (state, action) => {
        state.loader = false;
        if (action.payload && typeof action.payload === "object") {
          // Extract the first value from the object
          state.errorMessage = Object.values(action.payload)[0] as string;
        } else {
          state.errorMessage =
            (action.payload as string) || "Failed to add classification";
        }
      });
  },
});

export default classificationSlice.reducer;
export const { messageClear } = classificationSlice.actions;
