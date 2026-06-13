export default function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-hero-radial opacity-90" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] mask-fade animate-drift" />
      <div className="absolute left-[8%] top-[8%] h-80 w-80 rounded-full bg-electric-blue/20 blur-[120px]" />
      <div className="absolute right-[10%] top-[12%] h-[26rem] w-[26rem] rounded-full bg-neon-purple/20 blur-[150px]" />
      <div className="absolute bottom-[6%] left-[32%] h-72 w-72 rounded-full bg-cyber-cyan/15 blur-[140px]" />
    </div>
  );
}
