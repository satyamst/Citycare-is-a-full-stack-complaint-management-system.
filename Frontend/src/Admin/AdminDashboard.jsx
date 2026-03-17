import { useEffect, useState } from "react";
import { api } from "../api";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Status colors and styles
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const STATUS_CONFIG = {
  PENDING:      { color: "#f59e0b", bg: "rgba(245,158,11,0.15)",  glow: "0 0 12px rgba(245,158,11,0.4)"  },
  UNDER_REVIEW: { color: "#a78bfa", bg: "rgba(167,139,250,0.15)", glow: "0 0 12px rgba(167,139,250,0.4)" },
  IN_PROGRESS:  { color: "#38bdf8", bg: "rgba(56,189,248,0.15)",  glow: "0 0 12px rgba(56,189,248,0.4)"  },
  RESOLVED:     { color: "#10b981", bg: "rgba(16,185,129,0.15)",  glow: "0 0 12px rgba(16,185,129,0.4)"  },
  REJECTED:     { color: "#ef4444", bg: "rgba(239,68,68,0.15)",   glow: "0 0 12px rgba(239,68,68,0.4)"   },
};

const STAT_ICONS = {
  Total:       "⚡",
  PENDING:     "⏳",
  IN_PROGRESS: "🔄",
  RESOLVED:    "✅",
};

// Fallback for unknown status
const DEFAULT_CFG = { color: "#94a3b8", bg: "rgba(148,163,184,0.15)", glow: "none" };

// All available statuses for dropdown
const ALL_STATUSES = ["PENDING", "UNDER_REVIEW", "IN_PROGRESS", "RESOLVED", "REJECTED"];

export default function AdminDashboard() {

  // ── Main States ──
  const [complaints,    setComplaints]    = useState([]);
  const [search,        setSearch]        = useState("");
  const [filter,        setFilter]        = useState("All");
  const [hovered,       setHovered]       = useState(null);

  // ── Detail Modal States ──
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [modalLoading,      setModalLoading]      = useState(false);

  // ── Reject Modal States ──
  const [rejectModal,  setRejectModal]  = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [rejectingId,  setRejectingId]  = useState(null);

  const token = localStorage.getItem("token");

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Fetch all complaints from backend
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const getComplaints = async () => {
    try {
      const res = await api.get("/complaints", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComplaints(res.data);
    } catch (error) {
      console.log("Error fetching complaints:", error);
    }
  };

  useEffect(() => { getComplaints(); }, []);

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Open complaint detail modal on title click
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const openComplaint = async (id) => {
    setModalLoading(true);
    setSelectedComplaint({ id });
    try {
      const res = await api.get(`/admin/complaints/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSelectedComplaint(res.data);
    } catch (error) {
      console.log("Error fetching complaint detail:", error);
    } finally {
      setModalLoading(false);
    }
  };

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Update complaint status
  // If REJECTED → open reason modal first
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const changeStatus = async (id, status) => {
    if (status === "REJECTED") {
      setRejectingId(id);
      setRejectModal(true);
      return;
    }
    try {
      await api.put(
        `/admin/complaints/${id}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      getComplaints();
      // Update status inside detail modal too
      if (selectedComplaint?.id === id) {
        setSelectedComplaint((prev) => ({ ...prev, status }));
      }
    } catch (error) {
      console.log("Status update error:", error);
    }
  };

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Confirm rejection with reason
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const confirmReject = async () => {
    if (!rejectReason.trim()) {
      alert("Please enter a rejection reason.");
      return;
    }
    try {
      await api.put(
        `/admin/complaints/${rejectingId}/status`,
        { status: "REJECTED", rejectionReason: rejectReason },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      getComplaints();
      if (selectedComplaint?.id === rejectingId) {
        setSelectedComplaint((prev) => ({
          ...prev,
          status: "REJECTED",
          rejectionReason: rejectReason,
        }));
      }
    } catch (error) {
      console.log("Reject error:", error);
    } finally {
      setRejectModal(false);
      setRejectReason("");
      setRejectingId(null);
    }
  };

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Helper — get user full name
  // user can be an object or a plain string
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const getUserName = (user) => {
    if (!user) return "Unknown";
    if (typeof user === "string") return user;
    return `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim()
      || user.username
      || "Unknown";
  };

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Stat cards data
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const stats = [
    { label: "Total",       value: complaints.length },
    { label: "PENDING",     value: complaints.filter((c) => c.status === "PENDING").length },
    { label: "IN_PROGRESS", value: complaints.filter((c) => c.status === "IN_PROGRESS").length },
    { label: "RESOLVED",    value: complaints.filter((c) => c.status === "RESOLVED").length },
  ];

  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // Search and filter logic
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  const filtered = complaints.filter((c) => {
    const userName    = getUserName(c.user).toLowerCase();
    const matchSearch =
      c.title?.toLowerCase().includes(search.toLowerCase()) ||
      userName.includes(search.toLowerCase());
    const matchFilter = filter === "All" || c.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div style={styles.root}>

      {/* Background decorative orbs */}
      <div style={{ ...styles.orb, top: "5%",    left: "10%",  background: "rgba(99,102,241,0.25)", animationDelay: "0s" }} />
      <div style={{ ...styles.orb, top: "60%",   right: "8%",  background: "rgba(236,72,153,0.2)",  animationDelay: "2s" }} />
      <div style={{ ...styles.orb, bottom: "10%",left: "30%",  background: "rgba(16,185,129,0.15)", animationDelay: "4s" }} />

      <div style={styles.container}>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            HEADER
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div style={styles.header}>
          <div>
            <div style={styles.eyebrow}>ADMIN PORTAL</div>
            <h1 style={styles.title}>Complaint Dashboard</h1>
          </div>
          <div style={styles.liveDot}>
            <span style={styles.pulse} /> LIVE
          </div>
        </div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            STAT CARDS
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div style={styles.statsGrid}>
          {stats.map((s, i) => {
            const cfg    = STATUS_CONFIG[s.label] || DEFAULT_CFG;
            const accent = cfg.color;
            return (
              <div key={i} style={{ ...styles.statCard, borderColor: `${accent}33`, animationDelay: `${i * 0.1}s` }}>
                <div style={{ ...styles.statIcon, background: `${accent}20`, color: accent }}>
                  {STAT_ICONS[s.label] || "📋"}
                </div>
                <div style={styles.statValue}>{s.value}</div>
                <div style={styles.statLabel}>{s.label}</div>
                <div style={{ ...styles.statBar, background: `${accent}30` }}>
                  <div style={{
                    height: "100%", borderRadius: 4, background: accent,
                    width: complaints.length ? `${(s.value / complaints.length) * 100}%` : "0%",
                    transition: "width 1s ease",
                  }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            SEARCH + FILTER
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div style={styles.controls}>

          <div style={styles.searchWrap}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              placeholder="Search by title or user name..."
              style={styles.searchInput}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={styles.filterWrap}>
            {["All", ...ALL_STATUSES].map((f, i) => (
              <button
                key={i}
                onClick={() => setFilter(f)}
                style={{
                  ...styles.filterBtn,
                  ...(filter === f ? styles.filterBtnActive : {}),
                  ...(f !== "All" ? { color: STATUS_CONFIG[f]?.color } : {}),
                }}
              >
                {f}
              </button>
            ))}
          </div>

        </div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            COMPLAINTS TABLE
        ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div style={styles.tableCard}>

          <div style={styles.tableHeader}>
            {["ID", "User", "Complaint", "Status", "Date", "Action"].map((h, i) => (
              <div key={i} style={styles.th}>{h}</div>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div style={styles.empty}>No complaints found 🕵️</div>
          ) : (
            filtered.map((c, i) => {
              const cfg      = STATUS_CONFIG[c.status] || DEFAULT_CFG;
              const isHov    = hovered === c.id;
              const userName = getUserName(c.user);
              return (
                <div
                  key={c.id}
                  style={{
                    ...styles.row,
                    animationDelay: `${i * 0.07}s`,
                    background:  isHov ? "rgba(255,255,255,0.06)" : "transparent",
                    borderColor: isHov ? `${cfg.color}44`         : "transparent",
                  }}
                  onMouseEnter={() => setHovered(c.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* ID */}
                  <div style={{ ...styles.td, ...styles.idCell }}>#{c.id}</div>

                  {/* User */}
                  <div style={styles.td}>
                    <div style={styles.avatar}>{userName[0]?.toUpperCase()}</div>
                    {userName}
                  </div>

                  {/* Title — click to open detail modal */}
                  <div
                    style={{
                      ...styles.td, flex: 2,
                      cursor: "pointer",
                      color: "#a78bfa",
                      textDecoration: "underline",
                      textUnderlineOffset: 3,
                    }}
                    onClick={() => openComplaint(c.id)}
                  >
                    {c.title}
                  </div>

                  {/* Status Badge */}
                  <div style={styles.td}>
                    <span style={{
                      ...styles.badge,
                      color:      cfg.color,
                      background: cfg.bg,
                      boxShadow:  isHov ? cfg.glow : "none",
                    }}>
                      {c.status}
                    </span>
                  </div>

                  {/* Date */}
                  <div style={{ ...styles.td, color: "#94a3b8" }}>{c.date}</div>

                  {/* Status Dropdown */}
                  <div style={styles.td}>
                    <select
                      value={c.status}
                      onChange={(e) => changeStatus(c.id, e.target.value)}
                      style={{
                        ...styles.select,
                        borderColor: cfg.color,
                        color:       cfg.color,
                      }}
                    >
                      {ALL_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          Showing <b style={{ color: "#a78bfa" }}>{filtered.length}</b> of{" "}
          <b style={{ color: "#a78bfa" }}>{complaints.length}</b> complaints
        </div>

      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          COMPLAINT DETAIL MODAL
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {selectedComplaint && (
        <div style={styles.modalOverlay} onClick={() => setSelectedComplaint(null)}>
          <div style={styles.modalBox} onClick={(e) => e.stopPropagation()}>

            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>Complaint Details</h2>
              <button style={styles.closeBtn} onClick={() => setSelectedComplaint(null)}>✕</button>
            </div>

            {modalLoading ? (
              <div style={styles.modalLoading}>Loading details... ⏳</div>
            ) : (
              <>
                {/* ID + Status */}
                <div style={styles.modalRow}>
                  <div style={styles.modalField}>
                    <div style={styles.modalFieldLabel}>Complaint ID</div>
                    <div style={styles.modalFieldValue}>#{selectedComplaint.id}</div>
                  </div>
                  <div style={styles.modalField}>
                    <div style={styles.modalFieldLabel}>Current Status</div>
                    <span style={{
                      ...styles.badge,
                      color:      (STATUS_CONFIG[selectedComplaint.status] || DEFAULT_CFG).color,
                      background: (STATUS_CONFIG[selectedComplaint.status] || DEFAULT_CFG).bg,
                      fontSize: 13,
                    }}>
                      {selectedComplaint.status}
                    </span>
                  </div>
                </div>

                {/* User + Date */}
                <div style={styles.modalRow}>
                  <div style={styles.modalField}>
                    <div style={styles.modalFieldLabel}>Submitted By</div>
                    <div style={styles.modalFieldValue}>{getUserName(selectedComplaint.user)}</div>
                  </div>
                  <div style={styles.modalField}>
                    <div style={styles.modalFieldLabel}>Submitted On</div>
                    <div style={styles.modalFieldValue}>{selectedComplaint.date ?? "N/A"}</div>
                  </div>
                </div>

                {/* Title */}
                <div style={{ marginBottom: 16 }}>
                  <div style={styles.modalFieldLabel}>Complaint Title</div>
                  <div style={{ ...styles.modalFieldValue, fontSize: 16, fontWeight: 700 }}>
                    {selectedComplaint.title}
                  </div>
                </div>

                {/* Description */}
                <div style={{ marginBottom: 20 }}>
                  <div style={styles.modalFieldLabel}>Description</div>
                  <div style={styles.modalDesc}>
                    {selectedComplaint.description ?? "No description provided."}
                  </div>
                </div>

                {/* Rejection Reason — only visible when REJECTED */}
                {selectedComplaint.status === "REJECTED" && selectedComplaint.rejectionReason && (
                  <div style={{
                    marginBottom: 20,
                    background: "rgba(239,68,68,0.1)",
                    border: "1px solid rgba(239,68,68,0.3)",
                    borderRadius: 12, padding: 14,
                  }}>
                    <div style={{ fontSize: 11, color: "#ef4444", fontWeight: 700, letterSpacing: "0.1em", marginBottom: 6 }}>
                      🚫 REJECTION REASON
                    </div>
                    <div style={{ fontSize: 14, color: "#fca5a5", lineHeight: 1.6 }}>
                      {selectedComplaint.rejectionReason}
                    </div>
                  </div>
                )}

                {/* Update Status Buttons */}
                <div>
                  <div style={styles.modalFieldLabel}>Update Status</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
                    {ALL_STATUSES.map((s) => {
                      const scfg     = STATUS_CONFIG[s];
                      const isActive = selectedComplaint.status === s;
                      return (
                        <button
                          key={s}
                          onClick={() => changeStatus(selectedComplaint.id, s)}
                          style={{
                            padding: "7px 14px", borderRadius: 20,
                            border: `1px solid ${scfg.color}`,
                            background: isActive ? scfg.bg : "transparent",
                            color: scfg.color,
                            cursor: "pointer", fontSize: 12, fontWeight: 600,
                            opacity: isActive ? 1 : 0.6,
                            transition: "all 0.2s",
                            fontFamily: "inherit",
                          }}
                        >
                          {isActive ? "✓ " : ""}{s}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </>
            )}
          </div>
        </div>
      )}

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          REJECT REASON MODAL
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      {rejectModal && (
        <div style={styles.modalOverlay} onClick={() => setRejectModal(false)}>
          <div style={{ ...styles.modalBox, maxWidth: 460 }} onClick={(e) => e.stopPropagation()}>

            <div style={styles.modalHeader}>
              <h2 style={{ ...styles.modalTitle, WebkitTextFillColor: "#ef4444" }}>
                🚫 Reject Complaint
              </h2>
              <button style={styles.closeBtn} onClick={() => setRejectModal(false)}>✕</button>
            </div>

            {/* Warning message */}
            <div style={{
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.3)",
              borderRadius: 12, padding: 14, marginBottom: 20,
              fontSize: 13, color: "#fca5a5", lineHeight: 1.6,
            }}>
              ⚠️ This complaint will be marked as <b>REJECTED</b>. Please provide a clear reason so the user understands what went wrong and how to fix it.
            </div>

            {/* Reason input */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ ...styles.modalFieldLabel, marginBottom: 8 }}>
                Rejection Reason <span style={{ color: "#ef4444" }}>*</span>
              </div>
              <textarea
                placeholder="e.g. The complaint was missing the bill number and date. Please resubmit with complete details..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows={5}
                style={{
                  width: "100%", boxSizing: "border-box",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(239,68,68,0.4)",
                  borderRadius: 12, padding: 14,
                  color: "#e2e8f0", fontSize: 14,
                  fontFamily: "inherit",
                  outline: "none", resize: "vertical", lineHeight: 1.6,
                }}
              />
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 6 }}>
                {rejectReason.length} characters
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: 12 }}>
              <button
                onClick={() => {
                  setRejectModal(false);
                  setRejectReason("");
                  setRejectingId(null);
                }}
                style={{
                  flex: 1, padding: "12px", borderRadius: 12,
                  border: "1px solid rgba(255,255,255,0.1)",
                  background: "transparent", color: "#94a3b8",
                  cursor: "pointer", fontSize: 14, fontFamily: "inherit",
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmReject}
                style={{
                  flex: 1, padding: "12px", borderRadius: 12, border: "none",
                  background: "linear-gradient(135deg, #ef4444, #dc2626)",
                  color: "white", cursor: "pointer",
                  fontSize: 14, fontWeight: 700, fontFamily: "inherit",
                  boxShadow: "0 4px 15px rgba(239,68,68,0.4)",
                }}
              >
                🚫 Confirm Rejection
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes floatOrb    { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-30px) scale(1.05)} }
        @keyframes fadeSlideIn { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulseRing   { 0%{transform:scale(1);opacity:1} 100%{transform:scale(2.5);opacity:0} }
        @keyframes modalIn     { from{opacity:0;transform:scale(0.95)} to{opacity:1;transform:scale(1)} }
      `}</style>

    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// STYLES
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const styles = {
  root:            { minHeight: "100vh", background: "linear-gradient(135deg, #0a0a14 0%, #0f0f23 50%, #0a0a14 100%)", fontFamily: "'DM Sans', sans-serif", color: "#e2e8f0", position: "relative", overflow: "hidden" },
  orb:             { position: "fixed", borderRadius: "50%", width: 400, height: 400, filter: "blur(80px)", animation: "floatOrb 8s ease-in-out infinite", pointerEvents: "none", zIndex: 0 },
  container:       { position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "40px 24px" },
  header:          { display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 36, animation: "fadeSlideIn 0.5s ease both" },
  eyebrow:         { fontSize: 11, letterSpacing: "0.3em", color: "#a78bfa", fontWeight: 600, marginBottom: 6 },
  title:           { fontFamily: "'Syne', sans-serif", fontSize: 36, fontWeight: 800, margin: 0, background: "linear-gradient(135deg, #e2e8f0, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  liveDot:         { display: "flex", alignItems: "center", gap: 8, fontSize: 11, letterSpacing: "0.15em", color: "#10b981", fontWeight: 600 },
  pulse:           { display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 0 0 rgba(16,185,129,0.5)", animation: "pulseRing 1.4s ease-out infinite" },
  statsGrid:       { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 },
  statCard:        { background: "rgba(255,255,255,0.04)", border: "1px solid", borderRadius: 16, padding: "20px 18px", backdropFilter: "blur(12px)", animation: "fadeSlideIn 0.5s ease both", transition: "transform 0.2s" },
  statIcon:        { width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 12 },
  statValue:       { fontFamily: "'Syne', sans-serif", fontSize: 34, fontWeight: 800, lineHeight: 1, marginBottom: 4 },
  statLabel:       { fontSize: 12, color: "#94a3b8", fontWeight: 500, marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.1em" },
  statBar:         { height: 4, borderRadius: 4, overflow: "hidden" },
  controls:        { display: "flex", gap: 12, marginBottom: 20, alignItems: "center", flexWrap: "wrap" },
  searchWrap:      { flex: 1, display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "10px 16px", backdropFilter: "blur(8px)" },
  searchIcon:      { fontSize: 14, opacity: 0.6 },
  searchInput:     { background: "none", border: "none", outline: "none", color: "#e2e8f0", fontFamily: "inherit", fontSize: 14, width: "100%" },
  filterWrap:      { display: "flex", gap: 8, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 4, flexWrap: "wrap" },
  filterBtn:       { background: "none", border: "none", color: "#94a3b8", cursor: "pointer", padding: "7px 14px", borderRadius: 9, fontSize: 12, fontWeight: 500, transition: "all 0.2s", fontFamily: "inherit" },
  filterBtnActive: { background: "rgba(167,139,250,0.2)", color: "#a78bfa" },
  tableCard:       { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, overflow: "hidden", backdropFilter: "blur(12px)" },
  tableHeader:     { display: "flex", padding: "14px 20px", background: "rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.07)" },
  th:              { flex: 1, fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", color: "#64748b", textTransform: "uppercase" },
  row:             { display: "flex", padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.04)", transition: "all 0.2s", animation: "fadeSlideIn 0.4s ease both", border: "1px solid transparent", borderRadius: 0 },
  td:              { flex: 1, fontSize: 14, display: "flex", alignItems: "center", gap: 8 },
  idCell:          { color: "#a78bfa", fontWeight: 700, fontFamily: "'Syne', sans-serif" },
  avatar:          { width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, #a78bfa, #38bdf8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#0a0a14", flexShrink: 0 },
  badge:           { padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, letterSpacing: "0.05em", transition: "box-shadow 0.2s" },
  select:          { background: "#1e1e30", border: "1px solid", borderRadius: 8, padding: "4px 8px", fontSize: 11, cursor: "pointer", outline: "none", fontFamily: "inherit" },
  empty:           { padding: 40, textAlign: "center", color: "#475569", fontSize: 15 },
  footer:          { marginTop: 16, textAlign: "right", fontSize: 13, color: "#475569" },
  modalOverlay:    { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 },
  modalBox:        { background: "linear-gradient(135deg, #13131f, #1a1a2e)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 24, padding: 32, width: "100%", maxWidth: 560, animation: "modalIn 0.25s ease both", maxHeight: "90vh", overflowY: "auto" },
  modalHeader:     { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 },
  modalTitle:      { fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, margin: 0, background: "linear-gradient(135deg, #e2e8f0, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  closeBtn:        { background: "rgba(255,255,255,0.08)", border: "none", color: "#e2e8f0", width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 14 },
  modalRow:        { display: "flex", gap: 20, marginBottom: 16 },
  modalField:      { flex: 1 },
  modalFieldLabel: { fontSize: 11, color: "#64748b", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 },
  modalFieldValue: { fontSize: 15, color: "#e2e8f0", fontWeight: 500 },
  modalDesc:       { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 14, fontSize: 14, color: "#94a3b8", lineHeight: 1.7 },
  modalLoading:    { padding: 40, textAlign: "center", color: "#64748b", fontSize: 15 },
};