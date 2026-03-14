export default function SectionCard({ title, children }) {
  return (
    <section className="rounded-[28px] border border-[#d8c7a1]/20 bg-[#263046]/80 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-md sm:p-6">
      {title && (
        <h2 className="mb-5 text-2xl font-semibold tracking-tight text-[#fffaf0]">
          {title}
        </h2>
      )}

      {children}
    </section>
  );
}