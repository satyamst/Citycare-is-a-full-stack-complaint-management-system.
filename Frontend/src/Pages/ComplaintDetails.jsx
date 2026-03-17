import React from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ComplaintDetails = () => {
  const navigate = useNavigate();

  

  return (
    <div className="max-w-5xl mx-auto text-white">

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-gray-300 hover:text-white mb-6"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

      {/* Card */}
      <div className="bg-slate-900 rounded-xl shadow-xl p-6 space-y-6">

        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold">{complaint.title}</h1>
            <p className="text-sm text-gray-400">Complaint ID: {complaint.id}</p>
          </div>

          <span
            className={`px-4 py-1 rounded-full text-sm font-semibold ${statusColor[complaint.Status]}`}
          >
            {complaint.Status}
          </span>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-gray-400">Category</p>
            <p className="font-medium">{complaint.Category}</p>
          </div>

          <div>
            <p className="text-gray-400">Submitted On</p>
            <p className="font-medium">{complaint.Date}</p>
          </div>

          <div className="md:col-span-2">
            <p className="text-gray-400">Address</p>
            <p className="font-medium">{complaint.Address}</p>
          </div>
        </div>

        {/* Description */}
        <div>
          <p className="text-gray-400 mb-1">Description</p>
          <p className="leading-relaxed text-gray-200">
            {complaint.Description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;
