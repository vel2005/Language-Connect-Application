import api from "./api";

export const correctGrammar = async (
  text
) => {

  const response =
    await api.post(
      "/ai/correct",
      {
        text,
      }
    );

  return response.data;
};