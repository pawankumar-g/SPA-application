import { useEffect, useState } from "react"
import { buildMoviesUrl } from "@/lib/tmdb"

export interface Movie {
  id: number
  title: string
  poster_path: string | null
  vote_average: number
  release_date: string
}

interface UseMoviesOptions {
  page: number
  search?: string
  genre?: string
  sortBy?: string
}

export function useMovies({ page = 1, search = "", genre = "all", sortBy = "popularity" }: UseMoviesOptions) {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalPages, setTotalPages] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    const fetchMovies = async () => {
      const { url, error: urlError } = buildMoviesUrl({ page, search, genre, sortBy })
      if (urlError) {
        setError(urlError)
        setMovies([])
        return
      }

      try {
        setLoading(true)
        setError(null)

        const response = await fetch(url!, { signal: controller.signal })
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data?.status_message || data?.error || "Failed to fetch movies")
        }

        setMovies(data.results || [])
        setTotalPages(data.total_pages || 0)
      } catch (err) {
        if ((err as Error).name === "AbortError") return
        const message = err instanceof Error ? err.message : "Failed to fetch movies"
        setError(message)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()

    return () => controller.abort()
  }, [page, search, genre, sortBy])

  return { movies, loading, error, totalPages }
}
