const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let workers = [], banks = [];
let nextWorkerId = 1, nextBankId = 1;

app.get("/health", (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

// Banks
app.get("/banks", (req, res) => res.json({ ok: true, data: banks }));
app.post("/banks", (req, res) => {
  const { name, status = "ACTIVE", balanceAUD = 0 } = req.body || {};
  if (!name) return res.status(400).json({ ok: false, error: "name is required" });
  const b = {
    id: nextBankId++,
    name: String(name).trim(),
    status: ["ACTIVE", "BLOCKED"].includes(status) ? status : "ACTIVE",
    balanceAUD: Number(balanceAUD) || 0,
    createdAt: new Date().toISOString()
  };
  banks.push(b);
  res.json({ ok: true, data: b });
});

// Workers
app.get("/workers", (req, res) => res.json({ ok: true, data: workers }));
app.post("/workers", (req, res) => {
  const { name, bankAccount = "", initialDebtAUD = 0, monthlyDeductionAUD = 0, status = "ACTIVE" } = req.body || {};
  if (!name) return res.status(400).json({ ok: false, error: "name is required" });
  const w = {
    id: nextWorkerId++,
    name: String(name).trim(),
    bankAccount: String(bankAccount).trim(),
    initialDebtAUD: Number(initialDebtAUD) || 0,
    monthlyDeductionAUD: Number(monthlyDeductionAUD) || 0,
    status: ["ACTIVE", "INACTIVE"].includes(status) ? status : "ACTIVE",
    createdAt: new Date().toISOString()
  };
  workers.push(w);
  res.json({ ok: true, data: w });
});

app.listen(PORT, () => console.log("API listening on", PORT));
