/** One figure in a <dl>. The label comes first in the markup (dt before dd) but the number shows on top. */
export function Stat({ value, label, dark = false }: { value: string; label: string; dark?: boolean }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className={`mt-1 text-[14px] ${dark ? 'text-white/65' : 'text-muted'}`}>{label}</dt>
      <dd className="display text-4xl sm:text-[2.75rem]">{value}</dd>
    </div>
  )
}
