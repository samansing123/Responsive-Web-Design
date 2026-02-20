const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;


const API_KEY = "e2fa7a41"; 

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/movies", async (req, res) => {
    const search = req.query.search;
    
    
    if (!search) {
        return res.json({ Response: "False", Error: "No search term provided" });
    }

    try {
        const response = await fetch(`http://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error("Server Error:", error); 
        res.status(500).json({ error: "Something went wrong" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});