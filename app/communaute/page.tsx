import { Trophy, Users, TrendingUp, Award, Medal, Crown } from 'lucide-react';
import { topPlayers, serverStats } from '@/lib/data';

export default function CommunityPage() {
  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Communauté
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Découvrez les meilleurs joueurs et les statistiques de la communauté Arena Chaos
          </p>
        </div>

        {/* Server Stats */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Statistiques du Serveur</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
              <Users className="w-12 h-12 mx-auto mb-3 text-purple-400" />
              <div className="text-4xl font-bold text-white mb-2">{serverStats.activePlayers.toLocaleString()}</div>
              <div className="text-sm text-gray-400">Joueurs Actifs</div>
            </div>
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
              <Trophy className="w-12 h-12 mx-auto mb-3 text-pink-400" />
              <div className="text-4xl font-bold text-white mb-2">{serverStats.totalMatches.toLocaleString()}</div>
              <div className="text-sm text-gray-400">Matchs Joués</div>
            </div>
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
              <Users className="w-12 h-12 mx-auto mb-3 text-purple-400" />
              <div className="text-4xl font-bold text-white mb-2">{serverStats.totalPlayers.toLocaleString()}</div>
              <div className="text-sm text-gray-400">Joueurs Inscrits</div>
            </div>
            <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
              <TrendingUp className="w-12 h-12 mx-auto mb-3 text-pink-400" />
              <div className="text-4xl font-bold text-white mb-2">{serverStats.dailyActive.toLocaleString()}</div>
              <div className="text-sm text-gray-400">Actifs Aujourd&apos;hui</div>
            </div>
          </div>
        </div>

        {/* Top Players */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Classement des Joueurs</h2>
            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg transition-colors">
              Voir le Classement Complet
            </button>
          </div>

          {/* Top 3 Podium */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {topPlayers.slice(0, 3).map((player, index) => {
              const icons = [
                { icon: Crown, color: 'text-yellow-400', bg: 'from-yellow-600/20 to-yellow-600/5' },
                { icon: Medal, color: 'text-gray-400', bg: 'from-gray-600/20 to-gray-600/5' },
                { icon: Award, color: 'text-orange-400', bg: 'from-orange-600/20 to-orange-600/5' },
              ];
              const { icon: Icon, color, bg } = icons[index];
              
              return (
                <div
                  key={player.id}
                  className={`bg-gradient-to-br ${bg} backdrop-blur-sm border ${
                    index === 0 ? 'border-yellow-500/50 md:scale-110 md:-translate-y-4' : 
                    index === 1 ? 'border-gray-500/50' : 
                    'border-orange-500/50'
                  } rounded-xl p-6 text-center transition-all duration-300 hover:scale-105`}
                >
                  <Icon className={`w-16 h-16 mx-auto mb-4 ${color}`} />
                  <div className="text-4xl font-bold mb-2">#{player.rank}</div>
                  <h3 className="text-2xl font-bold mb-4">{player.name}</h3>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Victoires</span>
                      <span className="font-bold">{player.wins.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Matchs</span>
                      <span className="font-bold">{player.matches.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Taux de victoire</span>
                      <span className="font-bold text-green-400">
                        {((player.wins / player.matches) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Niveau</span>
                      <span className="font-bold text-purple-400">{player.level}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Rest of Top 10 */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-purple-500/10 border-b border-purple-500/20">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Rang</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Joueur</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Niveau</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Victoires</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Matchs</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Taux de victoire</th>
                  </tr>
                </thead>
                <tbody>
                  {topPlayers.slice(3).map((player, index) => (
                    <tr
                      key={player.id}
                      className="border-b border-purple-500/10 hover:bg-purple-500/5 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center font-bold">
                            {player.rank}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold">{player.name}</div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-sm font-semibold rounded-full">
                          {player.level}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-semibold">{player.wins.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right text-gray-400">{player.matches.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-green-400 font-semibold">
                          {((player.wins / player.matches) * 100).toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Community Features */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Discord */}
          <div className="bg-gradient-to-br from-purple-600/20 to-purple-600/5 border border-purple-500/30 rounded-xl p-8 text-center">
            <Users className="w-16 h-16 mx-auto mb-4 text-purple-400" />
            <h3 className="text-2xl font-bold mb-3">Rejoignez Discord</h3>
            <p className="text-gray-400 mb-6">
              Connectez-vous avec plus de 50,000 joueurs, participez aux discussions et ne manquez aucune actualité !
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105">
              Rejoindre le Discord
            </button>
          </div>

          {/* Forum */}
          <div className="bg-gradient-to-br from-pink-600/20 to-pink-600/5 border border-pink-500/30 rounded-xl p-8 text-center">
            <Trophy className="w-16 h-16 mx-auto mb-4 text-pink-400" />
            <h3 className="text-2xl font-bold mb-3">Forum de la Communauté</h3>
            <p className="text-gray-400 mb-6">
              Partagez vos stratégies, trouvez des coéquipiers et participez aux discussions sur le forum officiel.
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105">
              Visiter le Forum
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-12 text-center">
          <h2 className="text-4xl font-bold mb-4">Devenez une Légende</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Grimpez dans le classement et prouvez que vous êtes le meilleur joueur d&apos;Arena Chaos !
          </p>
          <a
            href="https://www.roblox.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-lg rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50"
          >
            Commencer à Jouer
          </a>
        </div>
      </div>
    </div>
  );
}
