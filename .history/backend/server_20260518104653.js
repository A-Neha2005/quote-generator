const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const https = require("https");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/quotesdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const quoteSchema = new mongoose.Schema({
    quote: String,
    author: String,
    date: { type: Date, default: Date.now }
});

const Quote = mongoose.model("Quote", quoteSchema);

// 🔥 GET QUOTE (NO FETCH - PURE HTTPS FIX)
app.get("/quote", async (req, res) => {
    https.get("https://api.quotable.io/random", (response) => {
        let data = "";

        response.on("data", chunk => {
            data += chunk;
        });

        response.on("end", async () => {
            try {
                const json = JSON.parse(data);

                const newQuote = new Quote({
                    quote: json.content,
                    author: json.author
                });

                await newQuote.save();

                res.json(newQuote);

            } catch (err) {
                console.log(err);
                res.status(500).send("Error parsing quote");
            }
        });

    }).on("error", (err) => {
        console.log(err);
        res.status(500).send("API request failed");
    });
});

// History
app.get("/history", async (req, res) => {
    const quotes = await Quote.find().sort({ _id: -1 });
    res.json(quotes);
});

// Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});