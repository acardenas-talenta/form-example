import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "./store";

export const sendData = createAsyncThunk<
  { success: boolean },
  undefined,
  {
    rejectValue: string;
    state: RootState;
  }
>("form/sendData", async (_, thunkAPI) => {
  try {
    const state = thunkAPI.getState();
    const data = {
      titleSection: state.form.titleSection,
      descriptionSection: state.form.descriptionSection,
      citiesSection: state.form.citiesSection,
      additionalSection: state.form.additionalSection,
    };
    console.log("Sending data", JSON.stringify(data, null, 2));
    const result = await new Promise<{ success: boolean }>((resolve) =>
      setTimeout(() => resolve({ success: true }), 1000)
    );
    return result;
  } catch {
    return thunkAPI.rejectWithValue("");
  }
});
