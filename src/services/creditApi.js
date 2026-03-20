const BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000").replace(/\/+$/, "");

function parseApiError(payload, status) {
  if (Array.isArray(payload?.detail)) {
    const details = payload.detail
      .map((item) => {
        const location = Array.isArray(item.loc) ? item.loc.join(".") : "body";
        return `${location}: ${item.msg}`;
      })
      .join(" | ");
    return `Error ${status}: ${details}`;
  }

  if (typeof payload?.detail === "string") {
    return `Error ${status}: ${payload.detail}`;
  }

  return `Error ${status}: no fue posible completar la predicción.`;
}

export async function requestCreditPrediction(payload) {
  const response = await fetch(`${BASE_URL}/mlp_demo`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const responsePayload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(parseApiError(responsePayload, response.status));
  }

  return {
    prediction: responsePayload.prediction,
    probability: responsePayload.probability,
  };
}