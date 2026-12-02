import { describe, it, expect } from "vitest";
import { merge } from "./merge";


describe("merge", () => {
  it("รวมอาร์เรย์สามชุดและเรียงจากน้อยไปมาก", () => {
    const result = merge([1, 6], [3, 4], [5, 2]);
    console.log(result);
    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("รองรับอาร์เรย์ว่าง", () => {
    expect(merge([], [1], [])).toEqual([1]);
  });
});