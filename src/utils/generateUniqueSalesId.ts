let counter: number = 0;

export default function generateUniqueSalesId(): number {
  counter++;
  return counter;
}
