import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { MovieDetail } from "@/components/movie-detail"
import { Loader } from "@/components/loader"
import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import { buildMovieDetailUrl } from "@/lib/tmdb"

type MovieResponse = {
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

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [movie, setMovie] = useState<MovieResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    const controller = new AbortController()
    const { url, error: urlError } = buildMovieDetailUrl(id)

    if (urlError) {
      setError(urlError)
      setLoading(false)
      return
    }

    const fetchMovie = async () => {
      try {
        setLoading(true)
        const response = await fetch(url!, { signal: controller.signal })
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data?.status_message || "Movie not found")
        }

        setMovie(data)
        setError(null)
      } catch (err) {
        if ((err as Error).name === "AbortError") return
        const message = err instanceof Error ? err.message : "Failed to load movie"
        setError(message)
        setMovie(null)
      } finally {
        setLoading(false)
      }
    }

    fetchMovie()

    return () => controller.abort()
  }, [id])

  if (loading) return <Loader />

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <Link to="/movies">
          <Button variant="outline" className="mb-8 gap-2 bg-transparent">
             Back to Movies
          </Button>
        </Link>
        <EmptyState
          title="Movie Not Found"
          description={error || "The movie you're looking for doesn't exist or has been removed."}
          icon="error"
        />
      </div>
    )
  }

  if (!movie) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/movies">
          <Button variant="outline" className="mb-8 gap-2 bg-transparent">
             Back to Movies
          </Button>
        </Link>
        <MovieDetail movie={movie} />
      </div>
    </div>
  )
}
