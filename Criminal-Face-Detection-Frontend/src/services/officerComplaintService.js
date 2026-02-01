import api from "../api/axios";

export const getAllComplaints = () => {
  return api.get("/api/complaints");
};

export const updateComplaintStatus = (complaintId, status) => {
  return api.put(`/api/complaints/${complaintId}/status`, {
    status,
  });
};