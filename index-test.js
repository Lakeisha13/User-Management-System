const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

async function testIndexes() {
  await mongoose.connect(process.env.MONGO_URI);

  const result = await User.find({ name: "Lakeisha Lobo" })
    .explain("executionStats");

  console.log(result.executionStats);

  process.exit();
}

testIndexes();