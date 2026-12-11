import assert from "node:assert/strict";
import test from "node:test";
import { lineTotal } from "./total.mjs";

test("a line without a quantity costs one unit", () => {
  assert.equal(lineTotal(125), 125);
});

test("a line total uses the quantity, including zero", () => {
  assert.equal(lineTotal(125, 3), 375);
  assert.equal(lineTotal(125, 0), 0);
});
