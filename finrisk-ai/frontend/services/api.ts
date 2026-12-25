const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://127.0.0.1:5000";

export async function checkApiHealth() {
  const response = await fetch(`${API_BASE_URL}/api/health`);
  if (!response.ok) throw new Error("API health check failed");
  return response.json();
}
