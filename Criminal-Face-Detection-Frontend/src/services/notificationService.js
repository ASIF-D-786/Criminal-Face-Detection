import api from "../api/axios";

// ================= ALL NOTIFICATIONS (AUTO ROLE BASED) =================
// USER  -> personal notifications
// OFFICER -> role notifications + broadcasts
export const getNotifications = async () => {
  return api.get("/api/notifications");
};

// ================= MARK AS READ =================
export const markAsRead = async (id) => {
  return api.put(`/api/notifications/${id}/read`);
};

// ================= MARK ALL AS READ =================
export const markAllAsRead = async () => {
  return api.put("/api/notifications/mark-all-read");
};

// ================= DELETE NOTIFICATION =================
export const deleteNotification = async (id) => {
  return api.delete(`/api/notifications/${id}`);
};

// ================= GET UNREAD COUNT =================
export const getUnreadCount = async () => {
  return api.get("/api/notifications/unread-count");
};