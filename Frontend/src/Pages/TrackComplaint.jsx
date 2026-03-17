import React from "react";

function TrackComplaint() {

const complaints = [
{ id:101, title:"Road Damage", status:"Pending"},
{ id:102, title:"Water Leakage", status:"In Progress"},
{ id:103, title:"Street Light Issue", status:"Resolved"}
];

return(
<div className="container mt-4">

<h2>Track Complaints</h2>

<table className="table table-bordered">

<thead>
<tr>
<th>ID</th>
<th>Title</th>
<th>Status</th>
</tr>
</thead>

<tbody>
{complaints.map(c => (
<tr key={c.id}>
<td>{c.id}</td>
<td>{c.title}</td>
<td>{c.status}</td>
</tr>
))}

</tbody>

</table>

</div>
)
}

export default TrackComplaint;