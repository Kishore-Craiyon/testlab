import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { TestData } from "./gmail-login";

export const Route = createFileRoute("/atm")({
  head: () => ({
    meta: [
      { title: "ATM Machine — TestLab" },
      {
        name: "description",
        content:
          "Practice ATM test cases: PIN auth, balance inquiry, deposit, withdraw with limits.",
      },
    ],
  }),
  component: ATM,
});

const CARD = "1234567890123456";
const PIN = "4321";
const DAILY_LIMIT = 20000;
const INITIAL_BALANCE = 5000;

type Msg = { type: "success" | "error" | "info"; text: string } | null;
type Tx = { id: number; type: string; amount: number; balance: number; at: string };

function ATM() {
  const [authed, setAuthed] = useState(false);
  const [card, setCard] = useState("");
  const [pin, setPin] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);

  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [withdrawnToday, setWithdrawnToday] = useState(0);
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState<Msg>(null);
  const [history, setHistory] = useState<Tx[]>([]);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (locked) {
      setMsg({ type: "error", text: "Card is locked. Contact your bank." });
      return;
    }
    if (!/^\d{16}$/.test(card)) {
      setMsg({ type: "error", text: "Card number must be 16 digits" });
      return;
    }
    if (!/^\d{4}$/.test(pin)) {
      setMsg({ type: "error", text: "PIN must be 4 digits" });
      return;
    }
    if (card === CARD && pin === PIN) {
      setAuthed(true);
      setAttempts(0);
      setMsg({ type: "success", text: "Authenticated" });
    } else {
      const next = attempts + 1;
      setAttempts(next);
      if (next >= 3) {
        setLocked(true);
        setMsg({ type: "error", text: "Card locked after 3 failed attempts" });
      } else {
        setMsg({ type: "error", text: `Invalid card or PIN (${3 - next} left)` });
      }
    }
  };

  const parseAmount = (): number | null => {
    const n = Number(amount);
    if (!amount || Number.isNaN(n)) {
      setMsg({ type: "error", text: "Enter a valid amount" });
      return null;
    }
    if (n <= 0) {
      setMsg({ type: "error", text: "Amount must be greater than 0" });
      return null;
    }
    if (n % 100 !== 0) {
      setMsg({ type: "error", text: "Amount must be a multiple of 100" });
      return null;
    }
    return n;
  };

  const record = (type: string, amt: number, bal: number) => {
    setHistory((h) => [
      { id: h.length + 1, type, amount: amt, balance: bal, at: new Date().toLocaleTimeString() },
      ...h,
    ]);
  };

  const withdraw = () => {
    const n = parseAmount();
    if (n === null) return;
    if (n > balance) {
      setMsg({ type: "error", text: "Insufficient funds" });
      return;
    }
    if (withdrawnToday + n > DAILY_LIMIT) {
      setMsg({ type: "error", text: `Exceeds daily limit of ₹${DAILY_LIMIT}` });
      return;
    }
    const nb = balance - n;
    setBalance(nb);
    setWithdrawnToday((w) => w + n);
    setAmount("");
    setMsg({ type: "success", text: `Withdrew ₹${n}. Balance: ₹${nb}` });
    record("Withdraw", n, nb);
  };

  const deposit = () => {
    const n = parseAmount();
    if (n === null) return;
    if (n > 50000) {
      setMsg({ type: "error", text: "Single deposit cannot exceed ₹50,000" });
      return;
    }
    const nb = balance + n;
    setBalance(nb);
    setAmount("");
    setMsg({ type: "success", text: `Deposited ₹${n}. Balance: ₹${nb}` });
    record("Deposit", n, nb);
  };

  const inquiry = () => {
    setMsg({ type: "info", text: `Current balance: ₹${balance}` });
    record("Inquiry", 0, balance);
  };

  const logout = () => {
    setAuthed(false);
    setCard("");
    setPin("");
    setAmount("");
    setMsg({ type: "info", text: "Card ejected" });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-xl font-bold" data-testid="brand">TestLab</Link>
          <Link to="/" data-testid="back-home" className="text-sm hover:underline">← Home</Link>
        </div>
      </header>

      <main className="mx-auto max-w-xl px-6 py-10">
        <div
          className="rounded-2xl border border-border bg-card p-8 shadow-sm"
          data-testid="atm-card"
        >
          <h1 className="text-2xl font-semibold">ATM Machine</h1>

          {!authed ? (
            <form onSubmit={login} className="mt-6 space-y-3" data-testid="auth-form">
              <input
                inputMode="numeric"
                maxLength={16}
                value={card}
                onChange={(e) => setCard(e.target.value.replace(/\D/g, ""))}
                placeholder="Card number (16 digits)"
                data-testid="card-input"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                placeholder="PIN (4 digits)"
                data-testid="pin-input"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
              <button
                type="submit"
                data-testid="login-btn"
                disabled={locked}
                className="w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                Insert card
              </button>
            </form>
          ) : (
            <div className="mt-6 space-y-4" data-testid="atm-session">
              <div
                data-testid="balance"
                className="rounded-md bg-muted px-4 py-3 text-sm"
              >
                Balance: <strong>₹{balance}</strong> • Withdrawn today: ₹{withdrawnToday}
              </div>

              <input
                inputMode="numeric"
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^\d]/g, ""))}
                placeholder="Amount (multiple of 100)"
                data-testid="amount-input"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={withdraw}
                  data-testid="withdraw-btn"
                  className="rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                  Withdraw
                </button>
                <button
                  onClick={deposit}
                  data-testid="deposit-btn"
                  className="rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                  Deposit
                </button>
                <button
                  onClick={inquiry}
                  data-testid="inquiry-btn"
                  className="rounded-md border border-input py-2 text-sm hover:bg-accent"
                >
                  Balance
                </button>
              </div>

              <button
                onClick={logout}
                data-testid="logout-btn"
                className="w-full rounded-md border border-input py-2 text-sm hover:bg-accent"
              >
                Eject card
              </button>

              {history.length > 0 && (
                <div data-testid="history" className="rounded-md border border-border p-3 text-sm">
                  <h4 className="mb-2 font-semibold">Transactions</h4>
                  <ul className="space-y-1">
                    {history.map((t) => (
                      <li key={t.id} data-testid={`tx-${t.id}`} className="flex justify-between">
                        <span>
                          {t.at} — {t.type}
                          {t.amount ? ` ₹${t.amount}` : ""}
                        </span>
                        <span className="text-muted-foreground">₹{t.balance}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {msg && (
            <div
              data-testid="message"
              data-message-type={msg.type}
              role={msg.type === "error" ? "alert" : "status"}
              className={`mt-4 rounded-md px-3 py-2 text-sm ${
                msg.type === "error"
                  ? "bg-destructive/10 text-destructive"
                  : msg.type === "success"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-muted text-foreground"
              }`}
            >
              {msg.text}
            </div>
          )}
        </div>

        <TestData
          title="Test data"
          items={[
            ["Card number", CARD],
            ["PIN", PIN],
            ["Initial balance", `₹${INITIAL_BALANCE}`],
            ["Daily withdrawal limit", `₹${DAILY_LIMIT}`],
            ["Max single deposit", "₹50,000"],
            ["Amount step", "Multiples of 100"],
            ["Card lock", "After 3 failed PIN attempts"],
          ]}
        />
      </main>
    </div>
  );
}
