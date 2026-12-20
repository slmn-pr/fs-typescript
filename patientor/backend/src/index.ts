import express from "express";
import cors from "cors";
import diagnosesRouter from "./routes/diagnoses";
import patientsRouter from "./routes/patients";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/api/ping", (_request, response) => {
  response.send({ pong: "pong" });
});

app.use("/api/diagnoses", diagnosesRouter);
app.use("/api/patients", patientsRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Successfully connected on port ${PORT}`);
});
