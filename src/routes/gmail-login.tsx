import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/gmail-login")({
  head: () => ({
    meta: [
      { title: "Gmail Login — TestLab" },
      {
        name: "description",
        content:
          "Practice login test cases: valid/invalid credentials, empty fields, forgot password, remember me.",
      },
    ],
  }),
  component: GmailLogin,
});

const VALID_EMAIL = "testuser@gmail.com";
const VALID_PASSWORD = "Test@1234";

type Msg = { type: "success" | "error" | "info"; text: string } | null;

function GmailLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [step, setStep] = useState<"email" | "password" | "done">("email");
  const [msg, setMsg] = useState<Msg>(null);
  const [forgotOpen, setForgotOpen] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setMsg({ type: "error", text: "Enter an email" });
      return;
    }
    if (!emailRegex.test(email)) {
      setMsg({ type: "error", text: "Enter a valid email address" });
      return;
    }
    setMsg(null);
    setStep("password");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setMsg({ type: "error", text: "Enter a password" });
      return;
    }
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      setMsg({
        type: "success",
        text: `Welcome ${email}${remember ? " (remembered)" : ""}`,
      });
      setStep("done");
    } else {
      setMsg({ type: "error", text: "Wrong password. Try again or use Forgot password." });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-md px-6 py-10">
        <div
          className="rounded-2xl border border-border bg-card p-8 shadow-sm"
          data-testid="gmail-card"
        >
          <h1 className="text-2xl font-semibold">Sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Use your TestLab Account
          </p>

          {step === "email" && (
            <form onSubmit={handleNext} className="mt-6 space-y-4" data-testid="email-form">
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                data-testid="email-input"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
              <button
                type="submit"
                data-testid="next-btn"
                className="w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Next
              </button>
            </form>
          )}

          {step === "password" && (
            <form onSubmit={handleLogin} className="mt-6 space-y-4" data-testid="password-form">
              <div data-testid="email-readonly" className="text-sm">
                {email}{" "}
                <button
                  type="button"
                  onClick={() => {
                    setStep("email");
                    setPassword("");
                    setMsg(null);
                  }}
                  data-testid="change-email"
                  className="ml-2 text-primary hover:underline"
                >
                  Change
                </button>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                data-testid="password-input"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  data-testid="remember-me"
                />
                Remember me
              </label>
              <button
                type="submit"
                data-testid="signin-btn"
                className="w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                data-testid="forgot-password"
                className="block w-full text-left text-sm text-primary hover:underline"
              >
                Forgot password?
              </button>
            </form>
          )}

          {step === "done" && (
            <button
              type="button"
              data-testid="logout-btn"
              onClick={() => {
                setStep("email");
                setEmail("");
                setPassword("");
                setRemember(false);
                setMsg({ type: "info", text: "Signed out" });
              }}
              className="mt-6 w-full rounded-md border border-input py-2 text-sm hover:bg-accent"
            >
              Sign out
            </button>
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

          {forgotOpen && (
            <div
              data-testid="forgot-dialog"
              role="dialog"
              className="mt-4 rounded-md border border-border bg-muted/40 p-4 text-sm"
            >
              <p>A password reset link was sent to <strong>{email || "your email"}</strong>.</p>
              <button
                data-testid="forgot-close"
                onClick={() => setForgotOpen(false)}
                className="mt-2 rounded-md bg-primary px-3 py-1 text-xs text-primary-foreground"
              >
                OK
              </button>
            </div>
          )}
        </div>

        <TestData
          title="Test data"
          items={[
            ["Valid email", VALID_EMAIL],
            ["Valid password", VALID_PASSWORD],
          ]}
        />
      </main>
    </div>
  );
}

function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-bold" data-testid="brand">
          TestLab
        </Link>
        <Link to="/" data-testid="back-home" className="text-sm hover:underline">
          ← Home
        </Link>
      </div>
    </header>
  );
}

export function TestData({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <div
      data-testid="test-data"
      className="mt-6 rounded-xl border border-dashed border-border bg-muted/30 p-4 text-sm"
    >
      <h4 className="font-semibold">{title}</h4>
      <ul className="mt-2 space-y-1">
        {items.map(([k, v]) => (
          <li key={k}>
            <span className="text-muted-foreground">{k}:</span>{" "}
            <code className="rounded bg-background px-1">{v}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}
