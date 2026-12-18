import type { ReactNode } from 'react'

type Props = {
  /** Kept for existing call sites; stories are no longer numbered on the page. */
  index?: number
  title: string
  problem: ReactNode
  approach: ReactNode
  result: ReactNode
  media?: ReactNode
  tags?: string[]
  /** Kept for existing call sites. */
  tone?: string
}

/**
 * One engineering story: what went wrong, what I did, what changed.
 * Problem → approach → result is the order an interviewer asks for it.
 */
export function Story({ title, problem, approach, result, media, tags = [] }: Props) {
  return (
    <article className={`grid gap-8 border-t border-line py-12 ${media ? 'md:grid-cols-[1fr_220px] md:gap-14' : ''}`}>
      <div className="max-w-3xl">
        <h3 className="display text-[1.75rem] leading-tight sm:text-[2rem]">{title}</h3>
        <dl className="mt-6 grid gap-x-8 gap-y-4 text-[16px] leading-relaxed sm:grid-cols-[110px_1fr]">
          <dt className="label">The problem</dt>
          <dd className="text-ink/85">{problem}</dd>
          <dt className="label">What I did</dt>
          <dd className="text-ink/85">{approach}</dd>
          <dt className="label">Result</dt>
          <dd className="font-medium">{result}</dd>
        </dl>
        {tags.length > 0 && <p className="mt-6 text-[14px] text-muted">{tags.join(' · ')}</p>}
      </div>
      {media && <div className="mx-auto w-full max-w-[220px]">{media}</div>}
    </article>
  )
}
