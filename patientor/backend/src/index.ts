import express from "express";
import cors from "cors";
import diagnosesRouter from "./routes/diagnoses";


const app = express();
app.use(express.json());
app.use(cors());

app.get("/api/ping", (_request, response) => {
  response.send({ pong: "pong" });
});

app.get("/api/patients", (_request, response) => {
  response.send({ data: [] });
});

app.use("/api/diagnoses", diagnosesRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Successfully connected on port ${PORT}`);
});
