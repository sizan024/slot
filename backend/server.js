// server.js
require("dotenv").config(); // Must be first

const express = require("express");
const cors = require("cors");
const timelineRoutes = require("./routes/timeline");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/timeline", timelineRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
