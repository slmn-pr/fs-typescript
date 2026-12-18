import { BmiCategory } from "./types.ts";

export const calculateBmi = (height: number, weight: number): BmiCategory => {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  if (bmi < 18.5) {
    return "Underweight";
  } else if (bmi < 25) {
    return "Normal range";
  } else if (bmi < 30) {
    return "Overweight";
  } else {
    return "Obese";
  }
};

if (process.argv[1] === import.meta.filename) {
  // do not run this code if module is imported
  const args = process.argv.slice(2);

  if (args.length !== 2) {
    throw new Error("Please provide height and weight.");
  }

  const height = Number(args[0]);
  const weight = Number(args[1]);

  if (!Number.isFinite(height) || !Number.isFinite(weight)) {
    throw new Error("Height and weight must be valid numbers.");
  }

  if (height <= 0 || weight <= 0) {
    throw new Error("Height and weight must be positive.");
  }

  console.log(calculateBmi(height, weight));
}
