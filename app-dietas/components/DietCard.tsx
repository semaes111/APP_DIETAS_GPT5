import React from "react";

export type Diet = {
  name: string;
  description: string;
  color_token?: string;
  level?: number;
};

export function DietCard({ diet }: { diet: Diet }) {
  const color = diet.color_token ?? "emerald-600";
  return (
    <section className={`rounded-2xl p-4 shadow-md bg-${color}`}>
      <h2 className="text-xl font-semibold mb-2">{diet.name}</h2>
      <p className="text-sm leading-6">{diet.description}</p>
    </section>
  );
}
