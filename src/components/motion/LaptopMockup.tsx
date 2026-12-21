type LaptopMockupProps = {
  /** Whatever goes on the screen. It is clipped to the screen's 16:10 area. */
  children: React.ReactNode;
  className?: string;
};

/** A laptop drawn with CSS. */
export default function LaptopMockup({ children, className }: LaptopMockupProps) {
  return (
    <div className={className}>
      {/* Lid */}
      <div className="relative rounded-t-2xl rounded-b-md bg-[#1f1f2b] p-[3%] pb-[4%] shadow-[0_40px_120px_-20px_rgba(108,92,231,0.45)] ring-1 ring-white/10">
        <span className="absolute left-1/2 top-[1.2%] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/20" />
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-bg-elevated">
          {children}
        </div>
      </div>
      {/* Base */}
      <div className="relative mx-[-6%] h-3 rounded-b-xl bg-gradient-to-b from-[#2a2a38] to-[#15151d] md:h-4">
        <span className="absolute left-1/2 top-0 h-1.5 w-1/6 -translate-x-1/2 rounded-b-md bg-black/40" />
      </div>
    </div>
  );
}
