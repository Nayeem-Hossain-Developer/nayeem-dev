export function AuroraBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950"
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_-10%,rgba(124,58,237,0.42),transparent_62%)]" />

      {/* Drifting aurora blobs */}
      <div className="animate-aurora absolute -top-40 -left-32 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.78),transparent_65%)] blur-[90px]" />
      <div className="animate-aurora-alt absolute -right-24 top-24 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.6),transparent_65%)] blur-[100px]" />
      <div className="animate-aurora absolute bottom-[-14rem] left-1/3 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.5),transparent_65%)] blur-[110px]" />
      <div className="animate-aurora-alt absolute top-[45%] -left-40 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.42),transparent_65%)] blur-[90px]" />

      {/* Grid texture */}
      <div className="aurora-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(100%_70%_at_50%_0%,black,transparent_85%)]" />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(125%_105%_at_50%_45%,transparent_45%,rgba(7,5,15,0.78)_100%)]" />
    </div>
  );
}
