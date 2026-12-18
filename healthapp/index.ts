import express from "express";
import { calculateBmi } from "./src/bmiCalculator.ts";

const app = express();

app.get("/hello", (_request, response) => {
  response.send("Hello Full Stack!");
});

app.get("/bmi", (request, response) => {
  const { height, weight } = request.query;

  if (typeof height !== "string" || typeof weight !== "string") {
    return response.status(400).json({
      error: "malformatted parameters",
    });
  }

  const parsedHeight = Number(height);
  const parsedWeight = Number(weight);

  if (
    !Number.isFinite(parsedHeight) ||
    !Number.isFinite(parsedWeight) ||
    parsedHeight <= 0 ||
    parsedWeight <= 0
  ) {
    return response.status(400).json({
      error: "malformatted parameters",
    });
  }

  const bmi = calculateBmi(parsedHeight, parsedWeight);

  return response.json({
    weight: parsedWeight,
    height: parsedHeight,
    bmi,
  });
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
