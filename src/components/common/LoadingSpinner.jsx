export default function LoadingSpinner({ size = 'md', label }) {
  const sizes = { sm: 'h-4 w-4 border-2', md: 'h-8 w-8 border-[3px]', lg: 'h-14 w-14 border-4' }
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10">
      <span className={`${sizes[size]} animate-spin rounded-full border-wheat border-t-transparent`} />
      {label && <p className="text-sm text-crust/60 dark:text-flour/60">{label}</p>}
    </div>
  )
}
