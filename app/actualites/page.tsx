import Link from 'next/link';
import { Newspaper, Eye, Calendar } from 'lucide-react';
import { newsArticles } from '@/lib/data';

export default function NewsPage() {
  const popularArticles = [...newsArticles]
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);

  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Actualités
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Restez informé des dernières mises à jour, événements et annonces d&apos;Arena Chaos
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {newsArticles.map((article, index) => (
                <Link
                  key={article.id}
                  href={`/actualites/${article.slug}`}
                  className="group block bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:scale-[1.02]"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="md:flex">
                    {/* Image */}
                    <div className="md:w-72 h-64 md:h-auto bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center flex-shrink-0">
                      <Newspaper className="w-24 h-24 text-purple-400/50" />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col justify-between flex-1">
                      <div>
                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {article.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-purple-500/20 text-purple-400 text-xs font-medium rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Title */}
                        <h2 className="text-2xl font-bold mb-3 group-hover:text-purple-400 transition-colors">
                          {article.title}
                        </h2>

                        {/* Excerpt */}
                        <p className="text-gray-400 mb-4 line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>

                      {/* Meta */}
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-4">
                          <span className="font-medium">{article.author}</span>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(article.date).toLocaleDateString('fr-FR', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric'
                            })}</span>
                          </div>
                        </div>
                        {article.views && (
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            <span>{article.views.toLocaleString()} vues</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Popular Articles */}
              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-purple-400" />
                  Articles Populaires
                </h3>
                <div className="space-y-4">
                  {popularArticles.map((article, index) => (
                    <Link
                      key={article.id}
                      href={`/actualites/${article.slug}`}
                      className="block group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm mb-1 group-hover:text-purple-400 transition-colors line-clamp-2">
                            {article.title}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Eye className="w-3 h-3" />
                            <span>{article.views?.toLocaleString()} vues</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Tags Cloud */}
              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {Array.from(new Set(newsArticles.flatMap(a => a.tags))).map(tag => (
                    <button
                      key={tag}
                      className="px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 text-sm rounded-full transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold mb-3">Rejoignez la Communauté</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Suivez-nous sur Discord pour ne rien manquer !
                </p>
                <a
                  href="#"
                  className="block w-full px-4 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-lg transition-all duration-300"
                >
                  Rejoindre Discord
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
