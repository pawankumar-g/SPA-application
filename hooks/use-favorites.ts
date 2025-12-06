import { useState, useEffect } from "react"

interface Favorite {
  id: number
  title: string
  poster_path: string | null
  vote_average: number
  release_date: string
}

const STORAGE_KEY = "movie_favorites"

export function useFavorites() {
  const [favorites, setFavorites] = useState<Favorite[]>(() => {
    // This initializer function runs only on the client, once.
    // It prevents hydration mismatches by loading the state before the first render.
    if (typeof window === "undefined") {
      return []
    }
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error("Failed to load favorites from localStorage:", error)
      return []
    }
  })

  // Save favorites to localStorage whenever the favorites state changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
    } catch (error) {
      console.error("Failed to save favorites to localStorage:", error)
    }
  }, [favorites])

  const isFavorite = (movieId: number) => {
    return favorites.some((fav) => fav.id === movieId)
  }

  const toggleFavorite = (movie: Favorite) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === movie.id)
      if (exists) {
        return prev.filter((fav) => fav.id !== movie.id)
      } else {
        return [...prev, movie]
      }
    })
  }

  return {
    favorites,
    isFavorite,
    toggleFavorite,
  }
}
