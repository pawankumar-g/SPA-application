import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Navbar } from "@/components/navbar"
import Home from "./pages/Home"
import Movies from "./pages/Movies"
import MovieDetailPage from "./pages/MovieDetailPage"
import Favorites from "./pages/Favorites"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetailPage />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
