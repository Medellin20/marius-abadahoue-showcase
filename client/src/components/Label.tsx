export default function Label({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div
      className={`mb-5 flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.3em] ${light ? "text-[#d7c8be]" : "text-[#9b2d35]"}`}
    >
      {children}
    </div>
  );
}
