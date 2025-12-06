const TMDB_BASE_URL = "https://api.themoviedb.org/3"
const apiKey = import.meta.env.VITE_TMDB_API_KEY

export interface MovieQueryOptions {
  page?: number
  search?: string
  genre?: string
  sortBy?: string
}

export function buildMoviesUrl({ page = 1, search = "", genre = "all", sortBy = "popularity" }: MovieQueryOptions) {
  if (!apiKey) {
    return { error: "Missing TMDB API key. Add VITE_TMDB_API_KEY to your .env file." }
  }

  const params = new URLSearchParams({
    api_key: apiKey,
    language: "en-US",
    page: String(page),
    include_adult: "false",
  })

  if (search) {
    params.set("query", search)
    return { url: `${TMDB_BASE_URL}/search/movie?${params.toString()}` }
  }

  const sortMap: Record<string, string> = {
    popularity: "popularity.desc",
    rating: "vote_average.desc",
    recent: "release_date.desc",
  }
  const sortParam = sortMap[sortBy] || sortMap.popularity
  params.set("sort_by", sortParam)

  if (genre !== "all") {
    params.set("with_genres", genre)
  }

  if (sortBy === "rating") {
    params.set("vote_count.gte", "200")
  }

  return { url: `${TMDB_BASE_URL}/discover/movie?${params.toString()}` }
}

export function buildMovieDetailUrl(id: string | number) {
  if (!apiKey) {
    return { error: "Missing TMDB API key. Add VITE_TMDB_API_KEY to your .env file." }
  }

  const params = new URLSearchParams({
    api_key: apiKey,
    language: "en-US",
  })

  return { url: `${TMDB_BASE_URL}/movie/${id}?${params.toString()}` }
}
