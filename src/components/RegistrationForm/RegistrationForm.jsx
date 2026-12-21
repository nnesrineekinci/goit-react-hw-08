import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { register } from "../../redux/auth/operations";
import css from "./RegistrationForm.module.css";

const validationSchema = Yup.object({
  name: Yup.string().min(2, "Too short").required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().min(7, "Minimum 7 characters").required("Required"),
});

const initialValues = {
  name: "",
  email: "",
  password: "",
};

const RegistrationForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(register(values));
    actions.resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <label className={css.label} htmlFor="name">
          Username
        </label>
        <Field className={css.input} type="text" name="name" id="name" />
        <ErrorMessage className={css.error} name="name" component="span" />

        <label className={css.label} htmlFor="email">
          Email
        </label>
        <Field className={css.input} type="email" name="email" id="email" />
        <ErrorMessage className={css.error} name="email" component="span" />

        <label className={css.label} htmlFor="password">
          Password
        </label>
        <Field
          className={css.input}
          type="password"
          name="password"
          id="password"
        />
        <ErrorMessage className={css.error} name="password" component="span" />

        <button className={css.button} type="submit">
          Register
        </button>
      </Form>
    </Formik>
  );
};

export default RegistrationForm;
