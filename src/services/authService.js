import { fetchUserAndFraudAlerts } from "../api/mockFraudApi";

const TARGET_SYSTEM = "CardPayments";

function isActionableIncident(incident, lastLoginIso) {
  if (!incident || typeof incident !== "object") return false;

  const isUnresolved = incident.IsResolved === false;
  const affectsCardPayments =
    Array.isArray(incident.AffectedSystems) &&
    incident.AffectedSystems.includes(TARGET_SYSTEM);

  const detectedTime = Date.parse(incident.DetectedDate);
  const lastLoginTime = Date.parse(lastLoginIso);
  const isNewSinceLastLogin =
    !Number.isNaN(detectedTime) &&
    !Number.isNaN(lastLoginTime) &&
    detectedTime > lastLoginTime;

  return isUnresolved && affectsCardPayments && isNewSinceLastLogin;
}

function normalizeIncident(incident) {
  return {
    incidentName: incident.IncidentName,
    domain: incident.Domain,
    incidentDate: incident.IncidentDate,
    detectedDate: incident.DetectedDate,
  };
}

export async function loginUser(email) {
  try {
    const authResponse = await fetchUserAndFraudAlerts(email);

    if (authResponse.status === 401) {
      return { success: false, error: "Invalid email or credentials." };
    }

    const { user, fraudResponse } = authResponse;

    if (fraudResponse.status === 404) {
      return { success: true, user };
    }

    if (!fraudResponse.ok) {
      return {
        success: true,
        user,
        meta: { checkUnavailable: true },
      };
    }

    const rawIncidents = await fraudResponse.json();
    const incidentsList = Array.isArray(rawIncidents) ? rawIncidents : [];

    const actionableAlerts = incidentsList
      .filter((item) => isActionableIncident(item, user.lastLogin))
      .map(normalizeIncident);

    if (actionableAlerts.length === 0) {
      return { success: true, user };
    }

    return {
      success: true,
      user,
      meta: {
        suggestCardFreeze: true,
        alerts: actionableAlerts,
      },
    };
  } catch (error) {
    console.error("Sign-in service failure", error);
    return {
      success: false,
      error: "Unable to complete sign-in right now. Please try again.",
    };
  }
}
