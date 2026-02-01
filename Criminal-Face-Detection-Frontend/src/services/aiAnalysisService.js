import api from "../api/axios";

export const getAnalysisByComplaint = async (complaintId) => {
  return api.get(`/api/analysis/complaint/${complaintId}`);
};