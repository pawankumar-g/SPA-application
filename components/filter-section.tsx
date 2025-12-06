interface FilterSectionProps {
  genre: string
  onGenreChange: (genre: string) => void
  sortBy: string
  onSortChange: (sort: string) => void
}

const GENRES = [
  { id: "all", name: "All Genres" },
  { id: "28", name: "Action" },
  { id: "12", name: "Adventure" },
  { id: "16", name: "Animation" },
  { id: "35", name: "Comedy" },
  { id: "18", name: "Drama" },
  { id: "10751", name: "Family" },
  { id: "14", name: "Fantasy" },
  { id: "27", name: "Horror" },
  { id: "10402", name: "Music" },
  { id: "10749", name: "Romance" },
  { id: "878", name: "Science Fiction" },
  { id: "53", name: "Thriller" },
]

const SORT_OPTIONS = [
  { id: "popularity", name: "Most Popular" },
  { id: "rating", name: "Highest Rated" },
  { id: "recent", name: "Most Recent" },
]

export function FilterSection({ genre, onGenreChange, sortBy, onSortChange }: FilterSectionProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Genre Filter */}
      <div className="relative flex-1 sm:max-w-xs">
        <label htmlFor="genre-select" className="block text-sm font-medium mb-2 text-foreground/70">Genre</label>
        <select
          value={genre}
          id="genre-select"
          onChange={(e) => onGenreChange(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer transition-all"
        >
          {GENRES.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
        <span className="absolute right-3 top-[2.25rem] text-foreground/40 pointer-events-none">▼</span>
      </div>

      {/* Sort Filter */}
      <div className="relative flex-1 sm:max-w-xs">
        <label htmlFor="sort-select" className="block text-sm font-medium mb-2 text-foreground/70">Sort By</label>
        <select
          value={sortBy}
          id="sort-select"
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-card border border-border focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer transition-all"
        >
          {SORT_OPTIONS.map((sort) => (
            <option key={sort.id} value={sort.id}>
              {sort.name}
            </option>
          ))}
        </select>
        <span className="absolute right-3 top-[2.25rem] text-foreground/40 pointer-events-none">▼</span>
      </div>
    </div>
  )
}
