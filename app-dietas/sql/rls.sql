-- RLS completo para las tablas del proyecto

alter table profiles enable row level security;
alter table patients enable row level security;
alter table professionals enable row level security;
alter table access_codes enable row level security;
alter table weights enable row level security;
alter table diets enable row level security;
alter table patient_diet_plan enable row level security;
alter table recipes enable row level security;
alter table recipe_ingredients enable row level security;
alter table menus enable row level security;
alter table medications enable row level security;
alter table medication_events enable row level security;
alter table notes enable row level security;

drop policy if exists profiles_self on profiles;
create policy profiles_self on profiles
for select using (id = auth.uid());

drop policy if exists patients_read on patients;
create policy patients_read on patients
for select using (
  (auth.jwt() ->> 'role' = 'patient' and id::text = auth.jwt() ->> 'patient_id')
  or (auth.jwt() ->> 'role' = 'professional' and created_by = auth.uid())
);

drop policy if exists patients_write on patients;
create policy patients_write on patients
for insert with check (auth.jwt() ->> 'role' = 'professional')
for update using (auth.jwt() ->> 'role' = 'professional');

drop policy if exists pros_self on professionals;
create policy pros_self on professionals
for select using (id = auth.uid());

drop policy if exists ac_select on access_codes;
create policy ac_select on access_codes
for select using (auth.jwt() ->> 'role' = 'professional');

drop policy if exists ac_write on access_codes;
create policy ac_write on access_codes
for insert with check (auth.jwt() ->> 'role' = 'professional')
for update using (auth.jwt() ->> 'role' = 'professional');

drop policy if exists weights_rw on weights;
create policy weights_rw on weights
for all using (
  (auth.jwt() ->> 'role' = 'patient' and patient_id::text = auth.jwt() ->> 'patient_id')
  or (auth.jwt() ->> 'role' = 'professional')
);

drop policy if exists diets_ro on diets;
create policy diets_ro on diets for select using (true);

drop policy if exists plan_select on patient_diet_plan;
create policy plan_select on patient_diet_plan
for select using (
  (auth.jwt() ->> 'role' = 'patient' and patient_id::text = auth.jwt() ->> 'patient_id')
  or (auth.jwt() ->> 'role' = 'professional')
);
drop policy if exists plan_write on patient_diet_plan;
create policy plan_write on patient_diet_plan
for insert with check (auth.jwt() ->> 'role' = 'professional')
for update using (auth.jwt() ->> 'role' = 'professional')
for delete using (auth.jwt() ->> 'role' = 'professional');

drop policy if exists recipes_ro on recipes;
create policy recipes_ro on recipes for select using (true);
drop policy if exists recipes_write on recipes;
create policy recipes_write on recipes
for insert with check (auth.jwt() ->> 'role' = 'professional')
for update using (auth.jwt() ->> 'role' = 'professional')
for delete using (auth.jwt() ->> 'role' = 'professional');

drop policy if exists rec_ing_ro on recipe_ingredients;
create policy rec_ing_ro on recipe_ingredients for select using (true);
drop policy if exists rec_ing_write on recipe_ingredients;
create policy rec_ing_write on recipe_ingredients
for insert with check (auth.jwt() ->> 'role' = 'professional')
for update using (auth.jwt() ->> 'role' = 'professional')
for delete using (auth.jwt() ->> 'role' = 'professional');

drop policy if exists menus_rw on menus;
create policy menus_rw on menus
for all using (
  (auth.jwt() ->> 'role' = 'patient' and patient_id::text = auth.jwt() ->> 'patient_id')
  or (auth.jwt() ->> 'role' = 'professional')
);

drop policy if exists meds_select on medications;
create policy meds_select on medications
for select using (
  (auth.jwt() ->> 'role' = 'patient' and patient_id::text = auth.jwt() ->> 'patient_id')
  or (auth.jwt() ->> 'role' = 'professional')
);
drop policy if exists meds_write on medications;
create policy meds_write on medications
for insert with check (auth.jwt() ->> 'role' = 'professional')
for update using (auth.jwt() ->> 'role' = 'professional')
for delete using (auth.jwt() ->> 'role' = 'professional');

drop policy if exists med_events_select on medication_events;
create policy med_events_select on medication_events
for select using (
  exists (select 1 from medications m where m.id = medication_id
    and (
      (auth.jwt() ->> 'role' = 'patient' and m.patient_id::text = auth.jwt() ->> 'patient_id')
      or (auth.jwt() ->> 'role' = 'professional')
    ))
);
drop policy if exists med_events_patient_mark on medication_events;
create policy med_events_patient_mark on medication_events
for update using (
  exists (select 1 from medications m where m.id = medication_id
    and (auth.jwt() ->> 'role' = 'patient' and m.patient_id::text = auth.jwt() ->> 'patient_id')
  )
)
with check (status in ('taken','skipped'));

drop policy if exists med_events_pro_write on medication_events;
create policy med_events_pro_write on medication_events
for insert with check ((auth.jwt() ->> 'role' = 'professional'))
for update using (auth.jwt() ->> 'role' = 'professional')
for delete using (auth.jwt() ->> 'role' = 'professional');

drop policy if exists notes_ro on notes;
create policy notes_ro on notes
for select using (
  (auth.jwt() ->> 'role' = 'professional') or
  (auth.jwt() ->> 'role' = 'patient' and false)
);
drop policy if exists notes_write on notes;
create policy notes_write on notes
for insert with check (auth.jwt() ->> 'role' = 'professional')
for update using (auth.jwt() ->> 'role' = 'professional')
for delete using (auth.jwt() ->> 'role' = 'professional');
