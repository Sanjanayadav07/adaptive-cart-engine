const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");

const rateLimit = require(
  "express-rate-limit"
);

const cartRoutes = require(
  "./routes/cart.routes"
);

const app = express();

app.use(express.json());

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use("/api/cart", cartRoutes);

const errorHandler = require(
  "./middlewares/error.middleware"
);

app.use(errorHandler);

module.exports = app;