export function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="space-y-4 text-center">
        <div className="flex justify-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-primary animate-spin" />
        </div>
        <p className="text-foreground/60">Loading movies...</p>
      </div>
    </div>
  )
}
