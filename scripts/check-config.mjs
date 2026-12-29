import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../src/paymentConfig.js", import.meta.url),
  "utf8"
);

const expected = [
  "*182*1*1*0795376954#",
  "tel:*182*1*1*0795376954%23",
  "*182*1*2*0795376954#",
  "tel:*182*1*2*0795376954%23",
];

const missing = expected.filter((value) => !source.includes(value));

if (missing.length) {
  console.error("Payment configuration check failed:", missing);
  process.exit(1);
}

console.log("Payment configuration check passed.");
console.log("Both USSD codes and encoded dial links are present.");
