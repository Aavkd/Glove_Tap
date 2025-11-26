import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Switch } from './ui/switch';
import { ChevronLeft, Settings, Award, TrendingUp, Calendar, Shield, ChevronRight } from 'lucide-react';

interface ProfileProps {
  onNavigate: (screen: string) => void;
}

const badges = [
  { id: 1, name: 'Safe Sparrer', icon: '🛡️', earned: true },
  { id: 2, name: 'Consistent', icon: '📅', earned: true },
  { id: 3, name: 'Mentor', icon: '🥋', earned: true },
  { id: 4, name: '100 Sessions', icon: '💯', earned: false },
];

const recentSessions = [
  { id: 1, partner: 'Alex Martinez', gym: 'Iron Temple', date: 'Oct 28, 2025', discipline: 'Boxing' },
  { id: 2, partner: 'Sarah Chen', gym: 'Elite MMA', date: 'Oct 25, 2025', discipline: 'MMA' },
  { id: 3, partner: 'Jordan Lee', gym: 'Strike Zone', date: 'Oct 22, 2025', discipline: 'Boxing' },
];

export default function Profile({ onNavigate }: ProfileProps) {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-neutral-100">
        <div className="flex items-center justify-between">
          <Button
            onClick={() => onNavigate('home')}
            variant="ghost"
            size="icon"
            className="rounded-full"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <h2 className="text-neutral-900">Profile</h2>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* User Info */}
        <div className="p-6 text-center border-b border-neutral-100">
          <Avatar className="h-24 w-24 mx-auto mb-4">
            <AvatarFallback className="bg-[#9C1A1A] text-white text-2xl">
              JD
            </AvatarFallback>
          </Avatar>
          <h3 className="text-neutral-900 mb-1">Jordan Davis</h3>
          <p className="text-sm text-neutral-500 mb-3">Intermediate • Boxing</p>
          <div className="flex justify-center gap-4 text-sm">
            <div>
              <span className="text-neutral-500">Weight:</span>{' '}
              <span className="text-neutral-900">165 lbs</span>
            </div>
            <div>
              <span className="text-neutral-500">Height:</span>{' '}
              <span className="text-neutral-900">5'10"</span>
            </div>
            <div>
              <span className="text-neutral-500">Age:</span>{' '}
              <span className="text-neutral-900">28</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="p-6 border-b border-neutral-100">
          <h4 className="text-sm text-neutral-900 mb-4">Statistics</h4>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-neutral-50 rounded-xl">
              <TrendingUp className="w-5 h-5 text-[#9C1A1A] mx-auto mb-2" />
              <p className="text-2xl text-neutral-900 mb-1">247</p>
              <p className="text-xs text-neutral-500">Progress Points</p>
            </div>
            <div className="text-center p-4 bg-neutral-50 rounded-xl">
              <Shield className="w-5 h-5 text-amber-500 mx-auto mb-2" />
              <p className="text-2xl text-neutral-900 mb-1">98%</p>
              <p className="text-xs text-neutral-500">Fair Play</p>
            </div>
            <div className="text-center p-4 bg-neutral-50 rounded-xl">
              <Calendar className="w-5 h-5 text-green-600 mx-auto mb-2" />
              <p className="text-2xl text-neutral-900 mb-1">7</p>
              <p className="text-xs text-neutral-500">Day Streak</p>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="p-6 border-b border-neutral-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm text-neutral-900">Badges</h4>
            <button className="text-xs text-[#9C1A1A]">View All</button>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {badges.map(badge => (
              <div
                key={badge.id}
                className={`text-center p-3 rounded-xl border-2 ${
                  badge.earned
                    ? 'border-amber-200 bg-amber-50'
                    : 'border-neutral-200 bg-neutral-50 opacity-50'
                }`}
              >
                <div className="text-2xl mb-1">{badge.icon}</div>
                <p className="text-xs text-neutral-700">{badge.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Sessions */}
        <div className="p-6 border-b border-neutral-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm text-neutral-900">Recent Sessions</h4>
            <button className="text-xs text-[#9C1A1A]">View All</button>
          </div>
          <div className="space-y-3">
            {recentSessions.map(session => (
              <div
                key={session.id}
                className="flex items-center gap-3 p-3 border border-neutral-200 rounded-xl hover:border-neutral-300 cursor-pointer"
              >
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-neutral-900 text-white text-xs">
                    {session.partner.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-neutral-900 truncate">{session.partner}</p>
                  <p className="text-xs text-neutral-500">{session.gym} • {session.date}</p>
                </div>
                <Badge variant="secondary" className="text-xs">{session.discipline}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div className="p-6">
          <h4 className="text-sm text-neutral-900 mb-4">Settings</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-neutral-200 rounded-xl">
              <div>
                <p className="text-sm text-neutral-900">Ghost Mode</p>
                <p className="text-xs text-neutral-500">Hide from public search</p>
              </div>
              <Switch />
            </div>

            <button className="w-full flex items-center justify-between p-3 border border-neutral-200 rounded-xl hover:border-neutral-300">
              <div className="text-left">
                <p className="text-sm text-neutral-900">Intensity Preferences</p>
                <p className="text-xs text-neutral-500">Light to Medium</p>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </button>

            <button className="w-full flex items-center justify-between p-3 border border-neutral-200 rounded-xl hover:border-neutral-300">
              <div className="text-left">
                <p className="text-sm text-neutral-900">Equipment List</p>
                <p className="text-xs text-neutral-500">Manage your gear</p>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </button>

            <button className="w-full flex items-center justify-between p-3 border border-neutral-200 rounded-xl hover:border-neutral-300">
              <div className="text-left">
                <p className="text-sm text-neutral-900">Blocked Users</p>
                <p className="text-xs text-neutral-500">0 users blocked</p>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </button>

            <button className="w-full flex items-center justify-between p-3 border border-neutral-200 rounded-xl hover:border-neutral-300">
              <div className="text-left">
                <p className="text-sm text-neutral-900">Safety & Privacy</p>
                <p className="text-xs text-neutral-500">Review policies</p>
              </div>
              <ChevronRight className="w-5 h-5 text-neutral-400" />
            </button>
          </div>

          <div className="mt-6">
            <Button variant="outline" className="w-full h-12 rounded-xl text-red-600 border-red-200 hover:bg-red-50">
              Log Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
