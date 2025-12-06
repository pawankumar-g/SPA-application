import { useFavorites } from "@/hooks/use-favorites"
import { MovieGrid } from "@/components/movie-grid"
import { EmptyState } from "@/components/empty-state"
import { Heart } from "lucide-react"

export default function Favorites() {
  const { favorites } = useFavorites()

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8 mb-12">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-indigo-600 dark:text-indigo-400 fill-indigo-600 dark:fill-indigo-400" />
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">My Favorites</h1>
              <p className="text-foreground/60">
                {favorites.length === 0 
                  ? "You haven't added any favorites yet" 
                  : `${favorites.length} ${favorites.length === 1 ? 'movie' : 'movies'} saved`}
              </p>
            </div>
          </div>
        </div>

        {favorites.length === 0 ? (
          <EmptyState
            title="No Favorites Yet"
            description="Start exploring movies and add them to your favorites to see them here!"
            icon="empty"
          />
        ) : (
          <MovieGrid movies={favorites} />
        )}
      </div>
    </div>
  )
}

