import css from "./Home.module.css";

const Home = () => {
  return (
    <div className={css.container}>
      <h1 className={css.title}>Phonebook</h1>
      <p className={css.text}>
        Welcome! Register or log in to create your own private contact list.
        Your contacts are stored securely and only you can see them.
      </p>
    </div>
  );
};

export default Home;
