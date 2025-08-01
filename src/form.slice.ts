import { createSlice } from "@reduxjs/toolkit";
import * as formReducers from "./form.reducer";
import type { Cities } from "./form.types";
import { sendData } from "./form.actions";

export type FormState = {
  titleSection: {
    title: string;
    isFavorite: boolean;
  };
  descriptionSection: {
    description: string;
    imageUrl: string;
  };
  citiesSection: {
    cities: Cities;
    isRequired: boolean;
  };
  additionalSection: {
    isUrgent: boolean;
    isPrivate: boolean;
  };
  loadingAtSending: boolean;
};

export const initialStateFormState: FormState = {
  titleSection: {
    isFavorite: false,
    title: "",
  },
  descriptionSection: {
    description: "",
    imageUrl: "",
  },
  citiesSection: {
    cities: [],
    isRequired: false,
  },
  additionalSection: {
    isUrgent: false,
    isPrivate: false,
  },
  loadingAtSending: false,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState: initialStateFormState,
  reducers: formReducers,
  extraReducers: (builder) => {
    builder.addCase(sendData.pending, (state) => {
      state.loadingAtSending = true;
    });
    builder.addCase(sendData.fulfilled, (state) => {
      state.loadingAtSending = false;
      alert("Data sent successfully!");
    });
    builder.addCase(sendData.rejected, (state) => {
      state.loadingAtSending = false;
      alert("Data sent successfully!");
    });
  },
});

export const {
  setAdditionalSection,
  setCitiesSection,
  setDescriptionSection,
  setTitleSection,
  clearAll,
  clearBySection,
} = counterSlice.actions;

export const formReducer = counterSlice.reducer;
