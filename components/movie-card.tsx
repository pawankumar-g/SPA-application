import type React from "react"
import { Heart } from "lucide-react"
import { useFavorites } from "@/hooks/use-favorites"

interface Movie {
  id: number
  title: string
  poster_path: string | null
  vote_average: number
  release_date: string
}

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(movie.id)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(movie)
  }

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : `/placeholder.svg?height=480&width=320&query=movie+poster+${encodeURIComponent(movie.title)}`

  return (
    <div className="group cursor-pointer h-full">
      <div className="relative h-80 overflow-hidden rounded-xl bg-muted mb-4 border border-border hover:border-primary/50 transition-colors">
        <img
          src={posterUrl || "/placeholder.svg"}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = `/placeholder.svg?height=480&width=320&query=movie+poster`
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
          {movie.vote_average?.toFixed(1) ?? "N/A"}
        </div>

        <button
          onClick={handleFavoriteClick}
          className={`absolute bottom-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100 ${
            favorite 
              ? "bg-indigo-600/90 text-white hover:bg-indigo-700/90 dark:bg-indigo-500/90 dark:hover:bg-indigo-600/90" 
              : "bg-white/20 text-white hover:bg-white/40"
          }`}
          aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={`w-5 h-5 ${favorite ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">{movie.title}</h3>
        <p className="text-xs text-foreground/60">{movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A"}</p>
      </div>
    </div>
  )
}
