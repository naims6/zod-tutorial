import express, { Application } from "express";
const app: Application = express();

app.get("/", (_req, res) => {
  res.send("Hello World!");
});

app.listen(5000, () => {
  console.log(`Server is running on http://localhost:5000`);
});
