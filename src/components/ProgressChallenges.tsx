import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ChevronLeft, TrendingUp, Award, Target, Calendar, Users, Trophy } from 'lucide-react';

interface ProgressChallengesProps {
  onNavigate: (screen: string) => void;
}

const weeklyStats = [
  { day: 'Mon', sessions: 1, height: 60 },
  { day: 'Tue', sessions: 0, height: 0 },
  { day: 'Wed', sessions: 2, height: 100 },
  { day: 'Thu', sessions: 1, height: 60 },
  { day: 'Fri', sessions: 1, height: 60 },
  { day: 'Sat', sessions: 2, height: 100 },
  { day: 'Sun', sessions: 0, height: 0 },
];

const challenges = [
  {
    id: 1,
    title: '7-Day Consistency',
    description: 'Train at least once per day for 7 days',
    progress: 5,
    total: 7,
    reward: '+50 Points',
    icon: Calendar,
    color: 'text-green-600',
  },
  {
    id: 2,
    title: 'Jab Master',
    description: 'Complete 3 jab-focused sessions',
    progress: 2,
    total: 3,
    reward: 'Jab Master Badge',
    icon: Target,
    color: 'text-[#9C1A1A]',
  },
  {
    id: 3,
    title: 'Community Builder',
    description: 'Spar with 10 different partners',
    progress: 7,
    total: 10,
    reward: '+100 Points',
    icon: Users,
    color: 'text-amber-600',
  },
];

const leaderboard = [
  { rank: 1, name: 'Sarah Chen', points: 1250, badge: '🥇' },
  { rank: 2, name: 'Mike Torres', points: 1180, badge: '🥈' },
  { rank: 3, name: 'Jordan Davis', points: 987, badge: '🥉' },
  { rank: 4, name: 'Alex Martinez', points: 876, badge: '4' },
  { rank: 5, name: 'Chris Johnson', points: 823, badge: '5' },
];

export default function ProgressChallenges({ onNavigate }: ProgressChallengesProps) {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-neutral-100">
        <div className="flex items-center gap-3">
          <Button
            onClick={() => onNavigate('home')}
            variant="ghost"
            size="icon"
            className="rounded-full"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h2 className="text-neutral-900">Progress & Challenges</h2>
            <p className="text-xs text-neutral-500">Track your growth</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Weekly Stats */}
        <div className="p-6 border-b border-neutral-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm text-neutral-900">This Week</h3>
            <Badge className="bg-green-100 text-green-700">
              <TrendingUp className="w-3 h-3 mr-1" />
              7-day streak
            </Badge>
          </div>

          <div className="bg-neutral-50 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-2xl text-neutral-900">7</p>
                <p className="text-xs text-neutral-500">Sessions completed</p>
              </div>
              <div className="text-right">
                <p className="text-2xl text-neutral-900">247</p>
                <p className="text-xs text-neutral-500">Progress Points</p>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="flex items-end justify-between gap-2 h-32">
              {weeklyStats.map((stat, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end gap-2">
                  <div className="w-full relative" style={{ height: '100px' }}>
                    <div
                      className={`absolute bottom-0 w-full rounded-t-md transition-all ${
                        stat.sessions > 0 ? 'bg-[#9C1A1A]' : 'bg-neutral-200'
                      }`}
                      style={{ height: `${stat.height}%` }}
                    />
                  </div>
                  <span className="text-xs text-neutral-500">{stat.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-neutral-50 rounded-lg">
              <p className="text-xl text-neutral-900 mb-1">4.8</p>
              <p className="text-xs text-neutral-500">Avg Rating</p>
            </div>
            <div className="text-center p-3 bg-neutral-50 rounded-lg">
              <p className="text-xl text-neutral-900 mb-1">98%</p>
              <p className="text-xs text-neutral-500">Fair Play</p>
            </div>
            <div className="text-center p-3 bg-neutral-50 rounded-lg">
              <p className="text-xl text-neutral-900 mb-1">12</p>
              <p className="text-xs text-neutral-500">Partners</p>
            </div>
          </div>
        </div>

        {/* Active Challenges */}
        <div className="p-6 border-b border-neutral-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm text-neutral-900">Active Challenges</h3>
            <button className="text-xs text-[#9C1A1A]">View All</button>
          </div>

          <div className="space-y-3">
            {challenges.map(challenge => {
              const Icon = challenge.icon;
              const percentage = (challenge.progress / challenge.total) * 100;
              
              return (
                <div
                  key={challenge.id}
                  className="border border-neutral-200 rounded-xl p-4 hover:border-neutral-300 cursor-pointer"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center ${challenge.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-neutral-900 mb-1">{challenge.title}</p>
                      <p className="text-xs text-neutral-500">{challenge.description}</p>
                    </div>
                    <Badge variant="outline" className="text-xs whitespace-nowrap">
                      {challenge.reward}
                    </Badge>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-neutral-500">
                        {challenge.progress} of {challenge.total}
                      </span>
                      <span className="text-neutral-700">{Math.round(percentage)}%</span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <h3 className="text-sm text-neutral-900">Fair Play Leaderboard</h3>
            </div>
            <button className="text-xs text-[#9C1A1A]">This Month</button>
          </div>

          <div className="space-y-2">
            {leaderboard.map(user => (
              <div
                key={user.rank}
                className={`flex items-center gap-3 p-3 rounded-xl ${
                  user.rank === 3 ? 'bg-[#9C1A1A]/5 border border-[#9C1A1A]/20' : 'bg-neutral-50'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-sm">
                  {user.badge}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-neutral-900">{user.name}</p>
                  {user.rank === 3 && (
                    <p className="text-xs text-neutral-500">You</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm text-neutral-900">{user.points}</p>
                  <p className="text-xs text-neutral-500">points</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs text-neutral-500">
              Rankings based on consistency, fair play, and community engagement
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
