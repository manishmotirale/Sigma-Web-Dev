import "./App.css";
import { useForm } from "react-hook-form";

function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  const delay = (d) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve();
      }, d * 1000);
    });
  };

  const onSubmit = async (data) => {
    await delay(2); // Simulating a delay of 2 seconds
    console.log(data);
    if (data.username !== "manish") {
      setError("myform", {message: "Username is not valid"});
    }
  };

  return (
    <>
    {isSubmitting && <div> Loading...</div>}

      <div className="container">
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            placeholder="USERNAME"
            {...register("username", {
              required: { value: true, message: "Username is required" },
              minLength: { value: 3, message: "Min length is 3" },
              maxLength: { value: 8, message: "Max length is 8" },
            })}
            type="text"
          />
          {errors.username && (
            <div className="red">{errors.username.message}</div>
          )}
          <br />

          <input
            placeholder="PASSWORD"
            {...register("password", {
              required: true,
              minLength: { value: 7, message: "Min length is 7" },
            })}
            type="password"
          />
          {errors.password && (
            <div className="red">{errors.password.message}</div>
          )}
          <br />

          <input disabled={isSubmitting} type="submit" value="Submit" />
        </form>
      </div>
    </>
  );
}

export default App;
