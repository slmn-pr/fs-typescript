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

const calculateExercises = (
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

console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2));
