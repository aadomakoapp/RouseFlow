import { SITE_URL, serverEnv } from "./env";
import { brand } from "@content/site";

/**
 * Best-effort transactional email via Resend (https://resend.com).
 * No-ops silently when RESEND_API_KEY is unset — leads are always captured in
 * the data store regardless. Never throws into the request path.
 */
export async function sendPlanEmail(to: string): Promise<void> {
  const key = serverEnv.resendApiKey();
  if (!key || !to) return;

  const html = `
  <div style="font-family:'Open Sans',Arial,sans-serif;max-width:520px;margin:0 auto;color:#17202A">
    <h1 style="font-family:Georgia,serif;color:#52786A">Your morning reset plan is ready ✨</h1>
    <p>Hi there,</p>
    <p>Thanks for taking the ${brand.name} quiz. Your personalized morning
    reset (face, body and breath) is saved and waiting for you.</p>
    <p style="margin:28px 0">
      <a href="${SITE_URL}/quiz"
         style="background:#52786A;color:#fff;text-decoration:none;padding:14px 26px;border-radius:999px;display:inline-block">
        View my plan
      </a>
    </p>
    <p style="color:#5B6470;font-size:13px">${brand.name} is a wellness and beauty ritual, not a medical
    device or treatment. Not intended to diagnose, treat, or cure any condition.</p>
  </div>`;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: serverEnv.emailFrom(),
        to,
        subject: `Your ${brand.name} morning reset plan is ready`,
        html,
      }),
    });
  } catch {
    // best-effort — ignore network/email errors
  }
}
