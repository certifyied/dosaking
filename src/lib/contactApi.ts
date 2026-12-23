const CONTACT_API_URL =
  "https://bloggfeature.certifyied.workers.dev/adminApiBlog/api/contact?projectId=4eb32ae7-4916-4eec-976f-0eab831f5aaa";

export interface ContactPayload {
  sender_name: string;
  sender_email: string;
  phone_number: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  ok: boolean;
  data?: Record<string, unknown>;
  error?: string;
}

/**
 * Submits a contact or booking form payload to the configured contact API endpoint.
 */
export async function submitContactForm(payload: ContactPayload): Promise<ContactResponse> {
  const res = await fetch(CONTACT_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    return {
      ok: false,
      data,
      error: typeof data.error === "string" ? data.error : "Failed to submit form",
    };
  }

  return { ok: true, data };
}
