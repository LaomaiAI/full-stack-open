export interface ExerciseResult {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (hours: number[], target: number): ExerciseResult => {
  const periodLength = hours.length;
  const trainingDays = hours.filter(h => h > 0).length;
  const average = hours.reduce((a, b) => a + b, 0) / periodLength;
  const success = average >= target;
  let rating: number;
  let ratingDescription: string;
  if (average >= target) {
    rating = 3;
    ratingDescription = 'Great job, target reached!';
  } else if (average >= target * 0.75) {
    rating = 2;
    ratingDescription = 'Not too bad but could be better';
  } else {
    rating = 1;
    ratingDescription = 'You need to exercise more';
  }
  return { periodLength, trainingDays, success, rating, ratingDescription, target, average };
};

if (require.main === module) {
  const target = Number(process.argv[2]);
  const hours = process.argv.slice(3).map(Number);
  if (isNaN(target) || hours.length === 0 || hours.some(isNaN)) {
    console.log('Usage: npm run calculateExercises -- <target> <day1> <day2> ...');
    process.exit(1);
  }
  console.log(calculateExercises(hours, target));
}
