import { useState } from "react";
import {
  createMissingPerson,
  uploadMissingPersonImage
} from "../services/missingPersonService";

export default function CreateMissingPerson() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    lastSeenLocation: "",
    description: ""
  });
  const [image, setImage] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    const res = await createMissingPerson(form);

    if (image) {
      await uploadMissingPersonImage(res.data.id, image);
    }

    alert("Missing person added");
    setForm({
      name: "",
      age: "",
      gender: "",
      lastSeenLocation: "",
      description: ""
    });
    setImage(null);
  };

  return (
    <form onSubmit={submit} style={{ padding: 20 }}>
      <h2>Add Missing Person</h2>

      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} /><br /><br />
      <input placeholder="Age" onChange={e => setForm({ ...form, age: e.target.value })} /><br /><br />
      <input placeholder="Gender" onChange={e => setForm({ ...form, gender: e.target.value })} /><br /><br />
      <input placeholder="Last Seen Location" onChange={e => setForm({ ...form, lastSeenLocation: e.target.value })} /><br /><br />
      <textarea placeholder="Description" onChange={e => setForm({ ...form, description: e.target.value })} /><br /><br />

      <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} /><br /><br />

      <button type="submit">Save</button>
    </form>
  );
}