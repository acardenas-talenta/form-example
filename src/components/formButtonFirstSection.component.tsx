import { useContext } from "react";
import { FormButton } from "./formButton.component";
import { StepFormContext } from "./stepForm.context";
import type { FormSectionsKeys } from "../form.types";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

const isDisabled = (description: string, title: string): boolean => {
  return description === "" || title === "";
};

export const FormButtonFirstSection = () => {
  const { setStep } = useContext(StepFormContext);

  const { description } = useSelector(
    (state: RootState) => state.form.descriptionSection
  );
  const { title } = useSelector((state: RootState) => state.form.titleSection);

  const onClick = () => {
    setStep("second" as FormSectionsKeys);
  };

  return (
    <FormButton
      label="next"
      onClick={onClick}
      disabled={isDisabled(description, title)}
    />
  );
};
