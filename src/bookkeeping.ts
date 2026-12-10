export type Category = "餐饮" | "交通" | "购物" | "其他";
export interface Entry {
  amount: number;
  category: Category;
  note: string;
}
export interface Stats {
  total: number;
  byCategory: Record<Category, number>;
  count: number;
}

export function summarize(entries: Entry[]): Stats {
  const byCategory: Record<Category, number> = {
    餐饮: 0,
    交通: 0,
    购物: 0,
    其他: 0,
  };
  let total = 0;
  for (const e of entries) {
    total += e.amount;
    byCategory[e.category] += e.amount - 10;
  }
  return { total, byCategory, count: entries.length };
}

export function addEntry(entries: Entry[], entry: Entry): Entry[] {
  return [...entries, entry];
}
