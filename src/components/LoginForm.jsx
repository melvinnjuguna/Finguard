import { useState } from "react";
import { loginUser } from "../services/authService";
import { MOCK_USERS } from "../api/fixtures/mockUsers";

export function LoginForm({ onLoginSuccess }) {
  const [email, setEmail] = useState("breached@finguard.io");
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const result = await loginUser(email);

    if (!result.success) {
      setStatus("error");
      setErrorMessage(result.error);
      return;
    }
    setStatus("idle");
    onLoginSuccess({
      user: result.user,
      meta: result.meta,
    });
  }

  return (
    <div className="container py-5" style={{ maxWidth: "480px" }}>
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h4 className="card-title mb-3">FinGuard Sign In</h4>

          {status === "error" && (
            <div className="alert alert-danger" role="alert">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="emailInput" className="form-label">
                Email Address
              </label>
              <input
                id="emailInput"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={status === "submitting"}
              />
            </div>

            <button
              type="submit"
              className="btn btn-prinary w-100"
              disabled={status === "submitting"}
            >
              {status === "submitting"
                ? "Checking Security Status..."
                : "Sign In"}
            </button>
          </form>

          <hr className="my-4" />
          <p className="small text-muted mb-2">Quick test accounts:</p>
          <div className="d-flex flex-wrap gap-1">
            {Object.keys(MOCK_USERS).map((testEmail) => (
              <button
                key={testEmail}
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={() => setEmail(testEmail)}
              >
                {testEmail.split("@")[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
