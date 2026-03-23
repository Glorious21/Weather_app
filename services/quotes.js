import axios from 'axios';

const API_KEY = "2CettL2Mso7D5c3yK5mmk88oZvQHxriKgT5B5qEs"; // Replace with your API key

export const getQuote = async () => {
    const response = await axios.get("https://api.api-ninjas.com/v2/randomquotes", {
        headers: { 'X-Api-Key': API_KEY }
    });
    return response.data[0];
}


