import Image from "next/image";
import Link from "next/link";

type Props = { src: string; alt: string; title: string; accent: string; text: string; href: string; cta: string; align?: "left" | "right" };

/** A full-width photograph with the words set on it. */
export function ImageBand({ src, alt, title, accent, text, href, cta, align = "left" }: Props) {
  return (
    <section className={`band ${align}`}>
      <div className="band-bg" data-parallax>
        <Image src={src} alt={alt} fill sizes="100vw" />
      </div>
      <div className="band-copy wrap">
        <h2 data-wipe>{title}<br /><em>{accent}</em></h2>
        <p>{text}</p>
        <Link href={href} className="btn">{cta}</Link>
      </div>
    </section>
  );
}
