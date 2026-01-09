import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, User, Eye, ArrowLeft, ArrowRight } from 'lucide-react';
import { newsArticles } from '@/lib/data';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = newsArticles.find(a => a.slug === slug);

  if (!article) {
    notFound();
  }

  const currentIndex = newsArticles.findIndex(a => a.id === article.id);
  const previousArticle = currentIndex > 0 ? newsArticles[currentIndex - 1] : null;
  const nextArticle = currentIndex < newsArticles.length - 1 ? newsArticles[currentIndex + 1] : null;

  const relatedArticles = newsArticles
    .filter(a => a.id !== article.id && a.tags.some(tag => article.tags.includes(tag)))
    .slice(0, 3);

  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link
          href="/actualites"
          className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux actualités
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <article className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {article.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-purple-500/20 text-purple-400 text-sm font-medium rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                {article.title}
              </h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span className="font-medium">{article.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(article.date).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}</span>
                </div>
                {article.views && (
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    <span>{article.views.toLocaleString()} vues</span>
                  </div>
                )}
              </div>
            </div>

            {/* Featured Image */}
            <div className="w-full h-96 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-xl mb-8 flex items-center justify-center">
              <Calendar className="w-32 h-32 text-purple-400/50" />
            </div>

            {/* Content */}
            <div className="prose prose-invert prose-purple max-w-none">
              <div className="text-lg text-gray-300 leading-relaxed whitespace-pre-wrap">
                {article.content}
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-12 pt-8 border-t border-purple-500/20">
              <div className="grid md:grid-cols-2 gap-6">
                {previousArticle && (
                  <Link
                    href={`/actualites/${previousArticle.slug}`}
                    className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300"
                  >
                    <div className="flex items-center gap-2 text-sm text-purple-400 mb-2">
                      <ArrowLeft className="w-4 h-4" />
                      <span>Article précédent</span>
                    </div>
                    <h3 className="font-semibold group-hover:text-purple-400 transition-colors line-clamp-2">
                      {previousArticle.title}
                    </h3>
                  </Link>
                )}
                {nextArticle && (
                  <Link
                    href={`/actualites/${nextArticle.slug}`}
                    className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300 md:text-right"
                  >
                    <div className="flex items-center justify-end gap-2 text-sm text-purple-400 mb-2">
                      <span>Article suivant</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                    <h3 className="font-semibold group-hover:text-purple-400 transition-colors line-clamp-2">
                      {nextArticle.title}
                    </h3>
                  </Link>
                )}
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Related Articles */}
              {relatedArticles.length > 0 && (
                <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
                  <h3 className="text-xl font-bold mb-4">Articles Similaires</h3>
                  <div className="space-y-4">
                    {relatedArticles.map(related => (
                      <Link
                        key={related.id}
                        href={`/actualites/${related.slug}`}
                        className="block group"
                      >
                        <div className="bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-lg p-4 hover:from-purple-600/20 hover:to-pink-600/20 transition-all">
                          <h4 className="font-semibold text-sm mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">
                            {related.title}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(related.date).toLocaleDateString('fr-FR')}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Share */}
              <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">Partager</h3>
                <div className="flex flex-col gap-2">
                  <button className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors">
                    Twitter
                  </button>
                  <button className="w-full px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg transition-colors">
                    Discord
                  </button>
                  <button className="w-full px-4 py-2.5 bg-gray-600 hover:bg-gray-500 text-white font-semibold rounded-lg transition-colors">
                    Copier le lien
                  </button>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-6 text-center">
                <h3 className="text-xl font-bold mb-3">Jouez Maintenant</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Découvrez Arena Chaos sur Roblox !
                </p>
                <a
                  href="https://www.roblox.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-4 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-lg transition-all duration-300"
                >
                  Rejoindre le Jeu
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
