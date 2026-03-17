import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import Navbar from "./Navbar";



function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordValue = watch("password");

  const onSubmit = async (data) => {
    console.log(data);
    try {
      console.log(data);
      const response = await api.post("/users/register", data);
      console.log(response);
      alert("User Registration is completed");
      navigate("/login");
    } catch (error) {
      alert("Something went wrong");
    }
  };

  return (
    <>
      <Navbar />
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          minHeight: "91vh",
          background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        }}
      >
        <div
          className="card p-4 shadow-lg border-0"
          style={{
            width: "100%",
            maxWidth: "400px",
            borderRadius: "15px",
            background: "rgba(255,255,255,0.95)",
          }}
        >
          <h3 className="text-center mb-3 fw-bold">Create Account</h3>
          <p className="text-center text-muted mb-4">Join UrbanPulse today</p>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* First Name */}
            <div className="mb-3">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="First Name"
                {...register("firstName", {
                  required: "First name is required",
                  minLength: {
                    value: 2,
                    message: "Minimum 2 characters are required",
                  },
                })}
              />
              {errors.firstName && (
                <small className="text-danger">{errors.firstName.message}</small>
              )}
            </div>

            {/* Last Name */}
            <div className="mb-3">
              <input
                type="text"
                className="form-control form-control-lg"
                placeholder="Last Name"
                {...register("lastName", {
                  required: "Last name is required",
                  minLength: {
                    value: 2,
                    message: "Minimum 2 characters are required",
                  },
                })}
              />
              {errors.lastName && (
                <small className="text-danger">{errors.lastName.message}</small>
              )}
            </div>

            {/* Email */}
            <div className="mb-3">
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Enter Email address"
                {...register("email", {
                  required: "Email is required",
                  // pattern: {
                  //   value: /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
                  //   message: "Enter a valid Email address",
                  // },
                  // validate: async (value) => {
                  //   try {
                  //     const response = await api.get(
                  //       `/users/check-email?email=${value}`
                  //     );
                  //     const exists = response.data;
                  //     return exists ? "Email already exists" : true;
                  //   } catch {
                  //     return "Something went wrong while checking email";
                  //   }
                  // },
                })}
              />
              {errors.email && (
                <small className="text-danger">{errors.email.message}</small>
              )}
            </div>

            {/* Password */}
            <div className="mb-3">
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                  pattern: {
                    value: /^((?=\S*?[A-Z])(?=\S*?[a-z])(?=\S*?[0-9]).{6,})\S$/,
                    message:
                      "Password must be at least 6 characters with 1 uppercase, 1 lowercase, and 1 number",
                  },
                })}
              />
              {errors.password && (
                <small className="text-danger">{errors.password.message}</small>
              )}
            </div>

            {/* Confirm Password */}
            <div className="mb-3">
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Confirm Password"
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === passwordValue || "Passwords do not match",
                })}
              />
              {errors.confirmPassword && (
                <small className="text-danger">
                  {errors.confirmPassword.message}
                </small>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-success w-100 btn-lg fw-semibold"
            >
              Register
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            Already have an account?{" "}
            <Link to="/login" className="fw-semibold text-decoration-none">
              Login
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;