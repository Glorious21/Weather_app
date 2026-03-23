import axios from "axios";

const API_KEY = "9732a726dcfd4711a1f92c5654f2fcf6";

export const getNews = async () => {
  const response = await axios.get(
    "https://newsapi.org/v2/top-headlines",
    {
    params: {
  country: "us",
  category: "technology",
  apiKey: API_KEY
}
    }
  );

  return response.data.articles;
};


