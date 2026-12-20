import express from "express";

const app = express();
app.use(express.json());

app.get("/api/ping", (_request, response) => {
  response.send({ pong: "pong" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Successfully connected on port ${PORT}`);
});
