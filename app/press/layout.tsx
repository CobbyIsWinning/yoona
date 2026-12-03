export default function PressLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="press-shell bg-[#f7f7f7] text-[#242424] selection:bg-accent">
      {children}
    </div>
  );
}
