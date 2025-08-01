import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import type { RootState } from "../store";
import { setTitleSection } from "../form.slice";
import { useActionDebounce } from "../useActionDebounce.hook";

const validationSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  isFavorite: Yup.boolean(),
});

export const TitleSectionForm = () => {
  const { isFavorite, title } = useSelector(
    (state: RootState) => state.form.titleSection
  );

  const dispatch = useDispatch();

  const { handleDebounce } = useActionDebounce();

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    handleDebounce(() => {
      dispatch(
        setTitleSection({
          [name]: type === "checkbox" ? checked : value,
        })
      );
    }, 500);
  };

  return (
    <Formik
      initialValues={{
        title,
        isFavorite,
      }}
      validationSchema={validationSchema}
      onSubmit={() => {}}
    >
      {({ errors, values, handleChange }) => (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <input
            name="title"
            value={values.title}
            onChange={(e) => {
              onChangeHandler(e);
              handleChange(e);
            }}
            placeholder="titulo"
          />
          {errors.title && <div className="error">{errors.title}</div>}
          <div>
            <label htmlFor="isFavorite">Favorito</label>
            <input
              name="isFavorite"
              type="checkbox"
              checked={values.isFavorite}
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
