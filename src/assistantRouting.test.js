import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// The module imports Firebase browser code, so load only the pure routing function.
const source = readFileSync(new URL("./firebaseOnDeviceAssistant.js", import.meta.url), "utf8");
const body = source.match(/export function isWorkspaceDataQuestion\(question\) \{[\s\S]*?\r?\n\}/)[0].replace("export ", "");
const isWorkspaceDataQuestion = new Function(`${body}; return isWorkspaceDataQuestion;`)();

test("everyday questions about the user's own business use workspace records", () => {
  for (const question of ["Which customers still owe me money?", "Compare my income and expenses.", "Who owes me?", "Show my sales this month",
    "How is my business doing?", "Can you predict or forecast my records", "Since I have no overdue can you give my full record for this month"])
    assert.equal(isWorkspaceDataQuestion(question), true, question);
});

test("general and advice questions do not use workspace records", () => {
  for (const question of ["What is an invoice?", "How can I grow my business?", "How do I price my services?", "Explain cash flow", "Write a thank you note"])
    assert.equal(isWorkspaceDataQuestion(question), false, question);
});
