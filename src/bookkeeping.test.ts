import { describe, expect, it } from "vitest";
import { addEntry, summarize } from "./bookkeeping.js";

describe("记账软件", () => {
  it("记一笔 50 元午饭后，餐饮统计为 50，总数为 50", () => {
    const entries = addEntry([], {
      amount: 50,
      category: "餐饮",
      note: "午饭",
    });
    const stats = summarize(entries);
    expect(stats.byCategory["餐饮"]).toBe(50);
    expect(stats.total).toBe(50);
  });

  it("再记一笔 30 元交通后，总数为 80", () => {
    let entries = addEntry([], {
      amount: 50,
      category: "餐饮",
      note: "午饭",
    });
    entries = addEntry(entries, {
      amount: 30,
      category: "交通",
      note: "打车",
    });
    const stats = summarize(entries);
    expect(stats.total).toBe(80);
    expect(stats.byCategory["交通"]).toBe(30);
  });
});
