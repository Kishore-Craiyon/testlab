import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/test-cases")({
  head: () => ({
    meta: [
      { title: "Test Cases — TestLab" },
      {
        name: "description",
        content:
          "Ready-made manual test cases for Gmail Login, Instagram Signup, and ATM modules.",
      },
    ],
  }),
  component: TestCases,
});

type TC = {
  id: string;
  title: string;
  steps: string[];
  expected: string;
  type: "Positive" | "Negative" | "Boundary" | "UI";
};

const gmail: TC[] = [
  {
    id: "GM-01",
    title: "Valid login",
    type: "Positive",
    steps: [
      "Open /gmail-login",
      "Enter email: testuser@gmail.com → Next",
      "Enter password: Test@1234 → Sign in",
    ],
    expected: "Success message 'Welcome testuser@gmail.com' is shown.",
  },
  {
    id: "GM-02",
    title: "Invalid password",
    type: "Negative",
    steps: ["Enter valid email", "Enter password: wrong123 → Sign in"],
    expected: "Error: 'Wrong password. Try again or use Forgot password.'",
  },
  {
    id: "GM-03",
    title: "Empty email",
    type: "Negative",
    steps: ["Leave email blank", "Click Next"],
    expected: "Error: 'Enter an email'",
  },
  {
    id: "GM-04",
    title: "Invalid email format",
    type: "Negative",
    steps: ["Enter 'abc' → Next"],
    expected: "Error: 'Enter a valid email address'",
  },
  {
    id: "GM-05",
    title: "Empty password",
    type: "Negative",
    steps: ["Valid email → Next", "Leave password blank → Sign in"],
    expected: "Error: 'Enter a password'",
  },
  {
    id: "GM-06",
    title: "Forgot password",
    type: "Positive",
    steps: ["Valid email → Next", "Click Forgot password"],
    expected: "Reset dialog appears with the entered email.",
  },
  {
    id: "GM-07",
    title: "Remember me persists in success message",
    type: "UI",
    steps: ["Tick Remember me", "Sign in with valid credentials"],
    expected: "Success message includes '(remembered)'.",
  },
];

const insta: TC[] = [
  {
    id: "IG-01",
    title: "Valid signup",
    type: "Positive",
    steps: [
      "Email: new@test.com",
      "Full name: New User",
      "Username: new_user",
      "Password: Strong@123 → Sign up",
    ],
    expected: "Success message 'Account created for @new_user'.",
  },
  {
    id: "IG-02",
    title: "Existing email",
    type: "Negative",
    steps: ["Email: taken@test.com", "Fill other fields validly → Sign up"],
    expected: "Email error: 'Another account is using this email'.",
  },
  {
    id: "IG-03",
    title: "Invalid phone",
    type: "Negative",
    steps: ["Email or phone: 12345 → Sign up"],
    expected: "Error: 'Enter a valid email or phone (10–15 digits)'.",
  },
  {
    id: "IG-04",
    title: "Weak password (short)",
    type: "Boundary",
    steps: ["Password: Ab1! → Sign up"],
    expected: "Error: 'At least 8 characters'.",
  },
  {
    id: "IG-05",
    title: "Password missing symbol",
    type: "Negative",
    steps: ["Password: Abcdef12 → Sign up"],
    expected: "Error: 'Must include a symbol'.",
  },
  {
    id: "IG-06",
    title: "Username taken",
    type: "Negative",
    steps: ["Username: admin → Sign up"],
    expected: "Error: 'Username is taken'.",
  },
  {
    id: "IG-07",
    title: "Empty form",
    type: "Negative",
    steps: ["Click Sign up without filling"],
    expected: "All four fields show required errors.",
  },
];

const atm: TC[] = [
  {
    id: "ATM-01",
    title: "Valid card + PIN",
    type: "Positive",
    steps: ["Card: 1234567890123456", "PIN: 4321 → Insert card"],
    expected: "ATM session starts; balance shown as ₹5000.",
  },
  {
    id: "ATM-02",
    title: "Invalid PIN locks card after 3 tries",
    type: "Negative",
    steps: ["Enter valid card with wrong PIN 3 times"],
    expected: "Message: 'Card locked after 3 failed attempts'.",
  },
  {
    id: "ATM-03",
    title: "Balance inquiry",
    type: "Positive",
    steps: ["Login", "Click Balance"],
    expected: "Info message: 'Current balance: ₹5000'.",
  },
  {
    id: "ATM-04",
    title: "Withdraw valid",
    type: "Positive",
    steps: ["Amount: 500 → Withdraw"],
    expected: "Balance reduces by 500; success message.",
  },
  {
    id: "ATM-05",
    title: "Withdraw more than balance",
    type: "Negative",
    steps: ["Amount: 100000 → Withdraw"],
    expected: "Error: 'Insufficient funds'.",
  },
  {
    id: "ATM-06",
    title: "Withdraw not multiple of 100",
    type: "Boundary",
    steps: ["Amount: 150 → Withdraw"],
    expected: "Error: 'Amount must be a multiple of 100'.",
  },
  {
    id: "ATM-07",
    title: "Daily limit exceeded",
    type: "Boundary",
    steps: ["Withdraw amounts totaling > ₹20,000 in one session"],
    expected: "Error: 'Exceeds daily limit of ₹20000'.",
  },
  {
    id: "ATM-08",
    title: "Deposit valid",
    type: "Positive",
    steps: ["Amount: 1000 → Deposit"],
    expected: "Balance increases by 1000; success message.",
  },
  {
    id: "ATM-09",
    title: "Deposit > 50,000",
    type: "Boundary",
    steps: ["Amount: 60000 → Deposit"],
    expected: "Error: 'Single deposit cannot exceed ₹50,000'.",
  },
  {
    id: "ATM-10",
    title: "Negative / zero amount",
    type: "Negative",
    steps: ["Amount: 0 → Withdraw"],
    expected: "Error: 'Amount must be greater than 0'.",
  },
];

function Section({ title, cases }: { title: string; cases: TC[] }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border">
        <table className="min-w-full text-sm" data-testid={`tc-table-${title.replace(/\s+/g, "-").toLowerCase()}`}>
          <thead className="bg-muted text-left">
            <tr>
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">Title</th>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">Steps</th>
              <th className="px-3 py-2">Expected</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((t) => (
              <tr key={t.id} className="border-t border-border align-top" data-testid={`tc-${t.id}`}>
                <td className="px-3 py-2 font-mono">{t.id}</td>
                <td className="px-3 py-2">{t.title}</td>
                <td className="px-3 py-2">{t.type}</td>
                <td className="px-3 py-2">
                  <ol className="list-decimal pl-4">
                    {t.steps.map((s, i) => <li key={i}>{s}</li>)}
                  </ol>
                </td>
                <td className="px-3 py-2">{t.expected}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function TestCases() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-xl font-bold" data-testid="brand">TestLab</Link>
          <Link to="/" data-testid="back-home" className="text-sm hover:underline">← Home</Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="text-3xl font-bold">Sample Test Cases</h1>
        <p className="mt-2 text-muted-foreground">
          Use these as a starting point for manual execution or as specs for automated tests.
          Every interactive element on each module has a stable <code>data-testid</code>.
        </p>
        <Section title="Gmail Login" cases={gmail} />
        <Section title="Instagram Signup" cases={insta} />
        <Section title="ATM Machine" cases={atm} />
      </main>
    </div>
  );
}
