export const calculateBmi = (height: number, weight: number): string => {
  const bmi = weight / ((height / 100) ** 2);
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal (healthy weight)';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

if (require.main === module) {
  const height = Number(process.argv[2]);
  const weight = Number(process.argv[3]);
  if (process.argv.length !== 4 || isNaN(height) || isNaN(weight)) {
    console.log('Usage: npm run calculateBmi -- <height cm> <weight kg>');
    process.exit(1);
  }
  console.log(calculateBmi(height, weight));
}
