import { MOCK_USERS } from "./fixtures/mockUsers";

const SIMULATED_LATENCY_MS = 300;

export async function fetchUserAndFraudAlerts(email) {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));

  const normalizedEmail = String(email ?? "")
    .toLowerCase()
    .trim();
  const record = MOCK_USERS[normalizedEmail];

  if (!record) {
    return {
      ok: false,
      status: 401,
      json: async () => ({ error: "Invalid credentials" }),
    };
  }

  return {
    user: {
      id: record.id,
      name: record.name,
      email: record.email,
      lastLogin: record.lastLogin,
    },
    fraudResponse: {
      ok: record.status >= 200 && record.status < 300,
      status: record.status,
      json: async () => record.payload,
    },
  };
}
