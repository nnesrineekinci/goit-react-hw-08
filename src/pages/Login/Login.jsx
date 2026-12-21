import LoginForm from "../../components/LoginForm/LoginForm.jsx";
import css from "./Login.module.css";

const Login = () => {
  return (
    <div className={css.container}>
      <h1 className={css.title}>Log In</h1>
      <LoginForm />
    </div>
  );
};

export default Login;
