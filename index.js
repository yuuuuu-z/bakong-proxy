const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/proxy-bakong", async (req, res) => {
  try {
    const { url, headers, body } = req.body;

    console.log("Proxying request to:", url);

    const response = await axios.post(url, body, { headers });

    res.json(response.data);
  } catch (error) {
    console.error("Proxy error:", error.message);
    res.status(error.response?.status || 500).json({
      error: error.message,
      data: error.response?.data,
    });
  }
});

app.get("/", (req, res) => {
  res.json({ message: "Bakong Proxy Service Running" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Proxy running on port ${PORT}`);
});
