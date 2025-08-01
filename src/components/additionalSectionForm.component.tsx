import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { setAdditionalSection } from "../form.slice";
import type { RootState } from "../store";

export const AdditionalSectionForm = () => {
  const { isPrivate, isUrgent } = useSelector(
    (state: RootState) => state.form.additionalSection
  );

  const dispatch = useDispatch();

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    dispatch(
      setAdditionalSection({
        [name]: type === "checkbox" ? checked : value,
      })
    );
  };

  return (
    <Formik
      initialValues={{
        isPrivate,
        isUrgent,
      }}
      onSubmit={() => {}}
    >
      {({ values, handleChange }) => (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div>
            <label htmlFor="isPrivate">Is Private</label>
            <input
              name="isPrivate"
              checked={values.isPrivate}
              type="checkbox"
              onChange={(e) => {
                onChangeHandler(e);
                handleChange(e);
              }}
            />
          </div>
          <div>
            <label htmlFor="isUrgent">Is Urgent</label>
            <input
              name="isUrgent"
              type="checkbox"
              checked={values.isUrgent}
              onChange={(e) => {
                onChangeHandler(e);
                handleChange(e);
              }}
            />
          </div>
        </div>
      )}
    </Formik>
  );
};
