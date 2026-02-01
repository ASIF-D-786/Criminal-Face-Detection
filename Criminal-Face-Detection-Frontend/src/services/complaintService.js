import api from "../api/axios";

/* ================= USER ================= */

export const createComplaint = (complaintData) => {
  return api.post("/api/complaints", complaintData);
};

export const createComplaintWithMedia = async (complaintData) => {
  const formData = new FormData();
  
  // Append all form fields
  Object.keys(complaintData).forEach(key => {
    if (key !== 'media') {
      formData.append(key, complaintData[key]);
    }
  });
  
  // Append media file if exists
  if (complaintData.media) {
    formData.append("media", complaintData.media);
  }

  return api.post("/api/complaints/with-media", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getMyComplaints = () => {
  return api.get("/api/complaints/my");
};

export const getComplaintById = (id) => {
  return api.get(`/api/complaints/${id}`);
};

/* ================= OFFICER ================= */

export const getAllComplaints = () => {
  return api.get("/api/complaints");
};

export const updateComplaintStatus = (complaintId, status) => {
  return api.put(`/api/complaints/${complaintId}/status?status=${status}`);
};