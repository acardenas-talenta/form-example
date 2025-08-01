import { useCallback, useRef, useState } from "react";
import { StepFormContext } from "./stepForm.context";

type Props<T extends string> = {
  initialSteps: T[];
  initialStep: T;
  children: ({ currentStep }: { currentStep: T }) => React.ReactNode;
};

export const StepForm = <T extends string>({
  children,
  initialStep,
  initialSteps,
}: Props<T>) => {
  const steps = useRef(initialSteps);
  const [currentStep, setCurrentStep] = useState<T>(initialStep);
  const setCurrenStep = useCallback((step: T) => {
    setCurrentStep(step);
  }, []);
  return (
    <StepFormContext.Provider
      value={{
        steps: steps.current,
        current: currentStep,
        setStep: setCurrenStep as (step: string) => void,
      }}
    >
      {children({ currentStep })}
    </StepFormContext.Provider>
  );
};
