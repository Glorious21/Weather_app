import express from "express";
import bodyParser from "body-parser";

import { getWeather } from "./services/weather.js";
import { getNews } from "./services/news.js";
import { getQuote } from "./services/quotes.js";

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");


app.get("/", async (req, res) => {
    res.render("index.ejs", { data: null, error: null });
});

app.post("/", async (req, res) => {
    const city = req.body.city;
    try {
        const weather = await getWeather(city);
        const news = await getNews();
        const quote = await getQuote();

        res.render("index.ejs", { 
            data: { weather, news, quote, city },  // ✅ city included
            error: null 
        });
    } catch (error) {
        console.error(error);
        res.render("index.ejs", { 
            data: null, 
            error: "Error fetching data. Please try again."  // ✅ proper error
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});