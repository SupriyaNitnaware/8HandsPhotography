const API_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:5000").replace(
  /\/$/,
  ""
)

export async function submitContact(payload) {
  const response = await fetch(`${API_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  const data = await response.json().catch(() => null)

  if (!response.ok || !data?.success) {
    const message =
      data?.message ??
      "Sorry, we couldn't submit your enquiry right now. Please try again later."
    throw new Error(message)
  }

  return data
}