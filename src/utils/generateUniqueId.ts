let count: number = 0;

export default function generateUniqueId(): string {
  return `prefix--${count++}`;
}
