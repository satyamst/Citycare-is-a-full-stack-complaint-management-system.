import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { LoginContext } from "../context/LoginContext";
import { api } from "../api";




function ComplaintForm() {
  const navigate = useNavigate();
     const { user } = useContext(LoginContext);


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    console.log(data);

    console.log(`/complaints/${user.email}`);
    

    try {
      const response = await api.post(`/complaints/${user.email}`, data);

      console.log(response);

      alert("Complaint submitted successfully");

      navigate("/user-dashboard");
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <div className="card shadow p-4">
          <h3 className="text-center mb-4">Raise Complaint</h3>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* TITLE */}

            <div className="mb-3">
              <label className="form-label">Complaint Title</label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter complaint title"
                {...register("title", {
                  required: "Title is required",
                })}
              />

              {errors.title && (
                <small className="text-danger">{errors.title.message}</small>
              )}
            </div>

            {/* CATEGORY */}

            <div className="mb-3">
              <label className="form-label">Category</label>

              <select
                className="form-select"
                {...register("Category", {
                  required: "Category is required",
                })}
              >
                <option value="">Select Category</option>
                <option value="Road">Road</option>
                <option value="Water">Water</option>
                <option value="Electricity">Electricity</option>
                <option value="Garbage">Garbage</option>
              </select>

              {errors.category && (
                <small className="text-danger">{errors.category.message}</small>
              )}
            </div>

            {/* DESCRIPTION */}

            <div className="mb-3">
              <label className="form-label">Description</label>

              <textarea
                rows="4"
                className="form-control"
                placeholder="Write complaint description"
                {...register("Description", {
                  required: "Description is required",
                })}
              />

              {errors.Description && (
                <small className="text-danger">
                  {errors.description.message}
                </small>
              )}
            </div>

            {/* LOCATION */}

            <div className="mb-3">
              <label className="form-label">Location</label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter location"
                {...register("Location", {
                  required: "Location is required",
                })}
              />

              {errors.Location && (
                <small className="text-danger">{errors.Location.message}</small>
              )}
            </div>

           

            <button type="submit" className="btn btn-primary w-100">
              Submit Complaint
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default ComplaintForm;
