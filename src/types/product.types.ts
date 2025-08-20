import SalesStatsInterface from "./salesStats.types";

export default interface ProductInterface {
  id: string;
  img: string;
  name: string;
  category:
    | "Games & Hobbies"
    | "Smartphones & Gadgets"
    | "Beauty & Health"
    | "Audio Equipment";
  quantity: number;
  price: number;
  sales: number;
  status: "active" | "not active";
  salesStats: SalesStatsInterface;
}
