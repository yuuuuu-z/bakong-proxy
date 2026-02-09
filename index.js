const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/proxy-bakong", async (req, res) => {
  try {
    const { url, headers, body } = req.body;

    // Validate URL
    if (!url || typeof url !== "string") {
      return res.status(400).json({ error: "Invalid URL", received: url });
    }

    console.log("Proxying request to:", url);
    console.log("With body:", body);

    // Make the actual request to Bakong
    const response = await axios.post(url, body, {
      headers: headers || {},
      timeout: 30000, // 30 second timeout
    });

    console.log("Success! Response:", response.data);
    res.json(response.data);
  } catch (error) {
    console.error("Proxy error:", error.message);
    console.error("Error details:", error.response?.data);

    res.status(error.response?.status || 500).json({
      error: error.message,
      data: error.response?.data,
      details: error.response?.statusText,
    });
  }
});

app.get("/", (req, res) => {
  res.json({
    message: "Bakong Proxy Service Running",
    status: "online",
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Proxy running on port ${PORT}`);
});
