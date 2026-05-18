const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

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
// OFFLINE QUOTES (NO API ERROR EVER)
// =====================
const quotesList = [
    { quote: "Stay hungry, stay foolish.", author: "Steve Jobs" },
    { quote: "The best way to predict the future is to create it.", author: "Peter Drucker" },
    { quote: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { quote: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
    { quote: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
    { quote: "Hard work beats talent when talent doesn’t work hard.", author: "Tim Notke" }
];

// =====================
// Get Random Quote + Save to DB
// =====================
app.get("/quote", async (req, res) => {
    try {
        const randomQuote =
            quotesList[Math.floor(Math.random() * quotesList.length)];

        const newQuote = new Quote({
            quote: randomQuote.quote,
            author: randomQuote.author
        });

        await newQuote.save();

        res.json(newQuote);

    } catch (err) {
        console.log("Error:", err);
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