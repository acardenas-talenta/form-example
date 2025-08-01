import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import { setCitiesSection } from "../form.slice";
import type { RootState } from "../store";
import { Cities } from "./cities.component";

const validationSchema = Yup.object().shape({
  cities: Yup.array().of(Yup.number()).min(1, "At least one city is required"),
  isRequired: Yup.boolean(),
});

export const CitiesForm = () => {
  const { cities, isRequired } = useSelector(
    (state: RootState) => state.form.citiesSection
  );

  const dispatch = useDispatch();

  return (
    <Formik
      initialValues={{
        cities,
        isRequired,
      }}
      validationSchema={validationSchema}
      onSubmit={() => {}}
    >
      {({ errors, values, handleChange }) => (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Cities
            cities={values.cities}
            onChange={(cities) => {
              const event = {
                target: {
                  name: "cities",
                  value: cities,
                },
              };
              handleChange(event);
              dispatch(
                setCitiesSection({
                  cities: cities,
                })
              );
            }}
          />
          {errors.cities && <div className="error">{errors.cities}</div>}
          <div>
            <label htmlFor="isFavorite">Favorito</label>
            <input
              name="isRequired"
              type="checkbox"
              checked={values.isRequired}
              onChange={(e) => {
                dispatch(
                  setCitiesSection({
                    isRequired: e.target.checked,
                  })
                );
                handleChange(e);
              }}
            />
          </div>
        </div>
      )}
    </Formik>
  );
};
