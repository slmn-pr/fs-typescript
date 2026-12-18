interface ExerciseResult {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: 1 | 2 | 3;
  ratingDescription: string;
  target: number;
  average: number;
}

type ExerciseInput = number[];

export const calculateExercises = (
  dailyExerciseHours: ExerciseInput,
  target: number,
): ExerciseResult => {
  if (dailyExerciseHours.length === 0) {
    throw new Error("dailyExerciseHours array cannot be empty");
  }

  const periodLength = dailyExerciseHours.length;
  const trainingDays = dailyExerciseHours.filter((hours) => hours > 0).length;
  const average =
    dailyExerciseHours.reduce((sum, hours) => sum + hours, 0) / periodLength;

  const success = average >= target;

  return {
    periodLength,
    trainingDays,
    success,
    rating: success ? 3 : average >= target * 0.75 ? 2 : 1,
    ratingDescription: success
      ? "Great job! You've met your target."
      : average >= target * 0.75
        ? "not too bad but could be better"
        : "Keep going",
    target,
    average,
  };
};

if (process.argv[1] === import.meta.filename) {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    throw new Error("Please provide a target and at least one exercise value.");
  }

  const target = Number(args[0]);
  const dailyExerciseHours = args.slice(1).map(Number);

  if (!Number.isFinite(target) || target <= 0) {
    throw new Error("Target must be a positive number.");
  }

  if (
    dailyExerciseHours.some((hours) => !Number.isFinite(hours) || hours < 0)
  ) {
    throw new Error("Exercise hours must be valid non-negative numbers.");
  }

  console.log(calculateExercises(dailyExerciseHours, target));
}
