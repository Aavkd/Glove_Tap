import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { MapPin, Clock, Shield, Star, ChevronLeft, Phone, Navigation } from 'lucide-react';

interface GymDetailProps {
  gym: any;
  onNavigate: (screen: string) => void;
}

const coaches = [
  { id: 1, name: 'Mike Torres', specialty: 'Boxing', rating: 4.9, sessions: 234 },
  { id: 2, name: 'Sarah Chen', specialty: 'MMA', rating: 5.0, sessions: 189 },
  { id: 3, name: 'James Rivera', specialty: 'Kickboxing', rating: 4.8, sessions: 156 },
];

export default function GymDetail({ gym, onNavigate }: GymDetailProps) {
  return (
    <div className="h-full bg-white flex flex-col overflow-hidden">
      {/* Header with Back Button */}
      <div className="relative">
        {/* Hero Image */}
        <div className="h-48 bg-gradient-to-br from-neutral-800 to-neutral-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full flex items-center justify-center text-neutral-600">
              <div className="grid grid-cols-3 gap-8">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-8 h-8 border-2 border-neutral-700 rounded" />
                ))}
              </div>
            </div>
          </div>
          {/* Verified Badge */}
          <div className="absolute top-4 right-4 bg-white/95 backdrop-blur rounded-full px-3 py-1.5 flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-neutral-900">Verified Safe Zone</span>
          </div>
        </div>

        {/* Back Button */}
        <Button
          onClick={() => onNavigate('home')}
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 bg-white/95 backdrop-blur rounded-full hover:bg-white"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Gym Info */}
          <div>
            <h1 className="text-neutral-900 mb-2">{gym?.name || 'Iron Temple Boxing'}</h1>
            <div className="flex items-center gap-4 text-sm text-neutral-500 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>4.9</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>0.8 mi away</span>
              </div>
            </div>

            <div className="flex gap-2 mb-4">
              {['Boxing', 'MMA', 'Kickboxing'].map(disc => (
                <Badge key={disc} variant="secondary" className="text-xs">
                  {disc}
                </Badge>
              ))}
            </div>

            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-neutral-500" />
              <span className="text-neutral-700">Mon-Fri: 6am-10pm • Sat-Sun: 8am-8pm</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 rounded-xl">
              <Phone className="w-4 h-4 mr-2" />
              Call
            </Button>
            <Button variant="outline" className="flex-1 rounded-xl">
              <Navigation className="w-4 h-4 mr-2" />
              Directions
            </Button>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm text-neutral-900 mb-2">About</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Premier boxing and combat sports facility with Olympic-standard equipment. 
              Certified coaches and medical staff on-site. Focus on technical development 
              and safe sparring practices.
            </p>
          </div>

          {/* Coaches */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm text-neutral-900">Available Coaches</h3>
              <button className="text-xs text-[#9C1A1A]">View All</button>
            </div>
            <div className="space-y-3">
              {coaches.map(coach => (
                <div
                  key={coach.id}
                  className="flex items-center gap-3 p-3 border border-neutral-200 rounded-xl hover:border-neutral-300 cursor-pointer"
                >
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-neutral-900 text-white">
                      {coach.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm text-neutral-900 mb-0.5">{coach.name}</p>
                    <p className="text-xs text-neutral-500">{coach.specialty} • {coach.sessions} sessions</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span className="text-sm text-neutral-700">{coach.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Safety Features */}
          <div>
            <h3 className="text-sm text-neutral-900 mb-3">Safety Features</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                '24/7 Security',
                'Medical Staff',
                'Insurance Required',
                'Equipment Sanitized',
                'Video Monitoring',
                'Emergency Protocols',
              ].map(feature => (
                <div key={feature} className="flex items-center gap-2 text-xs text-neutral-600 bg-neutral-50 rounded-lg p-2.5">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Map Preview */}
          <div>
            <h3 className="text-sm text-neutral-900 mb-2">Location</h3>
            <div className="h-32 bg-gradient-to-br from-neutral-100 to-neutral-200 rounded-xl relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-[#9C1A1A]" />
              </div>
            </div>
            <p className="text-xs text-neutral-500 mt-2">123 Fight Street, New York, NY 10001</p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="p-4 border-t border-neutral-100 bg-white">
        <Button
          onClick={() => onNavigate('sparring-request')}
          className="w-full h-12 bg-[#9C1A1A] hover:bg-[#7D1515] text-white rounded-xl"
        >
          Book Sparring Slot
        </Button>
      </div>
    </div>
  );
}
