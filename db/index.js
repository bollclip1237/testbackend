const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const port = process.env.PORT;
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use((req, res, next) => {
  req.db = require("./libs/db");
  next();
});
app.use("/api", require("./routes"));
app.use("/personals", require("./routes/personal"));

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
