'use client';

import { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Filter } from 'lucide-react';
import { events, type EventStatus, type EventType } from '@/lib/data';

export default function EventsPage() {
  const [statusFilter, setStatusFilter] = useState<EventStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<EventType | 'all'>('all');

  const filteredEvents = events.filter(event => {
    if (statusFilter !== 'all' && event.status !== statusFilter) return false;
    if (typeFilter !== 'all' && event.type !== typeFilter) return false;
    return true;
  });

  const getStatusBadge = (status: EventStatus) => {
    const styles = {
      upcoming: 'bg-blue-500/20 text-blue-400 border-blue-500/50',
      ongoing: 'bg-green-500/20 text-green-400 border-green-500/50',
      finished: 'bg-gray-500/20 text-gray-400 border-gray-500/50',
    };
    const labels = {
      upcoming: 'À venir',
      ongoing: 'En cours',
      finished: 'Terminé',
    };
    return { style: styles[status], label: labels[status] };
  };

  const getTypeLabel = (type: EventType) => {
    const labels = {
      tournament: 'Tournoi',
      'special-battle': 'Bataille Spéciale',
      community: 'Communauté',
      seasonal: 'Saisonnier',
    };
    return labels[type];
  };

  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Événements
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Découvrez tous les tournois, batailles spéciales et événements communautaires d&apos;Arena Chaos
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12">
          <div className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg font-semibold">Filtres</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Status Filter */}
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Statut</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setStatusFilter('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      statusFilter === 'all'
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Tous
                  </button>
                  <button
                    onClick={() => setStatusFilter('upcoming')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      statusFilter === 'upcoming'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    À venir
                  </button>
                  <button
                    onClick={() => setStatusFilter('ongoing')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      statusFilter === 'ongoing'
                        ? 'bg-green-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    En cours
                  </button>
                  <button
                    onClick={() => setStatusFilter('finished')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      statusFilter === 'finished'
                        ? 'bg-gray-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Terminés
                  </button>
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Type</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setTypeFilter('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      typeFilter === 'all'
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Tous
                  </button>
                  <button
                    onClick={() => setTypeFilter('tournament')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      typeFilter === 'tournament'
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Tournois
                  </button>
                  <button
                    onClick={() => setTypeFilter('special-battle')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      typeFilter === 'special-battle'
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Batailles
                  </button>
                  <button
                    onClick={() => setTypeFilter('community')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      typeFilter === 'community'
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Communauté
                  </button>
                  <button
                    onClick={() => setTypeFilter('seasonal')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      typeFilter === 'seasonal'
                        ? 'bg-purple-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    Saisonniers
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6 text-gray-400">
          {filteredEvents.length} événement{filteredEvents.length > 1 ? 's' : ''} trouvé{filteredEvents.length > 1 ? 's' : ''}
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredEvents.map((event, index) => {
            const statusBadge = getStatusBadge(event.status);
            
            return (
              <div
                key={event.id}
                className="group bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Image/Icon */}
                <div className="relative h-52 bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
                  <Calendar className="w-24 h-24 text-purple-400/50" />
                  
                  {/* Status Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold border ${statusBadge.style}`}>
                    {statusBadge.label}
                  </div>
                  
                  {/* Type Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-purple-500 text-white text-xs font-semibold rounded-full">
                    {getTypeLabel(event.type)}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">
                    {event.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                    {event.description}
                  </p>

                  {/* Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4 flex-shrink-0" />
                      <span>{new Date(event.date).toLocaleDateString('fr-FR', { 
                        day: 'numeric', 
                        month: 'long', 
                        year: 'numeric' 
                      })}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4 flex-shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  {/* Participants Progress */}
                  {event.participants && event.maxParticipants && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          <span>Participants</span>
                        </div>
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

                  {/* Action Button */}
                  {event.status === 'upcoming' && (
                    <button className="w-full px-4 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-lg transition-all duration-300">
                      Participer
                    </button>
                  )}
                  {event.status === 'ongoing' && (
                    <button className="w-full px-4 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-semibold rounded-lg transition-all duration-300">
                      Rejoindre Maintenant
                    </button>
                  )}
                  {event.status === 'finished' && (
                    <button className="w-full px-4 py-2.5 bg-white/5 text-gray-400 font-semibold rounded-lg cursor-not-allowed">
                      Événement Terminé
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* No results */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-20">
            <Calendar className="w-20 h-20 mx-auto mb-4 text-gray-600" />
            <h3 className="text-2xl font-bold mb-2 text-gray-400">Aucun événement trouvé</h3>
            <p className="text-gray-500">Essayez de modifier vos filtres</p>
          </div>
        )}
      </div>
    </div>
  );
}
