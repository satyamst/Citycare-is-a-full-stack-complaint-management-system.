import { useState } from "react";

function ManageComplaints(){

const [complaints,setComplaints] = useState([
{ id:101, title:"Road Damage", status:"Pending"},
{ id:102, title:"Water Leakage", status:"Pending"}
]);

const updateStatus = (id,newStatus) => {

const updated = complaints.map(c =>

c.id === id ? {...c,status:newStatus} : c

);

setComplaints(updated);

}

return(

<div className="container mt-4">

<h2>Manage Complaints</h2>

<table className="table table-bordered">

<thead>
<tr>
<th>ID</th>
<th>Title</th>
<th>Status</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{complaints.map(c => (

<tr key={c.id}>

<td>{c.id}</td>

<td>{c.title}</td>

<td>{c.status}</td>

<td>

<select
onChange={(e)=>updateStatus(c.id,e.target.value)}
>

<option>Pending</option>
<option>In Progress</option>
<option>Resolved</option>

</select>

</td>

</tr>

))}

</tbody>

</table>

</div>

)
}

export default ManageComplaints;