export default interface SalesStatsInterface {
  id: number;
  client: string;
  date: string;
  totalPrice: number;
  status: "on the way" | "delivered";
}
