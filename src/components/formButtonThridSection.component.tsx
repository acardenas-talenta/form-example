import { useContext } from "react";
import { useSelector } from "react-redux";
import { sendData } from "../form.actions";
import type { FormSectionsKeys } from "../form.types";
import { useAppDispatch, type RootState } from "../store";
import { FormButton } from "./formButton.component";
import { StepFormContext } from "./stepForm.context";

const isDisabled = (
  description: string,
  title: string,
  cities: number[],
  imageUrl: string
): boolean => {
  return (
    description === "" || title === "" || imageUrl == "" || cities.length < 1
  );
};

export const FormButtonThirdSection = () => {
  const { setStep } = useContext(StepFormContext);

  const { description, imageUrl } = useSelector(
    (state: RootState) => state.form.descriptionSection
  );
  const { title } = useSelector((state: RootState) => state.form.titleSection);

  const { cities } = useSelector(
    (state: RootState) => state.form.citiesSection
  );

  const loadingAtSending = useSelector(
    (state: RootState) => state.form.loadingAtSending
  );

  const dispatch = useAppDispatch();

  const onBack = () => {
    setStep("second" as FormSectionsKeys);
  };

  const onSubmit = () => {
    dispatch(sendData());
    console.log("sending form to api");
  };

  return (
    <div>
      <FormButton
        label="back"
        onClick={onBack}
        disabled={
          isDisabled(description, title, cities, imageUrl) || loadingAtSending
        }
      />
      <FormButton
        label="submit"
        onClick={onSubmit}
        disabled={
          isDisabled(description, title, cities, imageUrl) || loadingAtSending
        }
      />
    </div>
  );
};
