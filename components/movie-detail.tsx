import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useFavorites } from "@/hooks/use-favorites"

interface Movie {
  id: number
  title: string
  poster_path: string | null
  backdrop_path: string | null
  vote_average: number
  vote_count?: number
  release_date: string
  overview: string
  tagline?: string
  runtime?: number
  genres?: { id: number; name: string }[]
  budget?: number
  revenue?: number
}

interface MovieDetailProps {
  movie: Movie
}

export function MovieDetail({ movie }: MovieDetailProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(movie.id)

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "/abstract-movie-poster.png"

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : "/movie-backdrop.png"

  const handleFavorite = () => {
    toggleFavorite({
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      vote_average: movie.vote_average,
      release_date: movie.release_date,
    })
  }

  return (
    <div className="space-y-8">
      <div className="relative h-96 rounded-xl overflow-hidden border border-border">
        <img src={backdropUrl || "/placeholder.svg"} alt={movie.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="sticky top-20">
            <img
              src={posterUrl || "/placeholder.svg"}
              alt={movie.title}
              className="w-full rounded-xl border border-border shadow-lg"
            />
            <Button
              onClick={handleFavorite}
              className={`w-full mt-4 gap-2 ${
                favorite 
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 dark:from-indigo-500 dark:to-purple-500 dark:hover:from-indigo-400 dark:hover:to-purple-400 shadow-lg shadow-indigo-500/30" 
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 dark:from-indigo-500 dark:to-purple-500 dark:hover:from-indigo-400 dark:hover:to-purple-400 shadow-lg shadow-indigo-500/30"
              }`}
            >
              <Heart className={`w-4 h-4 ${favorite ? "fill-current" : ""}`} />
              {favorite ? "Remove from Favorites" : "Add to Favorites"}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{movie.title}</h1>
            {movie.tagline && <p className="text-lg text-foreground/60 italic">{movie.tagline}</p>}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="flex items-center gap-2 text-foreground/60 mb-1">
                <span className="text-lg">*</span>
                <span className="text-xs font-medium">Rating</span>
              </div>
              <p className="text-2xl font-bold">{movie.vote_average?.toFixed(1) ?? "N/A"}</p>
            </div>

            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="flex items-center gap-2 text-foreground/60 mb-1">
                <span className="text-lg">*</span>
                <span className="text-xs font-medium">Year</span>
              </div>
              <p className="text-2xl font-bold">{movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A"}</p>
            </div>

            {movie.runtime && (
              <div className="p-4 rounded-lg bg-card border border-border">
                <div className="flex items-center gap-2 text-foreground/60 mb-1">
                  <span className="text-lg">*</span>
                  <span className="text-xs font-medium">Duration</span>
                </div>
                <p className="text-2xl font-bold">{movie.runtime} min</p>
              </div>
            )}

            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="flex items-center gap-2 text-foreground/60 mb-1">
                <span className="text-lg">*</span>
                <span className="text-xs font-medium">Votes</span>
              </div>
              <p className="text-2xl font-bold">{movie.vote_count ? (movie.vote_count / 1000).toFixed(1) + "K" : "N/A"}</p>
            </div>
          </div>

          {movie.overview && (
            <div>
              <h2 className="text-xl font-bold mb-3">Overview</h2>
              <p className="text-foreground/70 leading-relaxed">{movie.overview}</p>
            </div>
          )}

          {movie.genres && movie.genres.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-3">Genres</h2>
              <div className="flex flex-wrap gap-2" role="list">
                {movie.genres.map((genre) => (
                  <span key={genre.id} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(movie.budget || movie.revenue) && (
            <div className="grid sm:grid-cols-2 gap-4">
              {movie.budget ? (
                <div className="p-4 rounded-lg bg-card border border-border">
                  <p className="text-foreground/60 text-sm mb-1">Budget</p>
                  <p className="text-xl font-bold">${(movie.budget / 1_000_000).toFixed(1)}M</p>
                </div>
              ) : null}
              {movie.revenue ? (
                <div className="p-4 rounded-lg bg-card border border-border">
                  <p className="text-foreground/60 text-sm mb-1">Revenue</p>
                  <p className="text-xl font-bold">${(movie.revenue / 1_000_000).toFixed(1)}M</p>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
