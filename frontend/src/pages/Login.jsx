import { useState } from "react";
import Alert from "../components/Alert.jsx";
import Button from "../components/Button.jsx";
import FormInput from "../components/FormInput.jsx";
import { login } from "../services/authService.js";
import "../styles/login.css";

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      S
    </span>
  );
}

function EyeIcon({ visible }) {
  return visible ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="m4 4 16 16" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  function updateField(setValue, field) {
    return (event) => {
      setValue(event.target.value);
      setFieldErrors((current) => ({ ...current, [field]: "" }));
      setAlert(null);
    };
  }

  function validateForm() {
    const errors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      errors.email = "Enter your email address.";
    } else if (!isValidEmail(trimmedEmail)) {
      errors.email = "Enter a valid email address.";
    }

    if (!password) {
      errors.password = "Enter your password.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setAlert(null);

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      await login({ username: email.trim(), password, rememberMe });
    } catch (error) {
      setAlert({
        message:
          error instanceof Error
            ? error.message
            : "Unable to sign in. Please try again.",
        tone: "error",
      });
    } finally {
      setLoading(false);
    }
  }

  function handleForgotPassword() {
    setAlert({
      message: "Password recovery is not available yet. Please contact your school administrator.",
      tone: "info",
    });
  }

  return (
    <main className="login-page">
      <section className="brand-panel" aria-label="Student Information System">
        <div className="brand-panel__inner">
          <a className="brand" href="/" aria-label="School Hub home">
            <BrandMark />
            <span className="brand__text">
              <span className="brand__name">School Hub</span>
              <span className="brand__tagline">
                Student Information Management System
              </span>
            </span>
          </a>

          <div className="brand-panel__message">
            <p className="eyebrow">A school community, connected</p>
            <h1>
              One record for every student, <span>always up to date.</span>
            </h1>
            <p className="brand-panel__description">
              Manage student records, attendance, and academic results in one
              trusted place, with secure access shaped around each school role.
            </p>
          </div>

          <div className="brand-stats" aria-label="System at a glance">
            <div className="brand-stats__item">
              <strong>4</strong>
              <span>roles</span>
              <small>Admin, principal, teachers, staff</small>
            </div>
            <div className="brand-stats__item">
              <strong>1</strong>
              <span>record</span>
              <small>One student, one clear view</small>
            </div>
            <div className="brand-stats__item">
              <strong>0</strong>
              <span>paper</span>
              <small>Less filing, more learning</small>
            </div>
          </div>
        </div>
      </section>

      <section className="signin-panel" aria-labelledby="signin-title">
        <div className="signin-panel__content">
          <div className="signin-heading">
            <p className="eyebrow signin-heading__eyebrow">Your school workspace</p>
            <h2 id="signin-title">Sign in</h2>
            <p>Use the account issued by your school administrator.</p>
          </div>

          {alert ? (
            <Alert
              tone={alert.tone}
              onDismiss={() => setAlert(null)}
              role={alert.tone === "error" ? "alert" : "status"}
            >
              {alert.message}
            </Alert>
          ) : null}

          <form className="signin-form" onSubmit={handleSubmit} noValidate>
            <FormInput
              id="email"
              label="Email Address"
              autoComplete="email"
              placeholder="anoma.ratnayake@schoolhub.lk"
              value={email}
              onChange={updateField(setEmail, "email")}
              error={fieldErrors.email}
              leadingIcon={
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              }
            />

            <FormInput
              id="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={updateField(setPassword, "password")}
              error={fieldErrors.password}
              leadingIcon={
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
                </svg>
              }
              action={
                <button
                  className="password-toggle"
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  <EyeIcon visible={showPassword} />
                </button>
              }
            />

            <div className="signin-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                <span>Keep me signed in on this device</span>
              </label>
              <button
                className="text-button"
                type="button"
                onClick={handleForgotPassword}
              >
                Forgot password?
              </button>
            </div>

            <Button className="button button--primary" type="submit" loading={loading}>
              Sign in
            </Button>
          </form>

          <p className="signin-note">
            Role-based access enabled for Administrators, Principals, Class
            Teachers, and Data Entry Staff.
          </p>
          <p className="security-note">
            School Hub SIS · Academic Year 2026 · React &amp; Django REST
          </p>
        </div>
      </section>
    </main>
  );
}
