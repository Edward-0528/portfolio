type Props = {
  src: string
  alt: string
  caption?: string
  className?: string
  /** Kept for existing call sites; every screenshot now uses the same quiet frame. */
  framed?: boolean
}

/** A phone screenshot in a thin frame with rounded corners. */
export function Phone({ src, alt, caption, className = '' }: Props) {
  return (
    <figure className={`shrink-0 ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="frame w-full rounded-[1.4rem] bg-black/5" />
      {caption && <figcaption className="mt-3 text-center text-[14px] text-muted">{caption}</figcaption>}
    </figure>
  )
}
