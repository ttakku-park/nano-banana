const express = require("express");
const cors = require("cors");
require("dotenv").config();

const generateRoute = require("./routes/generateRoute");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use("/", generateRoute);

app.listen(port, () => {
  console.log(`🚀 Backend running at http://localhost:${port}`);
});
