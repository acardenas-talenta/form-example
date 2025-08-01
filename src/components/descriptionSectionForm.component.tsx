import { Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import * as Yup from "yup";
import type { RootState } from "../store";
import { setDescriptionSection } from "../form.slice";
import { useActionDebounce } from "../useActionDebounce.hook";

const validationSchema = Yup.object().shape({
  description: Yup.string().required("Title is required"),
  imageUrl: Yup.string()
    .url("Must be a valid URL")
    .required("Image URL is required"),
});

export const DescriptionSectionForm = () => {
  const { description, imageUrl } = useSelector(
    (state: RootState) => state.form.descriptionSection
  );

  const dispatch = useDispatch();

  const { handleDebounce } = useActionDebounce();

  const onChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    handleDebounce(() => {
      dispatch(
        setDescriptionSection({
          [name]: value,
        })
      );
    }, 500);
  };

  return (
    <Formik
      initialValues={{
        description,
        imageUrl,
      }}
      validationSchema={validationSchema}
      onSubmit={() => {}}
    >
      {({ errors, values, handleChange }) => (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <textarea
            name="description"
            value={values.description}
            onChange={(e) => {
              onChangeHandler(e);
              handleChange(e);
            }}
            placeholder="set a description"
          />
          {errors.description && (
            <div className="error">{errors.description}</div>
          )}
          <div>
            <input
              name="imageUrl"
              value={values.imageUrl}
              onChange={(e) => {
                onChangeHandler(e);
                handleChange(e);
              }}
              placeholder="image url"
            />
            {errors.imageUrl && <div className="error">{errors.imageUrl}</div>}
          </div>
        </div>
      )}
    </Formik>
  );
};
