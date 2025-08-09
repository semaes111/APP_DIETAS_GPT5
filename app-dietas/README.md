# App de Dietas — Starter

Estructura inicial con Next.js (App Router) + Tailwind, Supabase (Postgres/Auth/RLS/Edge Functions).
Incluye:
- Políticas RLS SQL
- Esqueletos de Edge Functions (Deno)
- Componentes base de frontend
- Rutas mínimas para paciente/profesional

## Uso rápido

```bash
git init
git add .
git commit -m "starter"
```

Conecta tu remoto:
```bash
git remote add origin <URL>
git branch -M main
git push -u origin main
```

## Supabase Functions

Directorio: `supabase/functions/*`  
Variables: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `JWT_SECRET_PATIENT`.
