import api from "./api";

export const translateText = async (
  text,
  source,
  target
) => {

  const response = await api.post(
    "/translate",
    {
      text,
      source,
      target,
    }
  );

  return response.data;
};