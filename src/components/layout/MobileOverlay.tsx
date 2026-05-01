export default function MobileOverlay({
  sidebarOpen,
  setSidebarOpen,
}: {
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}) {
  if (!sidebarOpen) return null;

  return (
    <div
      onClick={() => setSidebarOpen(false)}
      className="fixed inset-0 bg-black/50 md:hidden"
    />
  );
}
