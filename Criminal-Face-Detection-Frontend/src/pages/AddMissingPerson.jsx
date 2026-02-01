import { useState } from "react";
import { createMissingPerson } from "../services/missingPersonService";
import { useNavigate } from "react-router-dom";

export default function AddMissingPerson() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    lastSeenLocation: "",
    description: ""
  });

  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async e => {
    e.preventDefault();
    await createMissingPerson(form);
    alert("Missing person reported");
    navigate("/missing-persons");
  };

  return (
    <div style={{ padding: 20, maxWidth: 500 }}>
      <h2>Report Missing Person</h2>

      <form onSubmit={submit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <br /><br />

        <input name="age" type="number" placeholder="Age" onChange={handleChange} />
        <br /><br />

        <input name="gender" placeholder="Gender" onChange={handleChange} />
        <br /><br />

        <textarea
          name="lastSeenLocation"
          placeholder="Last Seen Location"
          onChange={handleChange}
        />
        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}