import { GiCakeSlice } from 'react-icons/gi'

export default function EmptyState({ title = 'Nothing here yet', subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-crust/15 dark:border-white/15 py-16 px-6 text-center">
      <GiCakeSlice className="h-10 w-10 text-crust/25 dark:text-flour/25" />
      <h3 className="font-display text-lg text-crust dark:text-flour">{title}</h3>
      {subtitle && <p className="max-w-sm text-sm text-crust/50 dark:text-flour/50">{subtitle}</p>}
      {action}
    </div>
  )
}
