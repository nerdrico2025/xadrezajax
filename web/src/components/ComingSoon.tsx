import type { Icon } from "@phosphor-icons/react";

/** Funções já desenhadas que chegam nas próximas entregas. */
export function ComingSoon({ items }: { items: { label: string; Icon: Icon }[] }) {
  return (
    <section className="stack">
      <p className="label">Em breve</p>
      {items.map(({ label, Icon }) => (
        <div key={label} className="card row muted">
          <span className="icon-box">
            <Icon size={26} weight="duotone" />
          </span>
          <strong>{label}</strong>
        </div>
      ))}
    </section>
  );
}
