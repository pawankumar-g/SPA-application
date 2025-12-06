import { useEffect, useState } from "react"
import { MovieGrid } from "@/components/movie-grid"
import { SearchBar } from "@/components/search-bar"
import { FilterSection } from "@/components/filter-section"
import { Pagination } from "@/components/pagination"
import { useMovies } from "@/hooks/use-movies"
import { Loader } from "@/components/loader"
import { EmptyState } from "@/components/empty-state"

export default function Movies() {
  const [search, setSearch] = useState("")
  const [genre, setGenre] = useState("all")
  const [sortBy, setSortBy] = useState("popularity")
  const [page, setPage] = useState(1)

  const { movies, loading, error, totalPages } = useMovies({
    page,
    search,
    genre,
    sortBy,
  })

  useEffect(() => {
    setPage(1)
  }, [search, genre, sortBy])

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <EmptyState title="Error Loading Movies" description={error} icon="error" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Explore Movies</h1>
            <p className="text-foreground/60">
              {search ? `Search results for "${search}"` : "Discover amazing movies"}
            </p>
          </div>

          <SearchBar value={search} onChange={setSearch} placeholder="Search movies by title..." />

          <FilterSection genre={genre} onGenreChange={setGenre} sortBy={sortBy} onSortChange={setSortBy} />
        </div>

        {loading && <Loader />}

        {!loading && movies.length === 0 && (
          <EmptyState
            title="No Movies Found"
            description={search ? "Try adjusting your search terms or filters" : "Check back later for more movies"}
            icon="empty"
          />
        )}

        {!loading && movies.length > 0 && (
          <>
            <MovieGrid movies={movies} />

            <div className="mt-16">
              <Pagination currentPage={page} totalPages={Math.min(totalPages, 100)} onPageChange={setPage} />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
