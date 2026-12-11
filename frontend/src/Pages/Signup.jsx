
import { useState } from "react";
import { Link } from "react-router";
import signupPanel from "../assets/raddvia-signup-panel.webp";
import "./Signup.css";
import { useNavigate } from "react-router";
import { signupUser } from "../services/auth";
import { FormAlert, FieldError } from "../components/FormFeedback";
import { validateSignup } from "../utils/authValidation";

function FieldIcon({ type }) {
  const icons = {
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
  };

  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
}

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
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

  const validationErrors = validateSignup({
    name,
    email,
    password,
    confirmPassword,
    acceptedTerms,
  });

  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
    setMessage("Please correct the highlighted fields.");
    return;
  }

  setIsSubmitting(true);

  try {
    await signupUser({
      name: name.trim(),
      email: email.trim(),
      password,
    });

    navigate("/login", {
      state: {
        notice: "Account created successfully. Please sign in.",
      },
    });
  } catch (error) {
    setMessage(error.message);

    if (error.status === 409) {
      setErrors({
        email: error.message,
      });
    } else {
      setErrors(error.fieldErrors || {});
    }
  } finally {
    setIsSubmitting(false);
  }
}


  return (
    <div className="signup-page">
      <div className="signup-container">

        {/* LEFT SIDE — YOUR IMAGE */}
        <div className="signup-left">
          <img
            src={signupPanel}
            alt="Raddvia AI — Smarter Email Management with AI"
            className="signup-panel-image"
          />
        </div>

        {/* RIGHT SIDE — SIGNUP FORM */}
        <div className="signup-right">

          <header className="signup-header">
            <h1>Create your account</h1>
            <p>Your smarter inbox starts here.</p>
          </header>

          <div className="social-buttons">
            <button
              type="button"
              className="social-btn"
              onClick={() => setMessage("Google sign-in is not connected yet.")}
            >
              <span className="google-logo">G</span>
              Continue with Google
            </button>

            <button
              type="button"
              className="social-btn"
              onClick={() => setMessage("Microsoft sign-in is not connected yet.")}
            >
              <span className="microsoft-logo" aria-hidden="true">
                <i /><i /><i /><i />
              </span>
              Continue with Microsoft
            </button>
          </div>

          <div className="signup-divider">
            <span>or sign up with email</span>
          </div>
          <FormAlert message={message} onClose={() => setMessage("")} />
          <form className="signup-form" onSubmit={handleSubmit} noValidate>

            <div className="signup-field">
              <label htmlFor="full-name">Full Name</label>
              <div className={`signup-input${errors.name ? " form-input--error" : ""}`}>
                <FieldIcon type="user" />
                <input
                  id="full-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    clearFieldError("name");
                  }}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "signup-name-error" : undefined}
                />
              </div>
              <FieldError message={errors.name} id="signup-name-error" />
            </div>

            <div className="signup-field">
              <label htmlFor="signup-email">Email Address</label>
              <div className={`signup-input${errors.email ? " form-input--error" : ""}`}>
                <FieldIcon type="mail" />
                <input
                  id="signup-email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError("email");
                  }}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "signup-email-error" : undefined}
                />
              </div>
              <FieldError message={errors.email} id="signup-email-error" />
            </div>

            <div className="signup-field">
              <label htmlFor="signup-password">Password</label>
              <div className={`signup-input${errors.password ? " form-input--error" : ""}`}>
                <FieldIcon type="lock" />
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearFieldError("password");
                    if (confirmPassword) clearFieldError("confirmPassword");
                  }}
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "signup-password-error" : undefined}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <FieldError message={errors.password} id="signup-password-error" />
            </div>

            <div className="signup-field">
              <label htmlFor="confirm-password">Confirm Password</label>
              <div className={`signup-input${errors.confirmPassword ? " form-input--error" : ""}`}>
                <FieldIcon type="lock" />
                <input
                  id="confirm-password"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    clearFieldError("confirmPassword");
                  }}
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={errors.confirmPassword ? "signup-confirm-password-error" : undefined}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? "Hide" : "Show"}
                </button>
              </div>
              <FieldError message={errors.confirmPassword} id="signup-confirm-password-error" />
            </div>

            <label className="signup-terms">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => {
                  setAcceptedTerms(e.target.checked);
                  clearFieldError("acceptedTerms");
                }}
                aria-invalid={Boolean(errors.acceptedTerms)}
                aria-describedby={errors.acceptedTerms ? "signup-terms-error" : undefined}
              />
              <span>
                I agree to the <strong>Terms of Service</strong> and{" "}
                <strong>Privacy Policy</strong>.
              </span>
            </label>
            <FieldError message={errors.acceptedTerms} id="signup-terms-error" />

            <button
  type="submit"
  className="signup-submit"
  disabled={isSubmitting}
>
  {isSubmitting ? "Creating Account..." : "Create Account"}
  <span aria-hidden="true">→</span>
</button>

          </form>

          <p className="signup-signin">
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
