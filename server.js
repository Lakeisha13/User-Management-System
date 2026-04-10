const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes); 

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.listen(process.env.PORT, "0.0.0.0", () =>
  console.log(`Server running on port ${process.env.PORT}`)
);