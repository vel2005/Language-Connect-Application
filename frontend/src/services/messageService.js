import api from "./api";

export const getMessages = async (
  sender,
  receiver
) => {

  const response = await api.get(
    `/messages?sender=${encodeURIComponent(sender)}&receiver=${encodeURIComponent(receiver)}`
  );

  return response.data;
};