import { useState } from "react";
import { AlertsCard } from "./components/AlertsCard";
import { LoginForm } from "./components/LoginForm";

export default function App() {
  const [auth, setAuth] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [cardFrozen, setCardFrozen] = useState(false);

  function handleDismissAlert() {
    setAuth((prevAuth) => {
      return {
        ...prevAuth,
        meta: {
          ...prevAuth.meta,
          suggestCardFreeze: false,
        },
      };
    });
  }

  function handleFreezeCard() {
    setCardFrozen(true);
    handleDismissAlert();
  }

  function handleLogout() {
    setAuth(null);
    setCardFrozen(false);
    setActiveTab("dashboard");
  }

  if (!auth) {
    return <LoginForm onLoginSuccess={setAuth} />;
  }

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-dark bg-dark px-4 mb-4">
        <span className="navbar-brand fw-bold">FinGuard</span>
        <div className="d-flex gap-2">
          <button
            type="button"
            className={`btn btn-sm ${activeTab === "dashboard" ? "btn-light" : "btn-outline-light"}`}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </button>
          <button
            type="button"
            className={`btn btn-sm ${activeTab === "transactions" ? "btn-light" : "btn-outline-light"}`}
            onClick={() => setActiveTab("transactions")}
          >
            Transactions
          </button>

          <button
            type="button"
            className="btn btn-sm btn-outline-danger ms-3"
            onClick={handleLogout}
          >
            Sign out
          </button>
        </div>
      </nav>

      <main className="container" style={{ maxWidth: "760px" }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5>Welcome, {auth.user.name}</h5>
          {cardFrozen && <span className="badge bg-danger">Card Frozen</span>}
        </div>

        {activeTab === "dashboard" ? (
          <>
            <AlertsCard
              meta={auth.meta}
              onDismiss={handleDismissAlert}
              onFreezeCard={handleFreezeCard}
            />

            <div className="card">
              <div className="card-body">
                <h6 className="card-title">Account Summary</h6>
                <p>Available Balance: KES 148,500.00</p>
              </div>
            </div>
          </>
        ) : (
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Recent Transactions</h5>
              <p className="text-muted mb-0">
                Switch back to Dashboard after dismissing an alert to verify
                session state persists!
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
