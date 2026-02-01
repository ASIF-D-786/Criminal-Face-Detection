import api from "../api/axios";

export const getAiResultsByComplaint = complaintId => {
  return api.get(`/api/ai-results/complaint/${complaintId}`);
};