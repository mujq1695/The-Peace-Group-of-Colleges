import Image from "next/image";

export default function Logo({
  size = 44,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/logo-badge.png"
      alt="The PEACE School & College badge"
      width={size}
      height={size}
      className={className}
      preload
    />
  );
}
