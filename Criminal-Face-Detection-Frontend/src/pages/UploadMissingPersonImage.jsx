import { useState } from "react";
import { uploadMissingPersonImage } from "../services/missingPersonService";

export default function UploadMissingPersonImage({ personId }) {
  const [file, setFile] = useState(null);

  const upload = async () => {
    await uploadMissingPersonImage(personId, file);
    alert("Image uploaded");
  };

  return (
    <div>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={upload}>Upload Image</button>
    </div>
  );
}