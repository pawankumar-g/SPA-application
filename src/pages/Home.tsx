import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Search, Star, Heart, Film, TrendingUp, Sparkles } from "lucide-react"
const features = [
  {
    icon: Search,
    title: "Smart Search",
    desc: "Find movies instantly with our powerful search tools",
    color: "text-indigo-600 dark:text-indigo-400",
  },
  {
    icon: Star,
    title: "Detailed Info",
    desc: "See ratings, reviews, and rich details for every title",
    color: "text-indigo-600 dark:text-indigo-400",
  },
  {
    icon: Heart,
    title: "Save Favorites",
    desc: "Build your personal collection to revisit anytime",
    color: "text-indigo-600 dark:text-indigo-400",
  },
]
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/50">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
              Welcome to MovieHub
            </span>
          </div>

          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
              <span className="block text-slate-900 dark:text-white">Discover Your Next</span>
              <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Favorite Movie
              </span>
            </h1>

            <p className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
              Explore thousands of movies, search by title, filter by genre, and save your favorites. 
              Experience cinema like never before with our beautiful and intuitive interface.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Link to="/movies">
              <Button size="lg" className="gap-2 px-8 py-6 text-base font-semibold">
                <Film className="w-5 h-5" />
                Start Exploring
              </Button>
            </Link>
            <Link to="/movies">
              <Button 
                size="lg" 
                variant="outline" 
                className="gap-2 px-8 py-6 text-base font-semibold"
              >
                <TrendingUp className="w-5 h-5" />
                Browse Movies
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group p-8 rounded-2xl bg-card border-2 border-border hover:border-indigo-500 dark:hover:border-indigo-400 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 dark:hover:shadow-indigo-400/10"
              >
                <div className={`inline-flex p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 mb-6 ${feature.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{feature.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative overflow-hidden p-12 md:p-16 rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 dark:from-indigo-700 dark:via-purple-700 dark:to-indigo-800 border-2 border-indigo-500/20 dark:border-indigo-400/20">
          <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
          <div className="relative z-10 text-center space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Ready to discover amazing movies?
            </h2>
            <p className="text-lg text-indigo-100 max-w-2xl mx-auto">
              Jump into our collection and find your next binge-watch favorite. 
              Start exploring now and build your personal movie library.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link to="/movies">
                <Button 
                  size="lg" 
                  variant="outline" 
                   className="gap-2 border-2 border-white/90 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-indigo-700 dark:border-white/90 dark:bg-white/10 dark:text-white dark:hover:bg-white dark:hover:text-indigo-700 px-8 py-6 text-base font-semibold shadow-lg shadow-white/10 hover:shadow-white/20 transition-all"
                
                  // className="gap-2 bg-white text-indigo-700 hover:bg-indigo-50 dark:bg-white dark:text-indigo-700 dark:hover:bg-indigo-50 px-8 py-6 text-base font-bold shadow-xl shadow-black/20 hover:shadow-black/30 hover:scale-105 transition-all"
                >
                  Browse All Movies
                </Button>
              </Link>
              <Link to="/favorites">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="gap-2 border-2 border-white/90 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-indigo-700 dark:border-white/90 dark:bg-white/10 dark:text-white dark:hover:bg-white dark:hover:text-indigo-700 px-8 py-6 text-base font-semibold shadow-lg shadow-white/10 hover:shadow-white/20 transition-all"
                >
                  <Heart className="w-5 h-5" />
                  View Favorites
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
