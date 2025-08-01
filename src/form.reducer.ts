import type { PayloadAction } from "@reduxjs/toolkit";
import { initialStateFormState, type FormState } from "./form.slice";

const setIfExists = <T>(current: T, newValue: T | undefined): T => {
  return newValue !== undefined ? newValue : current;
};

export const setTitleSection = (
  state: FormState,
  action: PayloadAction<Partial<FormState["titleSection"]>>
) => {
  state.titleSection.title = setIfExists(
    state.titleSection.title,
    action.payload.title
  );
  state.titleSection.isFavorite = setIfExists(
    state.titleSection.isFavorite,
    action.payload.isFavorite
  );
};

export const setDescriptionSection = (
  state: FormState,
  action: PayloadAction<Partial<FormState["descriptionSection"]>>
) => {
  state.descriptionSection.description = setIfExists(
    state.descriptionSection.description,
    action.payload.description
  );
  state.descriptionSection.imageUrl = setIfExists(
    state.descriptionSection.imageUrl,
    action.payload.imageUrl
  );
};

export const setCitiesSection = (
  state: FormState,
  action: PayloadAction<Partial<FormState["citiesSection"]>>
) => {
  state.citiesSection.cities = setIfExists(
    state.citiesSection.cities,
    action.payload.cities
  );
  state.citiesSection.isRequired = setIfExists(
    state.citiesSection.isRequired,
    action.payload.isRequired
  );
};

export const setAdditionalSection = (
  state: FormState,
  action: PayloadAction<Partial<FormState["additionalSection"]>>
) => {
  state.additionalSection.isUrgent = setIfExists(
    state.additionalSection.isUrgent,
    action.payload.isUrgent
  );
  state.additionalSection.isPrivate = setIfExists(
    state.additionalSection.isPrivate,
    action.payload.isPrivate
  );
};

export const clearAll = (state: FormState) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  state = initialStateFormState;
};

export const clearBySection = (
  state: FormState,
  action: PayloadAction<keyof FormState>
) => {
  const section = action.payload;
  const initialSection = initialStateFormState[section];
  (state[section] as FormState[typeof section]) = initialSection;
};
