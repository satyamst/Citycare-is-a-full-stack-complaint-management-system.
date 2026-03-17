import React, { useState } from "react";
import { useParams } from "react-router-dom";

function ComplaintDetail(){

const {id} = useParams();

const [status,setStatus] = useState("Pending");

return(

<div className="container mt-4">

<h3>Complaint Details</h3>

<div className="card shadow p-4">

<p><strong>Complaint ID:</strong> {id}</p>

<p><strong>User:</strong> Rahul Sharma</p>

<p><strong>Email:</strong> rahul@email.com</p>

<p><strong>Category:</strong> Internet</p>

<p><strong>Description:</strong> Internet not working since morning</p>

<p><strong>Status:</strong> {status}</p>

<hr/>

<h5>Update Status</h5>

<select
className="form-select w-25"
onChange={(e)=>setStatus(e.target.value)}
>

<option>Pending</option>
<option>In Progress</option>
<option>Resolved</option>

</select>

<button className="btn btn-primary mt-3">
Save Update
</button>

</div>

</div>

)

}

export default ComplaintDetail;