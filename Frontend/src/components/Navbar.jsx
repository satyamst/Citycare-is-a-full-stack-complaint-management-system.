import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

const navigate = useNavigate();

const isLoggedIn = localStorage.getItem("token");

const handleLogout = () => {
localStorage.removeItem("token");
navigate("/");
};

return (

<nav
style={{
display: "flex",
justifyContent: "space-between",
alignItems: "center",
padding: "12px 30px",
background: "#0f172a",
color: "#fff",
}}
>

<h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
🏙️ CityCare
</h2>

<div style={{ display: "flex", gap: "20px" }}>

{!isLoggedIn ? (

<>
<Link to="/login" style={linkStyle}>Login</Link>
<Link to="/register" style={linkStyle}>Register</Link>
</>

) : (

<>
<Link to="/complaint/new" style={linkStyle}>New Complaint</Link>

<span
onClick={handleLogout}
style={{ ...linkStyle, color: "#f87171", cursor: "pointer" }}
>
Logout
</span>
</>

)}

</div>

</nav>

);

}

const linkStyle = {
color: "#fff",
textDecoration: "none",
};

export default Navbar;