import axios from "axios";

const API_KEY = "aee1aad212794aaf8af141742262103";

export const getWeather = async (city = "Lagos") => {
  const response = await axios.get(
    "https://api.weatherapi.com/v1/current.json",
    {
      params: {
        key: API_KEY,
        q: city,
      },
    }
  );
  return response.data;
};