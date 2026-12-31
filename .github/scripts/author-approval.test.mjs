import assert from "node:assert/strict";
import { test } from "node:test";
import { statusesFor } from "./author-approval.mjs";

const gated = { __typename: "User", login: "gated", databaseId: 277158053 };
const other = { __typename: "User", login: "other", databaseId: 1 };
const third = { __typename: "User", login: "third", databaseId: 2 };
const bot = { __typename: "Bot", login: "some-app" };
const review = (author, state, oid = "head") => ({ author, state, commit: { oid } });
const pr = (author, reviews = [], over = {}) => ({
  number: 1, headRefOid: "head", author, latestOpinionatedReviews: { nodes: reviews }, ...over,
});
const state = (...prs) => statusesFor(prs).map((s) => s.state);

test("another author's PR passes with no review", () => {
  assert.deepEqual(state(pr(other)), ["success"]);
});

test("a gated PR fails with no review", () => {
  assert.deepEqual(state(pr(gated)), ["failure"]);
});

test("a gated PR passes once another person approves the head commit", () => {
  assert.deepEqual(state(pr(gated, [review(other, "APPROVED")])), ["success"]);
});

test("an approval of an older commit does not count", () => {
  assert.deepEqual(state(pr(gated, [review(other, "APPROVED", "older")])), ["failure"]);
});

test("a dismissed approval or a change request does not count", () => {
  assert.deepEqual(state(pr(gated, [review(other, "DISMISSED")])), ["failure"]);
  assert.deepEqual(state(pr(gated, [review(other, "CHANGES_REQUESTED")])), ["failure"]);
});

test("one valid approval is enough beside another person's stale one", () => {
  assert.deepEqual(state(pr(gated, [review(other, "APPROVED", "older"), review(third, "APPROVED")])), ["success"]);
});

test("an approval by an app, a deleted account or the gated account does not count", () => {
  assert.deepEqual(state(pr(gated, [review(bot, "APPROVED"), review(null, "APPROVED"), review(gated, "APPROVED")])), ["failure"]);
});

test("a new login name does not lift the rule from the gated account", () => {
  assert.deepEqual(state(pr({ ...gated, login: "renamed" })), ["failure"]);
});

test("a second PR on the same commit cannot turn a gated PR green", () => {
  const [open, waiting] = [pr(other, [], { number: 2 }), pr(gated)];
  assert.deepEqual(state(open, waiting), ["failure"]);
  assert.deepEqual(state(waiting, open), ["failure"]);
});

test("each head commit gets its own result", () => {
  assert.deepEqual(statusesFor([pr(other, [], { headRefOid: "a" }), pr(gated, [], { headRefOid: "b" })]).map((s) => [s.sha, s.state]), [
    ["a", "success"],
    ["b", "failure"],
  ]);
});
