// /supabase/functions/patient-dashboard/index.ts
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

serve(async (_req) => {
  try {
    const patientId = ""; // TODO: extraer de Authorization (JWT paciente)

    const today = new Date();
    const monday = new Date(today);
    const day = monday.getDay();
    const diff = (day === 0 ? -6 : 1 - day);
    monday.setDate(today.getDate() + diff);
    const weekStartISO = monday.toISOString().slice(0,10);

    const { data: patient } = await supabase
      .from("patients")
      .select("current_weight, best_weight_5y, target_weight, created_by")
      .eq("id", patientId).single();

    const { data: weights } = await supabase
      .from("weights")
      .select("weighed_at, value")
      .eq("patient_id", patientId)
      .order("weighed_at", { ascending: true });

    const weekday = ((today.getDay()+6)%7)+1;

    const { data: plan } = await supabase
      .from("patient_diet_plan")
      .select("diet_id, diets(name, description, color_token, level)")
      .eq("patient_id", patientId)
      .eq("week_start", weekStartISO)
      .eq("weekday", weekday)
      .maybeSingle();

    const { data: meds } = await supabase
      .from("medications")
      .select("id, drug_name, dose, frequency, start_date, end_date, notes")
      .eq("patient_id", patientId);

    const { data: ac } = await supabase
      .from("access_codes")
      .select("expires_at")
      .eq("patient_id", patientId)
      .eq("status", "active")
      .order("issued_at", { ascending: false })
      .limit(1);

    let days_remaining = null as number | null;
    if (ac && ac.length) {
      const d = Math.ceil((+new Date(ac[0].expires_at) - Date.now()) / (24*3600*1000));
      days_remaining = Math.max(d, 0);
    }

    return new Response(JSON.stringify({
      patient,
      weights,
      diet_today: plan?.diets ?? null,
      medications: meds ?? [],
      days_remaining,
    }), { headers: { "content-type": "application/json" }});
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 400 });
  }
});
