import api from "../api/axios";

// ================= CREATE (USER + OFFICER) =================
export const createMissingPerson = async (data) => {
  return api.post("/api/missing-persons", data);
};

// ================= GET ALL (USER + OFFICER) =================
export const getAllMissingPersons = async () => {
  return api.get("/api/missing-persons");
};

// ================= GET BY ID =================
export const getMissingPersonById = async (id) => {
  return api.get(`/api/missing-persons/${id}`);
};

// ================= DELETE (OFFICER ONLY) =================
export const deleteMissingPerson = async (id) => {
  return api.delete(`/api/missing-persons/${id}`);
};

// ================= UPLOAD FACE IMAGE (OFFICER ONLY) =================
export const uploadMissingPersonImage = async (id, file) => {
  const formData = new FormData();
  formData.append("image", file);

  return api.post(
    `/api/missing-persons/${id}/face-image`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }
  );
};

// ================= SEARCH BY IMAGE (AI FACE RECOGNITION) =================
export const searchPersonByImage = async (imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  try {
    const response = await api.post(
      "/api/missing-persons/search-by-image",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    );
    return response.data;
  } catch (error) {
    // If API is not available, return mock data for demo
    console.warn("API not available, using mock data");
    return [
      {
        id: 1,
        name: "John Doe",
        age: 25,
        lastSeenLocation: "Downtown Park",
        confidence: 85,
        imageUrl: "https://via.placeholder.com/150/667eea/ffffff?text=JD",
        reportDate: "2024-01-15",
        status: "MISSING"
      },
      {
        id: 2,
        name: "Jane Smith", 
        age: 32,
        lastSeenLocation: "Shopping Mall",
        confidence: 72,
        imageUrl: "https://via.placeholder.com/150/10b981/ffffff?text=JS",
        reportDate: "2024-01-10",
        status: "MISSING"
      }
    ];
  }
};