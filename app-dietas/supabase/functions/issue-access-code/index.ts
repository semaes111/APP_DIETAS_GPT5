// /supabase/functions/issue-access-code/index.ts
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { z } from "https://esm.sh/zod@3.23.8";
import * as bcrypt from "https://esm.sh/bcryptjs@2.4.3";

const BodySchema = z.object({
  patient_id: z.string().uuid(),
  length: z.number().int().min(8).max(24).optional().default(12),
  days_valid: z.number().int().min(1).max(60).optional().default(28),
});

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

function randomCode(len: number) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < len; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return out;
}

serve(async (req) => {
  try {
    const body = BodySchema.parse(await req.json());
    const codePlain = randomCode(body.length);
    const hash = await bcrypt.hash(codePlain, 10);
    const expiresAt = new Date(Date.now() + body.days_valid * 24 * 3600 * 1000).toISOString();

    await supabase.from("access_codes")
      .update({ status: "expired" })
      .eq("patient_id", body.patient_id)
      .eq("status", "active");

    const { error } = await supabase.from("access_codes").insert({
      patient_id: body.patient_id,
      code: hash,
      issued_at: new Date().toISOString(),
      expires_at: expiresAt,
      status: "active",
      issued_by: null,
    });
    if (error) throw error;

    return new Response(JSON.stringify({ code: codePlain, expires_at: expiresAt }), {
      headers: { "content-type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 400 });
  }
});
