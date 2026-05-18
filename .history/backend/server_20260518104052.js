const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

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

// Get random quote (API)
app.get("/quote", async (req, res) => {
    try {
        const response = await fetch("https://api.quotable.io/random");
        const data = await response.json();

        const newQuote = new Quote({
            quote: data.content,
            author: data.author
        });

        await newQuote.save();

        res.json(newQuote);
    } catch (err) {
        res.status(500).send("Error fetching quote");
    }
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