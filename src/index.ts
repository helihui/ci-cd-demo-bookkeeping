import { addEntry, summarize } from "./bookkeeping.js";

const entries = addEntry([], {
  amount: 50,
  category: "餐饮",
  note: "午饭",
});
console.log(summarize(entries));
