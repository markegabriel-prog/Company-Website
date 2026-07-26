export default function Eyebrow({
  children,
  light = false,
}: {
  children: string;
  light?: boolean;
}) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.2em] ${
        light ? "text-gold-300" : "text-gold-600"
      }`}
    >
      {children}
    </p>
  );
}
