import { useContext } from "react";
import type { FormSectionsKeys } from "../form.types";
import { FormButton } from "./formButton.component";
import { StepFormContext } from "./stepForm.context";
import { CitiesForm } from "./citiesForm.component";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

export const SecondSectionsForm = () => {
  const { setStep } = useContext(StepFormContext);

  const { cities } = useSelector(
    (state: RootState) => state.form.citiesSection
  );

  const onBack = () => {
    setStep("first" as FormSectionsKeys);
  };

  const onNext = () => {
    setStep("thrid" as FormSectionsKeys);
  };

  return (
    <div>
      <CitiesForm />
      <FormButton label="back" onClick={onBack} disabled={false} />
      <FormButton label="next" onClick={onNext} disabled={cities.length < 1} />
    </div>
  );
};
