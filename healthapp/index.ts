import express from "express";
import { calculateBmi } from "./src/bmiCalculator.ts";
import { calculateExercises } from "./src/exerciseCalculator.ts";

const app = express();
app.use(express.json());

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

app.post("/exercises", (request, response) => {
  const body: unknown = request.body;

  if (typeof body !== "object" || body === null) {
    return response.status(400).json({
      error: "malformatted parameters",
    });
  }

  const { daily_exercises, target } = body as Record<string, unknown>;

  // Check for missing parameters
  if (daily_exercises === undefined || target === undefined) {
    return response.status(400).json({
      error: "parameters missing",
    });
  }

  // Check parameter types
  if (
    !Array.isArray(daily_exercises) ||
    (typeof target !== "number" && typeof target !== "string")
  ) {
    return response.status(400).json({
      error: "malformatted parameters",
    });
  }

  const rawExercises: unknown[] = daily_exercises;

  if (
    rawExercises.length === 0 ||
    !rawExercises.every(
      (value) =>
        (typeof value === "number" || typeof value === "string") &&
        Number.isFinite(Number(value)) &&
        Number(value) >= 0,
    )
  ) {
    return response.status(400).json({
      error: "malformatted parameters",
    });
  }

  const parsedTarget = Number(target);

  if (!Number.isFinite(parsedTarget) || parsedTarget <= 0) {
    return response.status(400).json({
      error: "malformatted parameters",
    });
  }

  const dailyExercises = rawExercises.map(Number);

  const result = calculateExercises(dailyExercises, parsedTarget);

  return response.json(result);
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
