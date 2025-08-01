import { createContext } from "react";

export type StepFormContextProps = {
  steps: string[];
  current: string;
  setStep: (step: string) => void;
};

export const StepFormContext = createContext<StepFormContextProps>({
  current: "",
  steps: [],
  setStep: () => {},
});
