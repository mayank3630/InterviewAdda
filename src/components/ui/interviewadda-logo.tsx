import Image from "next/image";

interface InterviewAddaLogoProps {
  size?: number;
  className?: string;
}

export function InterviewAddaLogo({ size = 32, className }: InterviewAddaLogoProps) {
  return (
    <div
      className={className}
      style={{ width: size, height: size, position: "relative" }}
    >
      <Image
        src="/images/marketing/logo.png"
        alt="InterviewAdda logo"
        fill
        style={{ objectFit: "contain" }}
        sizes={`${size}px`}
        priority={true}
      />
    </div>
  );
}
