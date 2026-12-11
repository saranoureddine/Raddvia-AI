
import { useState } from "react";
import { Link, useLocation } from "react-router";
import signupPanel from "../assets/raddvia-signup-panel.webp";
import "./Signup.css";
import "./Login.css";
import { loginUser } from "../services/auth";
import { FormAlert, FieldError } from "../components/FormFeedback";
import { validateLogin } from "../utils/authValidation";

function Login() {
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState(
    location.state?.notice || ""
  );
  const [messageType, setMessageType] = useState("success");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  function clearFieldError(field) {
    setErrors((currentErrors) => {
      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
    setMessage("");
  }


async function handleSubmit(event) {
  event.preventDefault();
  setMessage("");
  setErrors({});

  const validationErrors = validateLogin({ email, password });
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
    setMessageType("error");
    setMessage("Please correct the highlighted fields.");
    return;
  }

  setIsSubmitting(true);

  try {
    const data = await loginUser({
      email: email.trim(),
      password: password,
    });

    if (!data.access_token) {
      throw new Error("No access token received.");
    }

    setPassword("");
    setErrors({});
    setMessageType("success");
    setMessage("Login successful! Your credentials were verified.");

    // Next stage:
    // Set up a secure authenticated session and dashboard.
  } catch (error) {
    setMessageType("error");
    setMessage(error.message);
    setErrors(error.fieldErrors || {});
  } finally {
    setIsSubmitting(false);
  }
}

  return (
    <div className="signup-page">
      <div className="signup-container login-container">

        {/* LEFT: BRAND IMAGE */}
        <div className="signup-left">
          <img
            src={signupPanel}
            alt="Raddvia AI — Smarter Email Management with AI"
            className="signup-panel-image"
          />
        </div>

        {/* RIGHT: LOGIN FORM */}
        <div className="signup-right login-right">

          <header className="signup-header">
            <h1>Welcome Back</h1>
            <p>Log in to your Raddvia AI account.</p>
          </header>

          <div className="social-buttons">
            <button
              type="button"
              className="social-btn"
              onClick={() => {
                setMessageType("error");
                setMessage("Google login is not connected yet.")
              }}
            >
              <span className="google-logo" aria-hidden="true">G</span>
              Continue with Google
            </button>

            <button
              type="button"
              className="social-btn"
              onClick={() => {
                setMessageType("error");
                setMessage("Microsoft login is not connected yet.")
              }}
            >
              <span className="microsoft-logo" aria-hidden="true">
                <i /><i /><i /><i />
              </span>
              Continue with Microsoft
            </button>
          </div>

          <div className="signup-divider">
            <span>or log in with email</span>
          </div>

          <FormAlert
            message={message}
            type={messageType}
            onClose={() => setMessage("")}
          />
          <form className="signup-form login-form" onSubmit={handleSubmit} noValidate>

            {/* Email */}
            <div className="signup-field">
              <label htmlFor="login-email">Email Address</label>

              <div className={`signup-input${errors.email ? " form-input--error" : ""}`}>
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>

                <input
                  id="login-email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    clearFieldError("email");
                  }}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "login-email-error" : undefined}
                />
              </div>
              <FieldError message={errors.email} id="login-email-error" />
            </div>

            {/* Password */}
            <div className="signup-field">
              <label htmlFor="login-password">Password</label>

              <div className={`signup-input${errors.password ? " form-input--error" : ""}`}>
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="5" y="10" width="14" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    clearFieldError("password");
                  }}
                  autoComplete="current-password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "login-password-error" : undefined}
                />

                <button
                  type="button"
                  className="login-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <FieldError message={errors.password} id="login-password-error" />
            </div>

            {/* Remember me and forgot password */}
            <div className="login-options">
              <label className="login-remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) =>
                    setRememberMe(event.target.checked)
                  }
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="login-forgot"
                onClick={() => {
                  setMessageType("error");
                  setMessage("Password reset is not connected yet.")
                }}
              >
                Forgot password?
              </button>
            </div>

           <button
  type="submit"
  className="signup-submit login-submit"
  disabled={isSubmitting}
>
  {isSubmitting ? "Signing In..." : "Sign In"}
  <span aria-hidden="true">→</span>
</button>

          </form>

          <p className="signup-signin">
            Don't have an account?{" "}
            <Link to="/signup">Create an account</Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;
