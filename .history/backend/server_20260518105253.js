const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

// =====================
// MongoDB Connection
// =====================
mongoose.connect("mongodb://127.0.0.1:27017/quotesdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));

// =====================
// Schema
// =====================
const quoteSchema = new mongoose.Schema({
    quote: String,
    author: String,
    date: { type: Date, default: Date.now }
});

const Quote = mongoose.model("Quote", quoteSchema);

// =====================
// Get Random Quote + Save
// =====================
app.get("/quote", async (req, res) => {
    try {
        const response = await axios.get("https://api.quotable.io/random");

        const newQuote = new Quote({
            quote: response.data.content,
            author: response.data.author
        });

        await newQuote.save();

        res.json(newQuote);

    } catch (err) {
        console.log("Quote API Error:", err.message);
        res.status(500).send("Error fetching quote");
    }
});

// =====================
// Get History
// =====================
app.get("/history", async (req, res) => {
    try {
        const quotes = await Quote.find().sort({ _id: -1 });
        res.json(quotes);
    } catch (err) {
        res.status(500).send("Error loading history");
    }
});

// =====================
// Start Server
// =====================
app.listen(5000, () => {
    console.log("Server running on port 5000");
});