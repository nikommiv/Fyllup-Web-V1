import Image from "next/image";

interface PhoneMockupProps {
  imageSrc?: string;
  alt?: string;
  className?: string;
  children?: React.ReactNode;
}

export function PhoneMockup({ imageSrc, alt = "App Screenshot", className = "", children }: PhoneMockupProps) {
  return (
    <div className={`relative mx-auto w-[300px] h-[650px] bg-zinc-950 rounded-[2.75rem] border-[8px] border-zinc-900 ring-1 ring-zinc-700 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] shrink-0 ${className}`}>
      
      {/* Sleek Dynamic Island (Flush with glass) */}
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[100px] h-[28px] bg-black rounded-full z-50"></div>

      {/* Screen Container */}
      <div className="relative w-full h-full bg-white rounded-[2.35rem] overflow-hidden">
        
        {/* The Image (Base Layer: z-10) */}
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={alt}
            fill
            sizes="300px"
            className="object-cover object-top z-10"
            priority
          />
        ) : (
          <div className="relative z-10 w-full h-full bg-zinc-100">
            {children}
          </div>
        )}

        {/* --- OVERLAYS (ABOVE IMAGE) --- */}
        
        {/* 1. Inner Bezel Shadow (Soft screen depth) */}
        <div className="absolute inset-0 z-20 pointer-events-none rounded-[2.35rem] shadow-[inset_0_0_12px_rgba(0,0,0,0.3)] ring-1 ring-black/5"></div>

        {/* 2. Diffused glass glare (wide, subtle; mix-blend for realism) */}
        <div className="absolute inset-0 z-30 pointer-events-none rounded-[2.35rem] bg-[linear-gradient(105deg,transparent_0%,rgba(255,255,255,0.01)_20%,rgba(255,255,255,0.08)_45%,rgba(255,255,255,0.01)_70%,transparent_100%)] mix-blend-overlay"></div>

      </div>
    </div>
  );
}
