
const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export async function apiRequest(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Cannot connect to the server.");
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const fieldErrors = {};
    const detail = data.detail;

    // FastAPI validation errors (422)
    if (Array.isArray(detail)) {
      detail.forEach((item) => {
        const field = item.loc?.[1];

        if (typeof field === "string") {
          fieldErrors[field] = item.msg;
        }
      });
    }

    const message =
      typeof detail === "string"
        ? detail
        : Object.keys(fieldErrors).length > 0
          ? "Please correct the highlighted fields."
          : "Something went wrong. Please try again.";

    const error = new Error(message);

    error.status = response.status;
    error.fieldErrors = fieldErrors;

    throw error;
  }

  return data;
}
