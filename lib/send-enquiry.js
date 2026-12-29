import { formKey } from "@/content/site";

export const FORM_URL = "https://api.web3forms.com/submit";
export const FORM_SUBJECT = "Consultation request from the website";

// Runs in the visitor's browser, because Web3Forms accepts server requests only on a paid plan.
// Returns "sent", "failed", "limited", or "unsure" when no answer came back.
export async function sendEnquiry(values) {
  const { name, email, needs, phone, city, pin, home, stage, notes } = values;
  const fields = {
    access_key: formKey,
    subject: `Consultation request: ${needs.join(", ")}, ${city}`,
    from_name: "Regal Interio website",
    name, email, Phone: phone, City: city, "PIN code": pin, Needs: needs.join(", "), Home: home, Stage: stage, Notes: notes,
  };
  try {
    const response = await fetch(FORM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(Object.entries(fields).filter(([, value]) => value))),
      signal: AbortSignal.timeout(20000),
    });
    if (response.status === 429) return "limited";
    const result = await response.json();
    return response.ok && result.success === true ? "sent" : "failed";
  } catch {
    return "unsure";
  }
}
