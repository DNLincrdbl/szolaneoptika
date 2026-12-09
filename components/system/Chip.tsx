import Image from "next/image";

/** A small round photo set into a line of type, like a word. */
export default function Chip({ src, alt, pos = "object-center" }: { src: string; alt: string; pos?: string }) {
  return (
    <span className="relative mx-[0.12em] inline-block h-[0.78em] w-[1.7em] -translate-y-[0.06em] overflow-hidden rounded-full bg-paper-2 align-middle">
      <Image src={src} alt={alt} fill sizes="12rem" className={`object-cover ${pos}`} />
    </span>
  );
}
