import React, { useEffect, useState, useContext } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../context/LoginContext";
import { api } from "../api";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Status ke liye badge color aur label
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const STATUS_STYLE = {
  PENDING:      { badge: "bg-warning text-dark", label: "⏳ Pending"      },
  UNDER_REVIEW: { badge: "bg-info text-dark",    label: "🔍 Under Review" },
  IN_PROGRESS:  { badge: "bg-primary",           label: "🔄 In Progress"  },
  RESOLVED:     { badge: "bg-success",           label: "✅ Resolved"     },
  REJECTED:     { badge: "bg-danger",            label: "🚫 Rejected"     },
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Kab delete button dikhana hai
// Rule:
//   PENDING      → hamesha delete kar sakta hai
//   REJECTED     → optional — user ki marzi
//   UNDER_REVIEW / IN_PROGRESS / RESOLVED → delete nahi kar sakta
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const canDelete = (status) => status === "PENDING" || status === "REJECTED";

const UserDashboard = () => {
  const navigate  = useNavigate();
  const { user }  = useContext(LoginContext);

  const [complaints,   setComplaints]   = useState([]);
  const [deleteModal,  setDeleteModal]  = useState(false);  // confirm modal
  const [deletingId,   setDeletingId]   = useState(null);   // konsi complaint delete ho rahi hai
  const [deletingStatus, setDeletingStatus] = useState(""); // uska status


const token = localStorage.getItem("token");

const fetchComplaints = () => {
    if (!user?.email) return;
    api.get(`/user/complaints?email=${user.email}`, {
        headers: {
          Authorization: `Bearer ${token}` 
        }
      })
      .then((res) => setComplaints(res.data))
      .catch((err) => console.log("Fetch error:", err));
};

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Delete button click → confirm modal kholo
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const handleDeleteClick = (id, status) => {
    setDeletingId(id);
    setDeletingStatus(status);
    setDeleteModal(true);
  };

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Delete confirm → API call
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const confirmDelete = () => {
    api
      .delete(`/complaints/${deletingId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then(() => {
        fetchComplaints();
        setDeleteModal(false);
        setDeletingId(null);
        setDeletingStatus("");
      })
      .catch((err) => console.log("Delete error:", err));
};


  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Stat cards ka data
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const stats = [
    {
      label: "Total",
      value: complaints.length,
      icon:  "📋",
      color: "#6366f1",
      bg:    "#eef2ff",
    },
    {
      label: "Resolved",
      value: complaints.filter((c) => c.complaintStatus === "RESOLVED").length,
      icon:  "✅",
      color: "#10b981",
      bg:    "#ecfdf5",
    },
    {
      label: "Pending",
      value: complaints.filter((c) => c.complaintStatus === "PENDING").length,
      icon:  "⏳",
      color: "#f59e0b",
      bg:    "#fffbeb",
    },
    {
      label: "Rejected",
      value: complaints.filter((c) => c.complaintStatus === "REJECTED").length,
      icon:  "🚫",
      color: "#ef4444",
      bg:    "#fef2f2",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="container py-5">

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            HEADER
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <p className="text-muted mb-0" style={{ fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>
              User Dashboard
            </p>
            <h4 className="fw-bold mb-0">
              Welcome back, {user?.name ?? "User"} 👋
            </h4>
          </div>
          <button
            className="btn btn-primary px-4"
            style={{ borderRadius: 10, fontWeight: 600 }}
            onClick={() => navigate("/complaint/new")}
          >
            + Raise Complaint
          </button>
        </div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            STAT CARDS
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="row g-3 mb-4">
          {stats.map((s, i) => (
            <div className="col-6 col-md-3" key={i}>
              <div className="card border-0 shadow-sm h-100" style={{ borderRadius: 14 }}>
                <div className="card-body d-flex align-items-center gap-3">

                  {/* Icon */}
                  <div style={{
                    width: 48, height: 48, borderRadius: 12,
                    background: s.bg, flexShrink: 0,
                    display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 22,
                  }}>
                    {s.icon}
                  </div>

                  {/* Number + Label */}
                  <div>
                    <div style={{ fontSize: 26, fontWeight: 800, color: s.color, lineHeight: 1 }}>
                      {s.value}
                    </div>
                    <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>
                      {s.label}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            COMPLAINTS TABLE
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="card border-0 shadow-sm" style={{ borderRadius: 16 }}>
          <div className="card-body p-4">

            <h5 className="fw-bold mb-4">My Complaints</h5>

            {/* Koi complaint nahi */}
            {complaints.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <div style={{ fontSize: 48 }}>📭</div>
                <p className="mt-2">There has been no complaint so far.</p>
                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => navigate("/complaint/new")}
                >
                  Raise the first complaint
                </button>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">

                  <thead style={{ background: "#f8fafc" }}>
                    <tr style={{ fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: 1 }}>
                      <th className="py-3 ps-3" style={{ fontWeight: 600, border: 0 }}>ID</th>
                      <th className="py-3"      style={{ fontWeight: 600, border: 0 }}>Title</th>
                      <th className="py-3"      style={{ fontWeight: 600, border: 0 }}>Description</th>
                      <th className="py-3"      style={{ fontWeight: 600, border: 0 }}>Location</th>
                      <th className="py-3"      style={{ fontWeight: 600, border: 0 }}>Status</th>
                      <th className="py-3"      style={{ fontWeight: 600, border: 0 }}>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {complaints.map((c) => {
                      const s = STATUS_STYLE[c.complaintStatus] || {
                        badge: "bg-secondary",
                        label: c.complaintStatus,
                      };

                      return (
                        <React.Fragment key={c.id}>

                          {/* ── Normal Row ── */}
                          <tr>
                            <td className="ps-3 text-muted" style={{ fontSize: 13 }}>#{c.id}</td>
                            <td style={{ fontWeight: 600 }}>{c.title}</td>
                            <td style={{ color: "#64748b", fontSize: 14 }}>{c.Description}</td>
                            <td style={{ color: "#64748b", fontSize: 14 }}>{c.Location}</td>
                            <td>
                              <span
                                className={`badge ${s.badge}`}
                                style={{ fontSize: 12, padding: "6px 12px", borderRadius: 20 }}
                              >
                                {s.label}
                              </span>
                            </td>

                            {/* ── Action Column ── */}
                            <td>
                              {/* PENDING → Red delete button */}
                              {c.complaintStatus === "PENDING" && (
                                <button
                                  className="btn btn-sm btn-outline-danger"
                                  style={{ borderRadius: 8, fontSize: 13 }}
                                  onClick={() => handleDeleteClick(c.id, c.complaintStatus)}
                                >
                                  🗑️ Delete
                                </button>
                              )}

                              {/* REJECTED → Optional delete — user ki marzi */}
                              {c.complaintStatus === "REJECTED" && (
                                <button
                                  className="btn btn-sm btn-outline-secondary"
                                  style={{ borderRadius: 8, fontSize: 13 }}
                                  onClick={() => handleDeleteClick(c.id, c.complaintStatus)}
                                >
                                  🗑️ Remove
                                </button>
                              )}

                              {/* UNDER_REVIEW / IN_PROGRESS / RESOLVED → kuch nahi */}
                              {!canDelete(c.complaintStatus) && (
                                <span style={{ fontSize: 12, color: "#94a3b8" }}>—</span>
                              )}
                            </td>
                          </tr>

                          {/* ── Rejection Reason Row ── */}
                          {c.complaintStatus === "REJECTED" && c.rejectionReason && (
                            <tr style={{ background: "#fff5f5" }}>
                              <td colSpan={6} className="px-3 py-3">
                                <div style={{
                                  background: "#fef2f2",
                                  border: "1px solid #fecaca",
                                  borderRadius: 10,
                                  padding: "12px 16px",
                                }}>
                                  {/* Heading */}
                                  <div style={{ fontSize: 12, fontWeight: 700, color: "#ef4444", marginBottom: 6, letterSpacing: 1 }}>
                                    🚫 REJECTION REASON
                                  </div>

                                  {/* Reason */}
                                  <div style={{ fontSize: 14, color: "#b91c1c", lineHeight: 1.6 }}>
                                    {c.rejectionReason}
                                  </div>

                                  {/* Guide */}
                                  <div style={{
                                    marginTop: 10, background: "#fff",
                                    border: "1px solid #fecaca", borderRadius: 8,
                                    padding: "8px 12px", fontSize: 13, color: "#64748b",
                                  }}>
                                    💡 <b>What to do?</b> Read the reason given above, correct the mistake, and…{" "}
                                    <span
                                      style={{ color: "#6366f1", cursor: "pointer", fontWeight: 600 }}
                                      onClick={() => navigate("/complaint/new")}
                                    >
                                      Submit a new complaint →
                                    </span>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}

                        </React.Fragment>
                      );
                    })}
                  </tbody>

                </table>
              </div>
            )}

          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-muted mt-3" style={{ fontSize: 13 }}>
          Total <b>{complaints.length}</b> complaints registered
        </div>

      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          DELETE CONFIRM MODAL
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {deleteModal && (
        <div
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 999,
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: 20,
          }}
          onClick={() => setDeleteModal(false)}
        >
          <div
            style={{
              background: "#fff", borderRadius: 16,
              padding: 28, maxWidth: 420, width: "100%",
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >

            {/* Icon */}
            <div className="text-center mb-3" style={{ fontSize: 48 }}>
              {deletingStatus === "REJECTED" ? "🗑️" : "⚠️"}
            </div>

            {/* Title */}
            <h5 className="fw-bold text-center mb-2">
             {deletingStatus === "REJECTED"
  ? "Do you want to remove the rejected complaint?"
  : "Do you want to delete the complaint?"}
</h5>

            {/* Message */}
            <p className="text-muted text-center mb-4" style={{ fontSize: 14 }}>
  {deletingStatus === "REJECTED"
    ? "This complaint has already been rejected. Once deleted, it cannot be restored."
    : "This complaint will be permanently deleted. Are you sure you want to proceed?"}
</p>


            {/* Buttons */}
            <div className="d-flex gap-3">
              <button
                className="btn btn-outline-secondary w-100"
                style={{ borderRadius: 10 }}
                onClick={() => setDeleteModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger w-100"
                style={{ borderRadius: 10, fontWeight: 600 }}
                onClick={confirmDelete}
              >
                🗑️ Yes, delete it.
              </button>
            </div>

          </div>
        </div>
      )}

    </>
  );
};

export default UserDashboard;