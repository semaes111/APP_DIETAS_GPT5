// lib/auth.ts
export function isPatient(jwt: any): boolean { return jwt?.role === "patient"; }
export function isProfessional(jwt: any): boolean { return jwt?.role === "professional"; }
