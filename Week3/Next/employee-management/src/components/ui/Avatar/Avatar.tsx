import styles from "./Avatar.module.scss";

type AvatarSize = "sm" | "md" | "lg" | "xl";

interface AvatarProps {
  src: string;
  alt: string;
  size?: AvatarSize;
}

const SIZE_PIXELS: Record<AvatarSize, number> = {
  sm: 34,
  md: 40,
  lg: 64,
  xl: 84,
};

export function Avatar({ src, alt, size = "md" }: AvatarProps) {
  const px = SIZE_PIXELS[size];

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={px}
      height={px}
      className={`${styles.avatar} ${styles[size]}`}
    />
  );
}
