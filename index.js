const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const router = require("./routes/todoRoutes.js");
const live_url =
  "mongodb+srv://Dev_Rolaj:Dev_Rolaj93@cluster0.bvv6aat.mongodb.net/UserDB?appName=Cluster0";
const local_url = "mongodb://localhost:27017/userDB";

//connect to MongoDB
mongoose
  .connect(live_url) // connect to the database
  .then(() => console.log("MongoDB connected")) // log success message
  .catch((err) => console.log("connection Error: ", err)); // log error message if connection fails

const app = express();
app.use(cors());
app.use(express.json());
app.use("/todos", router);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const port = 3000;
app.listen(port, () => {
  console.log("server is running on port ${port}");
});

