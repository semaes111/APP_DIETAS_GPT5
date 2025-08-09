// /supabase/functions/patient-login/index.ts
// deno-lint-ignore-file
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { z } from "https://esm.sh/zod@3.23.8";
import * as bcrypt from "https://esm.sh/bcryptjs@2.4.3";
import { create, getNumericDate, Header, Payload } from "https://deno.land/x/djwt@v2.9/mod.ts";

const BodySchema = z.object({ code: z.string().min(6).max(64) });

const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
const serviceKey  = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const jwtSecret   = Deno.env.get("JWT_SECRET_PATIENT")!;

const supabase = createClient(supabaseUrl, serviceKey);

serve(async (req) => {
  try {
    const body = await req.json();
    const { code } = BodySchema.parse(body);

    const { data, error } = await supabase
      .from("access_codes")
      .select("id, patient_id, code, status, expires_at")
      .eq("status", "active")
      .gt("expires_at", new Date().toISOString());

    if (error) throw error;

    let match: { patient_id: string; id: string } | null = null;
    for (const row of data ?? []) {
      const ok = await bcrypt.compare(code, row.code);
      if (ok) { match = { patient_id: row.patient_id, id: row.id }; break; }
    }
    if (!match) {
      return new Response(JSON.stringify({ error: "Código inválido o expirado" }), { status: 401 });
    }

    const header: Header = { alg: "HS256", typ: "JWT" };
    const payload: Payload = {
      role: "patient",
      patient_id: match.patient_id,
      exp: getNumericDate(60 * 60 * 24),
    };
    const jwt = await create(header, payload, jwtSecret);

    return new Response(JSON.stringify({ token: jwt }), {
      headers: { "content-type": "application/json" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 400 });
  }
});
