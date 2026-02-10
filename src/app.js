const express = require("express");
const cors = require("cors");

const bfhlRoutes = require("./routes/bfhl.routes");
const errorHandler = require('./middlewares/errors.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", bfhlRoutes);

app.use(errorHandler);

module.exports = app;
