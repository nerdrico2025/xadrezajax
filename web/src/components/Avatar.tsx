import { avatarUrl } from "@/services/player";

interface AvatarProps {
  name: string;
  src: string | null;
  size: number;
  ring?: boolean;
}

export function Avatar({ name, src, size, ring }: AvatarProps) {
  const className = ring ? "avatar avatar--ring" : "avatar";
  const url = avatarUrl(src);
  if (url) return <img className={className} src={url} alt="" width={size} height={size} />;
  return (
    <span
      className={className}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}
