import assert from "node:assert/strict";
import { test } from "node:test";
import { statusesFor } from "./author-approval.mjs";

const jess = { __typename: "User", login: "limchaichiew-lgtm", databaseId: 277158053 };
const yh = { __typename: "User", login: "yhcominthruWork", databaseId: 312401426 };
const chew = { __typename: "User", login: "Chew98", databaseId: 278253728 };
const bot = { __typename: "Bot", login: "some-app" };
const review = (author, state, oid = "head") => ({ author, state, commit: { oid } });
const pr = (author, reviews = [], over = {}) => ({
  number: 1, headRefOid: "head", author, latestOpinionatedReviews: { nodes: reviews }, ...over,
});
const state = (...prs) => statusesFor(prs).map((s) => s.state);

test("another author's PR passes with no review", () => {
  assert.deepEqual(state(pr(yh)), ["success"]);
});

test("Jess's PR fails with no review", () => {
  assert.deepEqual(state(pr(jess)), ["failure"]);
});

test("Jess's PR passes once another person approves the head commit", () => {
  assert.deepEqual(state(pr(jess, [review(yh, "APPROVED")])), ["success"]);
});

test("an approval of an older commit does not count", () => {
  assert.deepEqual(state(pr(jess, [review(yh, "APPROVED", "older")])), ["failure"]);
});

test("a dismissed approval or a change request does not count", () => {
  assert.deepEqual(state(pr(jess, [review(yh, "DISMISSED")])), ["failure"]);
  assert.deepEqual(state(pr(jess, [review(yh, "CHANGES_REQUESTED")])), ["failure"]);
});

test("one valid approval is enough beside another person's stale one", () => {
  assert.deepEqual(state(pr(jess, [review(yh, "APPROVED", "older"), review(chew, "APPROVED")])), ["success"]);
});

test("an approval by an app, a deleted account or Jess does not count", () => {
  assert.deepEqual(state(pr(jess, [review(bot, "APPROVED"), review(null, "APPROVED"), review(jess, "APPROVED")])), ["failure"]);
});

test("a new login name does not lift the rule from Jess's account", () => {
  assert.deepEqual(state(pr({ ...jess, login: "renamed" })), ["failure"]);
});

test("a second PR on the same commit cannot turn Jess's PR green", () => {
  const [mine, hers] = [pr(yh, [], { number: 2 }), pr(jess)];
  assert.deepEqual(state(mine, hers), ["failure"]);
  assert.deepEqual(state(hers, mine), ["failure"]);
});

test("each head commit gets its own result", () => {
  assert.deepEqual(statusesFor([pr(yh, [], { headRefOid: "a" }), pr(jess, [], { headRefOid: "b" })]).map((s) => [s.sha, s.state]), [
    ["a", "success"],
    ["b", "failure"],
  ]);
});
