import Image from "next/image";

export default function CustomImage({
  src = "",
  height = 0,
  width = 0,
  alt = "Something here",
}: {
  src: string;
  height: number;
  width: number;
  alt?: string;
}) {
  return <Image src={src} width={width} height={height} alt={alt} quality={90} />;
}
