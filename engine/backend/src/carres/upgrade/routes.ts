// Carres only (not part of Houzs's code). What other systems sent during a maintenance and could not be put in after
// it: a customer's answer, a service request, dates from the delivery sheet. Staff who work Delivery Planning see the
// list on that page (frontend carres/KeptItems.tsx), and settle each line. It is empty in normal use.
import { Hono } from "hono";
import type { Env } from "../../types";
import { requirePageAccess } from "../../middleware/auth";
import { audit } from "../../services/audit";
import { itemsForStaff, settleItem } from "./kept";
import { upgradeCode } from "./state";

/** Only who may change that page: each line is there to be settled. */
const PAGE = "scm.transportation.drivers";
const app = new Hono<{ Bindings: Env }>();
app.use("*", requirePageAccess(PAGE, "edit"));

/** The sender's own fields as lines to read: its column names and values, nothing added. */
function linesOf(body: unknown): { label: string; value: string }[] {
  const out: { label: string; value: string }[] = [];
  const walk = (value: unknown, label: string) => {
    if (out.length >= 60 || value === null || value === undefined || value === "") return;
    if (Array.isArray(value)) value.forEach((v) => walk(v, label));
    else if (typeof value === "object") for (const [k, v] of Object.entries(value)) walk(v, k);
    else out.push({ label: label.replace(/_/g, " "), value: String(value).slice(0, 500) });
  };
  walk(body, "value");
  return out;
}

app.get("/", async (c) => {
  const code = upgradeCode(c.env);
  const rows = code ? await itemsForStaff(c.env, code) : [];
  return c.json({ rows: rows.map(({ id, at, door, why, body }) => ({ id, at, door, why, lines: linesOf(body) })) });
});

app.post("/:id/:how", async (c) => {
  const code = upgradeCode(c.env);
  const how = c.req.param("how");
  if (!code || (how !== "again" && how !== "settled")) return c.json({ error: "Not found" }, 404);
  const id = c.req.param("id");
  if (!(await settleItem(c.env, code, id, how))) return c.json({ error: "This line is no longer on the list. Open the page again." }, 404);
  await audit(c, { action: `kept_items.${how}`, entityType: "kept_items", entityId: id });
  return c.json({ ok: true });
});

export default app;
