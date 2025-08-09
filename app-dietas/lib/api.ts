// lib/api.ts
export async function patientLogin(code: string) {
  const res = await fetch("/functions/v1/patient-login", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ code }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<{ token: string }>;
}

export async function issueCode(patient_id: string) {
  const res = await fetch("/functions/v1/issue-access-code", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ patient_id }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<{ code: string; expires_at: string }>;
}

export async function toggleCode(access_code_id: string, status: "active"|"blocked"|"expired") {
  const res = await fetch("/functions/v1/toggle-code-status", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ access_code_id, status }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<{ ok: boolean }>;
}
