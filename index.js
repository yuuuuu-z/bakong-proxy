const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/proxy-bakong", async (req, res) => {
  try {
    const { url, headers, body } = req.body;

    if (!url || typeof url !== "string") {
      return res.status(400).json({ error: "Invalid URL" });
    }

    console.log("Proxying to:", url);
    console.log("Body:", body);

    // Use more complete browser-like headers
    const browserHeaders = {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
      Accept: "application/json, text/plain, */*",
      "Accept-Language": "en-US,en;q=0.9",
      "Accept-Encoding": "gzip, deflate, br",
      "Content-Type": "application/json",
      Origin: "https://bakong.nbc.gov.kh",
      Referer: "https://bakong.nbc.gov.kh/",
      "sec-ch-ua":
        '"Not A(Brand";v="99", "Google Chrome";v="121", "Chromium";v="121"',
      "sec-ch-ua-mobile": "?0",
      "sec-ch-ua-platform": '"macOS"',
      "Sec-Fetch-Dest": "empty",
      "Sec-Fetch-Mode": "cors",
      "Sec-Fetch-Site": "same-site",
      ...headers, // Merge with provided headers (Authorization token)
    };

    const response = await axios.post(url, body, {
      headers: browserHeaders,
      timeout: 30000,
    });

    console.log("✅ Success!");
    res.json(response.data);
  } catch (error) {
    console.error("❌ Error:", error.message);

    res.status(error.response?.status || 500).json({
      error: error.message,
      data: error.response?.data,
    });
  }
});

app.get("/", (req, res) => {
  res.json({ message: "Bakong Proxy Running", status: "online" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Proxy on port ${PORT}`);
});
