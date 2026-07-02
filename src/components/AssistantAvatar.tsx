import Image from "next/image";
import clsx from "clsx";

export function AssistantAvatar({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-[28px] border border-white/70 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.92),rgba(238,244,251,0.88))] shadow-[0_20px_50px_rgba(15,23,42,0.12)]",
        size === "sm" && "h-14 w-14 rounded-2xl",
        size === "md" && "h-18 w-18 rounded-[24px]",
        size === "lg" && "h-32 w-32 rounded-[32px]",
        className,
      )}
    >
      <Image
        src="/images/avatars/samantha.png"
        alt="Samantha, RealtyAvatar AI assistant"
        fill
        className="object-cover"
        sizes={size === "lg" ? "128px" : size === "md" ? "72px" : "56px"}
      />
    </div>
  );
}
