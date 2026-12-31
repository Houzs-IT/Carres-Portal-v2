// Posts the "author-approval" status on the head commit of every open PR. A PR opened by the gated account needs
// another person's approval of its current head commit; everyone else's passes. Run by author-approval.yml.
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const CONTEXT = "author-approval";
// The account whose PRs need an approval, by id because a login can be renamed.
const GATED_ID = 277158053;

// writersOnly: GitHub returns only reviews by people with write access, the latest approve/reject/dismissed per person.
const QUERY = `query($owner: String!, $repo: String!, $endCursor: String) {
  repository(owner: $owner, name: $repo) {
    pullRequests(states: OPEN, first: 50, after: $endCursor) {
      pageInfo { hasNextPage endCursor }
      nodes {
        number
        headRefOid
        author { __typename login ... on User { databaseId } }
        latestOpinionatedReviews(first: 100, writersOnly: true) {
          nodes { state author { __typename login ... on User { databaseId } } commit { oid } }
        }
        commits(last: 1) { nodes { commit { oid status { context(name: "${CONTEXT}") { state } } } } }
      }
    }
  }
}`;

const isGated = (pr) => pr.author?.databaseId === GATED_ID;

const isApproved = (pr) =>
  pr.latestOpinionatedReviews.nodes.some(
    (review) =>
      review.state === "APPROVED" &&
      review.commit?.oid === pr.headRefOid &&
      review.author?.__typename === "User" &&
      review.author.databaseId !== GATED_ID,
  );

/** One status per head commit. PRs sharing a commit share its status, so one unapproved gated PR fails it. */
export function statusesFor(prs) {
  return [...new Set(prs.map((pr) => pr.headRefOid))].map((sha) => {
    const gated = prs.filter((pr) => pr.headRefOid === sha && isGated(pr));
    const waiting = gated.find((pr) => !isApproved(pr));
    if (waiting) {
      return { sha, state: "failure", description: `#${waiting.number} needs another person's approval of its latest commit` };
    }
    return { sha, state: "success", description: gated.length ? "Approved by another person" : "No approval needed for this author" };
  });
}

function main() {
  const [owner, repo] = process.env.GITHUB_REPOSITORY.split("/");
  const pages = JSON.parse(
    execFileSync("gh", ["api", "graphql", "--paginate", "--slurp", "-f", `query=${QUERY}`, "-f", `owner=${owner}`, "-f", `repo=${repo}`], {
      encoding: "utf8",
    }),
  );
  const prs = pages.flatMap((page) => page.data.repository.pullRequests.nodes);
  // GitHub keeps at most 1000 statuses per commit and context, so an unchanged one is not posted again.
  const posted = new Map(
    prs.flatMap((pr) => pr.commits.nodes).map(({ commit }) => [commit.oid, commit.status?.context?.state.toLowerCase()]),
  );
  for (const { sha, state, description } of statusesFor(prs)) {
    const unchanged = posted.get(sha) === state;
    console.log(`${sha} ${state} ${description}${unchanged ? " (unchanged)" : ""}`);
    if (unchanged || process.argv.includes("--dry-run")) continue;
    try {
      execFileSync("gh", ["api", `repos/${owner}/${repo}/statuses/${sha}`, "-f", `context=${CONTEXT}`, "-f", `state=${state}`, "-f", `description=${description}`]);
    } catch {
      // gh already printed why; one refused commit must not leave the other PRs without a result.
      process.exitCode = 1;
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
