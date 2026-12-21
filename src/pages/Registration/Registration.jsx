import RegistrationForm from "../../components/RegistrationForm/RegistrationForm.jsx";
import css from "./Registration.module.css";

const Registration = () => {
  return (
    <div className={css.container}>
      <h1 className={css.title}>Register</h1>
      <RegistrationForm />
    </div>
  );
};

export default Registration;
