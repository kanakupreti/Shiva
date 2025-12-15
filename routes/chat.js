// const express = require("express");
// const axios = require("axios");

// const router = express.Router();

// router.post("/chat", async (req, res) => {
//   const { query, persona } = req.body;

//   try {
//     const response = await axios.post("http://127.0.0.1:6000/ask", {
//       query,
//       persona
//     });

//     res.json(response.data);
//   } catch (error) {
//     console.error("Python AI error:", error.message);
//     res.status(500).json({ error: "AI service unavailable" });
//   }
// });

// module.exports = router;


const express = require("express");
const axios = require("axios");

const router = express.Router();

router.post("/chat", async (req, res) => {
  const { query } = req.body;

  try {
    const response = await axios.post(
      "http://127.0.0.1:6000/ask",
      { query }
    );

    res.json(response.data);
  } catch (error) {
    console.error("Python AI error:", error.message);
    res.status(500).json({ error: "AI service unavailable" });
  }
});

module.exports = router;