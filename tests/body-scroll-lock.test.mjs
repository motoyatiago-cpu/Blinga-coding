import assert from "node:assert/strict";
import test from "node:test";
import { lockBodyScroll } from "../app/body-scroll-lock.ts";

test("opening a result from search closes both layers without stranding body overflow", () => {
  const body = { style: { overflow: "" } };
  const exitLab = lockBodyScroll(body);
  const closeSearch = lockBodyScroll(body);

  exitLab();
  assert.equal(body.style.overflow, "hidden");
  closeSearch();
  assert.equal(body.style.overflow, "");
});

test("dismissing a modal leaves any underlying layer locked until it is closed", () => {
  const body = { style: { overflow: "auto" } };
  const exitLab = lockBodyScroll(body);
  const closeSearch = lockBodyScroll(body);

  closeSearch();
  closeSearch(); // Cleanup is safe to call more than once.
  assert.equal(body.style.overflow, "hidden");
  exitLab();
  assert.equal(body.style.overflow, "auto");
});
