import axios from "axios";

const API_URL = "https://dog.ceo/api/breeds/image/random";

export const fetchOneDog = async () => {
  const response = await axios.get(API_URL);
  return response.data.message;
};

export const fetchMultipleDogs = async (count) => {
  const requests = Array.from({ length: count }, () => axios.get(API_URL));

  const responses = await Promise.all(requests);
  return responses.map((res) => res.data.message);
};
