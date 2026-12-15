import test from "node:test";
import assert from "node:assert/strict";
import { createProgressWriter, parseProgress } from "../app/progress-sync.ts";

const lesson = index => ({ activeLanguage: "Python", topics: { Python: index, Go: 3 } });

test("progress restore distinguishes an empty account from a failed or corrupted read", () => {
  assert.equal(parseProgress({ progress: null }), null);
  assert.deepEqual(parseProgress({ progress: lesson(0), updatedAt: "2026-01-01" }), lesson(0));
  for (const invalid of [null, {}, { progress: null, updatedAt: "2026-01-01" },
    { progress: {} }, { progress: lesson(-1) }, { progress: { activeLanguage: "Go", topics: [] } }]) {
    assert.throws(() => parseProgress(invalid));
  }
});

test("progress writes wait for restore, skip duplicates and serialize rapid changes", async () => {
  const sent = [];
  const first = Promise.withResolvers();
  const writer = createProgressWriter(async body => {
    sent.push(JSON.parse(body));
    if (sent.length === 1) await first.promise;
  });
  await writer.enqueue(lesson(0));
  writer.enable(lesson(1));
  await writer.enqueue(lesson(1));
  const saving = writer.enqueue(lesson(2));
  await writer.enqueue(lesson(3));
  await writer.enqueue(lesson(4));
  assert.deepEqual(sent, [lesson(2)]);
  first.resolve();
  await saving;
  await writer.enqueue(lesson(4));
  assert.deepEqual(sent, [lesson(2), lesson(4)]);
});

test("a failed save is retried on reconnect, never after leaving the workspace", async () => {
  const sent = [];
  const writer = createProgressWriter(async body => {
    sent.push(JSON.parse(body));
    if (sent.length !== 2) throw new Error("offline");
  });
  writer.enable(null);
  await writer.enqueue(lesson(2));
  await writer.retry();
  await writer.retry();
  await writer.enqueue(lesson(3));
  writer.stop();
  await writer.retry();
  await writer.enqueue(lesson(4));
  assert.deepEqual(sent, [lesson(2), lesson(2), lesson(3)]);
});
