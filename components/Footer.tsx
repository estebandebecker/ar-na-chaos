import Link from 'next/link';
import { Swords, Twitter, Youtube, MessageCircle, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-purple-500/30 mt-20">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
                <Swords className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Arena Chaos
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Le jeu de combat multijoueur ultime sur Roblox. Rejoignez des milliers de joueurs dans des batailles épiques !
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/evenements" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Événements
                </Link>
              </li>
              <li>
                <Link href="/actualites" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Actualités
                </Link>
              </li>
              <li>
                <Link href="/galerie" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Galerie
                </Link>
              </li>
              <li>
                <Link href="/communaute" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Communauté
                </Link>
              </li>
            </ul>
          </div>

          {/* Ressources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Ressources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Guide du Débutant
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Règles du Jeu
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                  Conditions d&apos;utilisation
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Rejoignez-nous</h3>
            <p className="text-gray-400 text-sm mb-4">
              Suivez-nous sur les réseaux sociaux pour ne rien manquer !
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 rounded-lg transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 rounded-lg transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 rounded-lg transition-colors"
                aria-label="Discord"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 rounded-lg transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-500/30 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2025 Arena Chaos. Tous droits réservés. Jeu créé sur Roblox.
          </p>
        </div>
      </div>
    </footer>
  );
}
