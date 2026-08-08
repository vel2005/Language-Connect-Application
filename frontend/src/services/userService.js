import api from "./api";

export const getProfile = async () => {
  const response = await api.get("/users/me");
  return response.data;
};

export const updateProfile = async (profileData) => {
  const response = await api.put("/users/profile", profileData);
  return response.data;
};

export const searchUsers = async (keyword) => {
  const response = await api.get(`/users/search?keyword=${encodeURIComponent(keyword || "")}`);
  return response.data;
};

export const sendFriendRequest = async (receiverId) => {
  const response = await api.post(`/friends/request/${receiverId}`);
  return response.data;
};

export const getFriendRequests = async () => {
  const response = await api.get("/friends/requests");
  return response.data;
};

export const acceptRequest = async (requestId) => {
  const response = await api.put(`/friends/accept/${requestId}`);
  return response.data;
};

export const rejectRequest = async (requestId) => {
  const response = await api.put(`/friends/reject/${requestId}`);
  return response.data;
};

export const getFriends = async () => {
  const response = await api.get("/friends/list");
  return response.data;
};