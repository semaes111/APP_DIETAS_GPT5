// /supabase/functions/toggle-code-status/index.ts
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { z } from "https://esm.sh/zod@3.23.8";

const BodySchema = z.object({
  access_code_id: z.string().uuid(),
  status: z.enum(["active","blocked","expired"]),
});

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (req) => {
  try {
    const body = BodySchema.parse(await req.json());
    const { error } = await supabase.from("access_codes")
      .update({ status: body.status })
      .eq("id", body.access_code_id);
    if (error) throw error;
    return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json" }});
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 400 });
  }
});
