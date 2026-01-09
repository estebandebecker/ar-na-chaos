import Link from 'next/link';
import { Calendar, Newspaper, Users, Trophy, TrendingUp, Zap, Target, Shield } from 'lucide-react';
import { events, newsArticles, serverStats } from '@/lib/data';

export default function Home() {
  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 3);
  const latestNews = newsArticles.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-black to-pink-900/50">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>
        </div>
        
        {/* Animated glow effects */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl lg:text-7xl font-black mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Arena Chaos
            </span>
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '0.2s' }}>
            Le jeu de combat multijoueur ultime sur Roblox. Rejoignez des milliers de joueurs dans des batailles épiques !
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: '0.4s' }}>
            <a
              href="https://www.roblox.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-lg rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
            >
              Jouer Maintenant
            </a>
            <Link
              href="/evenements"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-lg rounded-lg border-2 border-purple-500/50 hover:border-purple-400 transition-all duration-300"
            >
              Voir les Événements
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-purple-900/20 to-transparent">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105">
              <Users className="w-10 h-10 mx-auto mb-3 text-purple-400" />
              <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{serverStats.activePlayers.toLocaleString()}</div>
              <div className="text-sm text-gray-400">Joueurs Actifs</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105">
              <Trophy className="w-10 h-10 mx-auto mb-3 text-pink-400" />
              <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{serverStats.totalMatches.toLocaleString()}</div>
              <div className="text-sm text-gray-400">Matchs Joués</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105">
              <Target className="w-10 h-10 mx-auto mb-3 text-purple-400" />
              <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{serverStats.totalPlayers.toLocaleString()}</div>
              <div className="text-sm text-gray-400">Joueurs Inscrits</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105">
              <TrendingUp className="w-10 h-10 mx-auto mb-3 text-pink-400" />
              <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{serverStats.dailyActive.toLocaleString()}</div>
              <div className="text-sm text-gray-400">Actifs Aujourd&apos;hui</div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-3">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Événements à Venir
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Ne manquez pas les prochains tournois et événements spéciaux</p>
            </div>
            <Link
              href="/evenements"
              className="hidden md:flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
            >
              Voir tous <Calendar className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {upcomingEvents.map((event, index) => (
              <div
                key={event.id}
                className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
                  <Calendar className="w-20 h-20 text-purple-400/50" />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-purple-500 text-white text-xs font-semibold rounded-full">
                    {event.type === 'tournament' ? 'Tournoi' : 
                     event.type === 'special-battle' ? 'Bataille Spéciale' :
                     event.type === 'community' ? 'Communauté' : 'Saisonnier'}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{event.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{event.description}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(event.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })} à {event.time}</span>
                  </div>
                  {event.participants && event.maxParticipants && (
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>Participants</span>
                        <span>{event.participants} / {event.maxParticipants}</span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(event.participants / event.maxParticipants) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/evenements"
              className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
            >
              Voir tous les événements <Calendar className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-20 bg-gradient-to-b from-purple-900/10 to-transparent">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-3">
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Dernières Actualités
                </span>
              </h2>
              <p className="text-gray-400 text-lg">Restez informé des dernières mises à jour et annonces</p>
            </div>
            <Link
              href="/actualites"
              className="hidden md:flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
            >
              Voir toutes <Newspaper className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {latestNews.map((article, index) => (
              <Link
                key={article.id}
                href={`/actualites/${article.slug}`}
                className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
                  <Newspaper className="w-20 h-20 text-purple-400/50" />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {article.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors line-clamp-2">{article.title}</h3>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{article.author}</span>
                    <span>{new Date(article.date).toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/actualites"
              className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
            >
              Voir toutes les actualités <Newspaper className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-3">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Pourquoi Arena Chaos ?
              </span>
            </h2>
            <p className="text-gray-400 text-lg">L&apos;expérience de combat ultime sur Roblox</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Action Intense</h3>
              <p className="text-gray-400 text-sm">Des combats rapides et dynamiques qui vous tiendront en haleine</p>
            </div>

            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Compétitions</h3>
              <p className="text-gray-400 text-sm">Participez à des tournois et gagnez des récompenses exclusives</p>
            </div>

            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Communauté Active</h3>
              <p className="text-gray-400 text-sm">Rejoignez des milliers de joueurs passionnés du monde entier</p>
            </div>

            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Mises à Jour</h3>
              <p className="text-gray-400 text-sm">Nouveau contenu régulièrement ajouté pour encore plus de fun</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
        <div className="absolute top-10 left-10 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Prêt à Rejoindre la Bataille ?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers de joueurs dans Arena Chaos et devenez une légende !
          </p>
          <a
            href="https://www.roblox.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-xl rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50"
          >
            Commencer à Jouer
          </a>
        </div>
      </section>
    </div>
  );
}
