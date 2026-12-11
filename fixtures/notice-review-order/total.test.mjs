import assert from "node:assert/strict";
import test from "node:test";
import { lineTotal } from "./total.mjs";

test("a line without a quantity costs one unit", () => {
  assert.equal(lineTotal(125), 125);
});
