export async function sendFormData(data: FormData): Promise<void> {
  // Подставь свой URL
  const url = "/api/contact";

  const res = await fetch(url, {
    method: "POST",
    body: data,
  });

  if (!res.ok) {
    throw new Error("Failed to send form");
  }
}
