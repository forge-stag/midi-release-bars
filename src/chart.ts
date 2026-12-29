import { DatabaseSync } from "node:sqlite";
const dbPath = process.argv[2];
if (!dbPath) process.exit(1);
const db = new DatabaseSync(dbPath, { readOnly: true });
const rows = db.prepare("SELECT tag, changes FROM releases ORDER BY tag").all() as {
  tag: string;
  changes: number;
}[];
for (const r of rows) {
  console.log(`${r.tag.padEnd(12)} ${"#".repeat(Math.min(r.changes, 40))}`);
}