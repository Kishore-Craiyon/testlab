import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { TestData } from "./gmail-login";

export const Route = createFileRoute("/instagram-signup")({
  head: () => ({
    meta: [
      { title: "Instagram Signup — TestLab" },
      {
        name: "description",
        content:
          "Practice signup test cases: valid data, existing email, invalid phone, password rules.",
      },
    ],
  }),
  component: InstagramSignup,
});

const EXISTING_EMAILS = ["taken@test.com", "user@instagram.com"];
const EXISTING_USERNAMES = ["admin", "testuser"];

type Errors = Partial<
  Record<"emailOrPhone" | "fullName" | "username" | "password", string>
>;

function InstagramSignup() {
  const [form, setForm] = useState({
    emailOrPhone: "",
    fullName: "",
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^\+?\d{10,15}$/;

  const validate = (): Errors => {
    const e: Errors = {};
    const v = form.emailOrPhone.trim();
    if (!v) e.emailOrPhone = "Email or phone is required";
    else if (!emailRegex.test(v) && !phoneRegex.test(v))
      e.emailOrPhone = "Enter a valid email or phone (10–15 digits)";
    else if (emailRegex.test(v) && EXISTING_EMAILS.includes(v.toLowerCase()))
      e.emailOrPhone = "Another account is using this email";

    if (!form.fullName.trim()) e.fullName = "Full name is required";

    if (!form.username.trim()) e.username = "Username is required";
    else if (!/^[a-z0-9._]{3,20}$/.test(form.username))
      e.username = "3–20 chars, lowercase letters, digits, . or _";
    else if (EXISTING_USERNAMES.includes(form.username))
      e.username = "Username is taken";

    const p = form.password;
    if (!p) e.password = "Password is required";
    else if (p.length < 8) e.password = "At least 8 characters";
    else if (!/[A-Z]/.test(p)) e.password = "Must include an uppercase letter";
    else if (!/[a-z]/.test(p)) e.password = "Must include a lowercase letter";
    else if (!/\d/.test(p)) e.password = "Must include a digit";
    else if (!/[^A-Za-z0-9]/.test(p)) e.password = "Must include a symbol";

    return e;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSuccess(true);
    else setSuccess(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-xl font-bold" data-testid="brand">TestLab</Link>
          <Link to="/" data-testid="back-home" className="text-sm hover:underline">← Home</Link>
        </div>
      </header>

      <main className="mx-auto max-w-md px-6 py-10">
        <form
          onSubmit={onSubmit}
          data-testid="signup-form"
          className="rounded-2xl border border-border bg-card p-8 shadow-sm"
          noValidate
        >
          <h1 className="text-center text-2xl font-semibold">Instagram</h1>
          <p className="mt-1 text-center text-sm text-muted-foreground">
            Sign up to see photos from your friends.
          </p>

          <div className="mt-6 space-y-3">
            <Field
              id="emailOrPhone"
              placeholder="Mobile number or email"
              value={form.emailOrPhone}
              onChange={set("emailOrPhone")}
              error={errors.emailOrPhone}
            />
            <Field
              id="fullName"
              placeholder="Full name"
              value={form.fullName}
              onChange={set("fullName")}
              error={errors.fullName}
            />
            <Field
              id="username"
              placeholder="Username"
              value={form.username}
              onChange={set("username")}
              error={errors.username}
            />
            <Field
              id="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={set("password")}
              error={errors.password}
            />
          </div>

          <button
            type="submit"
            data-testid="signup-btn"
            className="mt-5 w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Sign up
          </button>

          {success && (
            <div
              data-testid="message"
              data-message-type="success"
              role="status"
              className="mt-4 rounded-md bg-emerald-100 px-3 py-2 text-sm text-emerald-800"
            >
              Account created for @{form.username}
            </div>
          )}
        </form>

        <TestData
          title="Test data"
          items={[
            ["Existing email", EXISTING_EMAILS.join(", ")],
            ["Existing username", EXISTING_USERNAMES.join(", ")],
            ["Valid phone example", "+919876543210"],
            ["Valid password example", "Strong@123"],
          ]}
        />
      </main>
    </div>
  );
}

function Field({
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
}: {
  id: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) {
  return (
    <div>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        data-testid={`${id}-input`}
        aria-invalid={!!error}
        className={`w-full rounded-md border bg-background px-3 py-2 text-sm ${
          error ? "border-destructive" : "border-input"
        }`}
      />
      {error && (
        <p
          data-testid={`${id}-error`}
          role="alert"
          className="mt-1 text-xs text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  );
}
