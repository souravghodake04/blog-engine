const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

const postsRouter = require("./src/routes/posts");

app.use("/api/posts", postsRouter);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});