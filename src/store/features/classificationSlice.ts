import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Classification {
  id: number;
  name: string;
  description: string;
}

interface ClassificationState {
  classifications: Classification[];
}

const initialState: ClassificationState = {
  classifications: [],
};

export const classificationSlice = createSlice({
  name: "classification",
  initialState,

  reducers: {
    addClassification: (
      state,
      action: PayloadAction<{ name: string; description: string }>
    ) => {
      state.classifications.push({
        id: state.classifications.length,
        name: action.payload.name,
        description: action.payload.description,
      });
    },
  },
});

export default classificationSlice.reducer;
export const { addClassification } = classificationSlice.actions;
