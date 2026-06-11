import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TestLab — Practice Manual & Automation Testing" },
      {
        name: "description",
        content:
          "Practice playground for QA: Gmail-style login, Instagram-style signup, and an ATM simulator with stable selectors for Selenium/Playwright/Cypress.",
      },
      { property: "og:title", content: "TestLab — Practice Testing" },
      {
        property: "og:description",
        content:
          "Realistic mini-apps with deterministic data and data-testid selectors for manual & automation testing practice.",
      },
    ],
  }),
  component: Home,
});

function Card({
  to,
  title,
  desc,
  testid,
}: {
  to: string;
  title: string;
  desc: string;
  testid: string;
}) {
  return (
    <Link
      to={to}
      data-testid={testid}
      className="block rounded-xl border border-border bg-card p-6 shadow-sm transition hover:shadow-md hover:-translate-y-0.5"
    >
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
      <span className="mt-4 inline-block text-sm font-medium text-primary">
        Open module →
      </span>
    </Link>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold tracking-tight" data-testid="site-title">
            TestLab
          </h1>
          <nav className="flex gap-4 text-sm">
            <Link to="/gmail-login" data-testid="nav-gmail" className="hover:underline">
              Gmail Login
            </Link>
            <Link to="/instagram-signup" data-testid="nav-instagram" className="hover:underline">
              Instagram Signup
            </Link>
            <Link to="/atm" data-testid="nav-atm" className="hover:underline">
              ATM
            </Link>
            <Link to="/test-cases" data-testid="nav-testcases" className="hover:underline">
              Test Cases
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <section className="mb-10">
          <h2 className="text-3xl font-bold text-foreground">
            Practice manual & automation testing
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Three realistic mini-apps with deterministic behavior, visible test
            data, and stable <code className="rounded bg-muted px-1">data-testid</code>{" "}
            selectors so you can write test cases and automate them with
            Selenium, Playwright, or Cypress.
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          <Card
            to="/gmail-login"
            testid="card-gmail"
            title="Gmail Login"
            desc="Valid/invalid login, empty fields, forgot password, remember me."
          />
          <Card
            to="/instagram-signup"
            testid="card-instagram"
            title="Instagram Signup"
            desc="Valid data, existing email, invalid phone, password rules."
          />
          <Card
            to="/atm"
            testid="card-atm"
            title="ATM Machine"
            desc="Withdraw, deposit, balance inquiry with PIN protection."
          />
        </section>

        <section className="mt-10 rounded-xl border border-border bg-card p-6">
          <h3 className="font-semibold">Why this works for automation</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            <li>Every interactive element has a unique <code>data-testid</code>.</li>
            <li>State is in-memory and deterministic — no flaky network.</li>
            <li>Error/success messages render in stable containers (<code>data-testid="message"</code>).</li>
            <li>Each module lists its accepted test data so cases are reproducible.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
