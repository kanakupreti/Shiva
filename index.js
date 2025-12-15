// require("dotenv").config();


// const express = require("express");
// const cors = require("cors");
// // require("dotenv").config();
// const mongoose = require("mongoose");
// const chatRoute = require("./routes/chat");
// app.use("/api", chatRoute);

// const app = express();
// app.use(cors());
// app.use(express.json());




// app.use("/api", chatRoute);


// IMPORT AI ROUTE
// const aiRoute = require("./routes/chat");
// app.use("/api", aiRoute);

// TEST ROUTE



// app.get("/", (req, res) => {
//     res.send("Backend is running. Use POST /api/chat");
// });
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("✅ MongoDB connected");
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB connection error:", err.message);
//   });
// const PORT = 5000;
// app.listen(PORT, () => {
//     console.log(`Backend running at http://localhost:${PORT}`);
// });



require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const chatRoute = require("./routes/chat");

const app = express();

/* middleware */
app.use(cors());
app.use(express.json());

/* routes */
// app.use("/api", chatRoute);
app.use("/api", require("./routes/chat"));

app.get("/", (req, res) => {
  res.send("✅ Backend is running");
});

/* mongodb connection */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('🚀 Server running at http://localhost:${PORT}');
});