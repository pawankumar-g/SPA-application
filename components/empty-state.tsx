interface EmptyStateProps {
  title: string
  description: string
  icon?: "empty" | "search" | "error"
}

export function EmptyState({ title, description, icon = "empty" }: EmptyStateProps) {
  const iconMap = {
    empty: "🎬",
    search: "🔍",
    error: "⚠️",
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-6xl mb-6">{iconMap[icon]}</div>
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-foreground/60 max-w-md">{description}</p>
    </div>
  )
}
