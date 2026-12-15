export type ContactPayload = { name: string; email: string; message: string };

export type ContactResult =
  | { ok: true }
  | { ok: false; error: string; errors?: Partial<Record<keyof ContactPayload, string>> };

export async function sendContactMessage(payload: ContactPayload): Promise<ContactResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) return { ok: true };
    return {
      ok: false,
      error: data.error ?? "Something went wrong. Please try again.",
      errors: data.errors,
    };
  } catch {
    return { ok: false, error: "Network error. Check your connection and try again." };
  }
}