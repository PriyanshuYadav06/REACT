import { useState } from "react";
import { useForm } from "react-hook-form";
import "./App.css";
function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors,isSubmitting },
  } = useForm();
  async function onSubmit(data) {
    await new Promise((resolve) => setTimeout(resolve, 5000)); // Simulating a delay
    console.log("Submitting the form:", data);
  }
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="">First Name:</label>
          <input
            className={errors.firstName ? "input-error" : ""}
            type="text"
            name=""
            id=""
            {...register("firstName", {
              required: true,
              maxLength: 6,
              minLength: {
                value: 3,
                message: "Minimum length should be three Char",
              },
            })}
          />
          {errors.firstName && (
            <p className="errmsg">{errors.firstName.message}</p>
          )}
        </div>
        <br />
        <div>
          <label htmlFor="">Middle Name:</label>
          <input type="text" name="" id="" {...register("middleName")} />
        </div>
        <br />
        <div>
          <label htmlFor="">Last Name:</label>
          <input
            type="text"
            name=""
            id=""
            {...register("lastName", {
              pattern: {
                value: /^[A-Za-z]+$/i,
                message:"Last Name is not as per the Rules"
              },
            })}
          />
          {errors.lastName && <p className="errmsg">{errors.lastName.message}</p>}
        </div>
        <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit"}</button>
      </form>
    </div>
  );
}
export default App;
