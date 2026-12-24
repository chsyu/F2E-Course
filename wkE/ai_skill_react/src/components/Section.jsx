export default function Section({ children, label, labelledBy }) {
  return (
    <section
      aria-label={label}
      aria-labelledby={labelledBy}
      className="bg-paper px-6 py-7 md:px-8 md:py-8"
    >
      {children}
    </section>
  );
}
