import React from "react";

const cases = [
  { id: 1, img: "/images/done1.jpg", title: "Road Issue Solved" },
  { id: 2, img: "/images/done2.jpg", title: "Water Complaint Closed" },
  { id: 3, img: "/images/done3.jpg", title: "Electricity Fixed" },
];

const RecentCases = () => {
  return (
    <div className="container my-5">
      <h3 className="text-center fw-bold mb-4 text-info">
        Recent Done Cases
      </h3>

      <div className="row g-4">
        {cases.map((item) => (
          <div className="col-md-4" key={item.id}>
            <div className="card bg-dark text-white border-0 shadow-lg rounded-4">
              <img
                src={item.img}
                className="card-img-top rounded-top-4"
                alt={item.title}
              />
              <div className="card-body">
                <h6 className="card-title">{item.title}</h6>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentCases;
