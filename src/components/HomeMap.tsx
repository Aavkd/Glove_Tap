import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MapPin, Filter, Plus, Home, Compass, Calendar, MessageSquare, User, Shield } from 'lucide-react';

interface HomeMapProps {
  onNavigate: (screen: string, data?: any) => void;
}

const gyms = [
  { id: 1, name: 'Iron Temple Boxing', lat: 40.7589, lng: -73.9851, disciplines: ['Boxing'], verified: true },
  { id: 2, name: 'Elite MMA Academy', lat: 40.7614, lng: -73.9776, disciplines: ['MMA', 'Grappling'], verified: true },
  { id: 3, name: 'Strike Zone', lat: 40.7549, lng: -73.9840, disciplines: ['Kickboxing'], verified: true },
  { id: 4, name: 'Champion\'s Corner', lat: 40.7575, lng: -73.9900, disciplines: ['Boxing', 'MMA'], verified: true },
  { id: 5, name: 'Warriors Gym', lat: 40.7625, lng: -73.9810, disciplines: ['Boxing'], verified: true },
];

export default function HomeMap({ onNavigate }: HomeMapProps) {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const handleGymClick = (gym: any) => {
    onNavigate('gym-detail', { gym });
  };

  const handleNavigation = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'discover') {
      onNavigate('progress');
    } else if (tab === 'sessions') {
      onNavigate('active-session');
    } else if (tab === 'messages') {
      onNavigate('messages');
    } else if (tab === 'profile') {
      onNavigate('profile');
    }
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 bg-white border-b border-neutral-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-neutral-900">Find Sparring</h1>
            <p className="text-sm text-neutral-500">New York, NY</p>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Filter className="w-5 h-5" />
          </Button>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          {['All', 'Boxing', 'Kickboxing', 'MMA', 'Grappling'].map(filter => (
            <Badge
              key={filter}
              variant={selectedFilter === filter.toLowerCase() ? 'default' : 'outline'}
              className={`cursor-pointer whitespace-nowrap ${
                selectedFilter === filter.toLowerCase()
                  ? 'bg-[#9C1A1A] hover:bg-[#7D1515] text-white'
                  : ''
              }`}
              onClick={() => setSelectedFilter(filter.toLowerCase())}
            >
              {filter}
            </Badge>
          ))}
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-gradient-to-br from-neutral-100 to-neutral-200">
        {/* Simulated Map Background */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Gym Pins */}
        {gyms.map((gym, index) => (
          <div
            key={gym.id}
            onClick={() => handleGymClick(gym)}
            className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-110"
            style={{
              left: `${30 + index * 15}%`,
              top: `${25 + index * 12}%`,
            }}
          >
            <div className="relative">
              <div className="w-12 h-12 bg-[#9C1A1A] rounded-full shadow-lg flex items-center justify-center border-4 border-white">
                <MapPin className="w-6 h-6 text-white" fill="white" />
              </div>
              {gym.verified && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center border-2 border-white">
                  <Shield className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Safe Zone Highlight */}
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#9C1A1A]/10 rounded-full blur-2xl pointer-events-none" />

        {/* Gym Cards at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-4 max-h-40 overflow-x-auto">
            <div className="flex gap-3">
              {gyms.slice(0, 3).map(gym => (
                <div
                  key={gym.id}
                  onClick={() => handleGymClick(gym)}
                  className="min-w-[280px] border border-neutral-200 rounded-xl p-3 cursor-pointer hover:border-[#9C1A1A] transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm text-neutral-900">{gym.name}</h3>
                        {gym.verified && (
                          <Shield className="w-4 h-4 text-amber-500" />
                        )}
                      </div>
                      <p className="text-xs text-neutral-500">0.8 mi • Open now</p>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-wrap">
                    {gym.disciplines.map(disc => (
                      <Badge key={disc} variant="secondary" className="text-xs">
                        {disc}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <Button
        onClick={() => onNavigate('sparring-request')}
        className="absolute bottom-28 right-6 w-14 h-14 rounded-full bg-[#9C1A1A] hover:bg-[#7D1515] shadow-xl"
      >
        <Plus className="w-6 h-6" />
      </Button>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-neutral-100 px-2 py-3 safe-area-bottom">
        <div className="flex items-center justify-around">
          {[
            { id: 'home', icon: Home, label: 'Home' },
            { id: 'discover', icon: Compass, label: 'Discover' },
            { id: 'sessions', icon: Calendar, label: 'Sessions' },
            { id: 'messages', icon: MessageSquare, label: 'Messages' },
            { id: 'profile', icon: User, label: 'Profile' },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => handleNavigation(id)}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
                activeTab === id ? 'text-[#9C1A1A]' : 'text-neutral-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
