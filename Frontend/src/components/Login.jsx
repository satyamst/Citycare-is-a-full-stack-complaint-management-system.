import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { useForm } from "react-hook-form";
import { api } from "../api";
import { LoginContext } from "../context/LoginContext";

function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
    //const {login}=useContext(LoginContext);
   const { login } = useContext(LoginContext);


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

 const onSubmit = async (data) => {
  try {
    setLoading(true);

    const response = await api.post("/auth/login", data);

    console.log("res",response.data);
     login(response.data.userDto,response.data.token)
    // toast.success("Login successfull")
    
    const { token, userDto } = response.data;

    console.log(userDto.role.roleName);
    

   if (userDto.role.roleName === "ROLE_USER") {
  navigate("/user-dashboard");
} else {
  navigate("/admin-dashboard");
}

  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  return (
    <>
      <Navbar />

      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          minHeight: "90.2vh",
          background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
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
          <h3 className="text-center mb-3 fw-bold">Welcome Back</h3>
          <p className="text-center text-muted mb-4">Login to continue</p>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* EMAIL */}
            <div className="mb-3">
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Email address"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value:
                      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />

              {errors.email && (
                <small className="text-danger">
                  {errors.email.message}
                </small>
              )}
            </div>

            {/* PASSWORD */}
            <div className="mb-3">
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
              />

              {errors.password && (
                <small className="text-danger">
                  {errors.password.message}
                </small>
              )}
            </div>

            {/* BUTTON */}
            <button
              className="btn btn-primary w-100 btn-lg fw-semibold"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            Don’t have an account?{" "}
            <Link to="/register" className="fw-semibold text-decoration-none">
              Register
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;