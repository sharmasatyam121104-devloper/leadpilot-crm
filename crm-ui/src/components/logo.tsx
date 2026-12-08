import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
};

export function Logo({
  className = "h-12 w-auto mix-blend-multiply sm:h-14",
  width = 240,
  height = 135,
  priority = false,
}: LogoProps) {
  return (
    <Link href="/" className="flex shrink-0 items-center">
      <Image
        src="/logo.png"
        alt="LeadPilot"
        width={width}
        height={height}
        priority={priority}
        className={className}
      />
    </Link>
  );
}
