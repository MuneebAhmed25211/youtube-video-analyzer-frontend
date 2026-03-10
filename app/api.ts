

// ✅ Create a new api.ts in your frontend with this:
export async function summarizeVideo(url: string) {
  const response = await fetch("http://localhost:8000/summarize", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  if (!response.ok) throw new Error("Summarization failed");
  return response.json(); // { summary }
}