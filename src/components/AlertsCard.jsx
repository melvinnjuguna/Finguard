export function AlertsCard({ meta, onDismiss, onFreezeCard }) {
  const alerts = meta?.alerts ?? [];
  const showFreezeAlert = Boolean(meta?.suggestCardFreeze && alerts.length > 0);
  const isCheckUnavailable = Boolean(meta?.checkUnavailable);

  if (isCheckUnavailable) {
    return (
      <div className="card border-secondary mb-4">
        <div className="card-body">
          <h5 className="card-title">Security Alerts</h5>
          <p className="card-text text-muted mb-0">
            Security status check is temporarily unavailable. Your account
            remains active
          </p>
        </div>
      </div>
    );
  }

  if (showFreezeAlert) {
    return (
      <div className="card bg-warning text-dark mb-4 shadow-sm" role="alert">
        <div className="card-body">
          <h5 className="card-title fw-bold">Security Alerts</h5>
          <p>
            Your card details appeared in a recent payment breach. We strongly
            recommend freezing your card immediately.
          </p>
          <ul className="mb-3">
            {alerts.map((alert) => (
        
              <li key={`${alert.incidentname}-${alert.detectedDate}`}>
                <strong>{alert.detectedDate?.slice(0, 10)}</strong> -{" "}
                {alert.incidentName}
              </li>
            ))}
          </ul>
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-dark"
              onClick={onFreezeCard}
            >
              Freeze Card
            </button>
            <button
              type="button"
              className="btn btn-outline-dark"
              onClick={onDismiss}
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card bg-white mb-4">
      <div className="card-body">
        <h5 className="card-title">Alerts</h5>
        <p className="card-text text-muted mb-0">No alerts</p>
      </div>
    </div>
  );
}
