import fs from "fs";
import path from "path";
import url from "url";

let cache = null;

// Limit rows to avoid memory crash on large files
const MAX_ROWS = 3000;

function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);

  const headers = lines[0].split(",").map((h) => h.trim());
  const rows = [];

  for (let i = 1; i < lines.length && rows.length < MAX_ROWS; i++) {
    const values = lines[i].split(",");
    const obj = {};

    headers.forEach((header, index) => {
      obj[header] = values[index] ? values[index].trim() : "";
    });

    rows.push(obj);
  }

  return rows;
}

export function loadSalesData() {
  if (cache) return cache;

  const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
  const filePath = path.join(
    __dirname,
    "..",
    "data",
    "truestate_assignment_dataset.csv"
  );

  if (!fs.existsSync(filePath)) {
    throw new Error(
      "CSV file not found at backend/src/data/truestate_assignment_dataset.csv"
    );
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  cache = parseCsv(raw);
  return cache;
}
