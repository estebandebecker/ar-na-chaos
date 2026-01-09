'use client';

import { useState } from 'react';
import { Image as ImageIcon, Filter, User } from 'lucide-react';
import { galleryItems } from '@/lib/data';

export default function GalleryPage() {
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const categories = Array.from(new Set(galleryItems.map(item => item.category)));
  
  const filteredItems = categoryFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === categoryFilter);

  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Galerie
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Découvrez les meilleurs moments, créations et art de la communauté Arena Chaos
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg font-semibold">Catégories</h2>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategoryFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  categoryFilter === 'all'
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                Toutes
              </button>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setCategoryFilter(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    categoryFilter === category
                      ? 'bg-purple-600 text-white'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6 text-gray-400">
          {filteredItems.length} image{filteredItems.length > 1 ? 's' : ''} trouvée{filteredItems.length > 1 ? 's' : ''}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Image */}
              <div className="relative aspect-video bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center overflow-hidden">
                <ImageIcon className="w-20 h-20 text-purple-400/50" />
                
                {/* Type Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                  {item.type === 'image' ? 'Image' : 'Vidéo'}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors">
                    Voir en grand
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="mb-2">
                  <span className="inline-block px-2 py-1 bg-purple-500/20 text-purple-400 text-xs font-medium rounded-full">
                    {item.category}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold mb-2 group-hover:text-purple-400 transition-colors">
                  {item.title}
                </h3>
                
                {item.description && (
                  <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                    {item.description}
                  </p>
                )}
                
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <User className="w-4 h-4" />
                  <span>{item.author}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No results */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <ImageIcon className="w-20 h-20 mx-auto mb-4 text-gray-600" />
            <h3 className="text-2xl font-bold mb-2 text-gray-400">Aucune image trouvée</h3>
            <p className="text-gray-500">Essayez de modifier vos filtres</p>
          </div>
        )}

        {/* Upload CTA */}
        <div className="mt-16 bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Partagez vos Créations</h2>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Vous avez capturé un moment épique ou créé une œuvre d&apos;art inspirée par Arena Chaos ? 
            Partagez-la avec la communauté !
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-lg transition-all duration-300 hover:scale-105">
            Soumettre une Création
          </button>
        </div>
      </div>
    </div>
  );
}
