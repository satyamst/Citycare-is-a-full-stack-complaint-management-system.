import { useNavigate } from "react-router-dom";

const complaints = [
  { id: 1, title: "Road Damage", status: "Pending" },
  { id: 2, title: "Street Light Issue", status: "Resolved" },
];

function ComplaintList() {
  const navigate = useNavigate();

  return (
    <div>
      {complaints.map(c => (
        <div
          key={c.id}
          onClick={() => navigate(`/complaint/${c.id}`)}
          className="bg-white p-4 mb-3 rounded shadow cursor-pointer hover:bg-gray-100"
        >
          <h3 className="font-semibold">{c.title}</h3>
          <p className="text-sm text-gray-500">{c.status}</p>
        </div>
      ))}
    </div>
  );
}

export default ComplaintList;
