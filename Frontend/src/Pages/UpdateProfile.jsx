import { useState } from "react";

function UpdateProfile() {
  const [name, setName] = useState("Satyam");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleUpdate = (e) => {
    e.preventDefault();
    console.log({ name, phone, address });
    alert("Profile Updated (Frontend Only)");
  };

  return (
    <div>
      <h2>Update Profile</h2>
      <form onSubmit={handleUpdate}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />
        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <br /><br />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <br /><br />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default UpdateProfile;