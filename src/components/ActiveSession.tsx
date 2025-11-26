import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { ChevronLeft, MapPin, Clock, Shield, AlertCircle, CheckCircle2, Star } from 'lucide-react';

interface ActiveSessionProps {
  onNavigate: (screen: string) => void;
}

export default function ActiveSession({ onNavigate }: ActiveSessionProps) {
  const [isActive, setIsActive] = useState(false);
  const [currentRound, setCurrentRound] = useState(1);
  const [roundTime, setRoundTime] = useState(180); // 3 minutes in seconds
  const [showFeedback, setShowFeedback] = useState(false);
  const [exertion, setExertion] = useState(5);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && roundTime > 0) {
      interval = setInterval(() => {
        setRoundTime(prev => prev - 1);
      }, 1000);
    } else if (roundTime === 0 && isActive) {
      setIsActive(false);
      // Auto advance to next round or finish
    }
    return () => clearInterval(interval);
  }, [isActive, roundTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleComplete = () => {
    setShowFeedback(true);
  };

  if (showFeedback) {
    return (
      <div className="h-full bg-white flex flex-col">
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
            <h2 className="text-neutral-900">Session Feedback</h2>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-neutral-900 mb-2">Great Session!</h3>
            <p className="text-sm text-neutral-600">Help us improve by sharing your feedback</p>
          </div>

          <div>
            <label className="text-sm text-neutral-700 mb-3 block">Rate Perceived Exertion (RPE)</label>
            <div className="space-y-3">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs text-neutral-500">Light</span>
                <span className="text-xs text-neutral-500">Maximum</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={exertion}
                onChange={(e) => setExertion(Number(e.target.value))}
                className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#9C1A1A]"
              />
              <div className="text-center">
                <span className="text-2xl text-[#9C1A1A]">{exertion}</span>
                <span className="text-sm text-neutral-500"> / 10</span>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm text-neutral-700 mb-3 block">Rate Your Partner</label>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  className="w-12 h-12 rounded-full hover:bg-neutral-100 flex items-center justify-center transition-colors"
                >
                  <Star className="w-7 h-7 fill-amber-400 text-amber-400" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-neutral-700 mb-3 block">How was the session?</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                'Perfect intensity',
                'Respectful partner',
                'Good technique',
                'Safe environment',
                'Would spar again',
                'Followed rules',
              ].map(item => (
                <Button
                  key={item}
                  variant="outline"
                  className="text-xs h-auto py-3 hover:border-[#9C1A1A] hover:text-[#9C1A1A]"
                >
                  {item}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-neutral-700 mb-2 block">Any incidents to report?</label>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start text-xs h-auto py-3">
                <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
                No incidents — everything went well
              </Button>
              <Button variant="outline" className="w-full justify-start text-xs h-auto py-3">
                <AlertCircle className="w-4 h-4 mr-2 text-amber-600" />
                Minor issue (optional comment)
              </Button>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="text-xs text-amber-900">
              💪 You earned +25 Progress Points and maintained your 7-day streak!
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-neutral-100">
          <Button
            onClick={() => onNavigate('home')}
            className="w-full h-12 bg-[#9C1A1A] hover:bg-[#7D1515] text-white rounded-xl"
          >
            Complete & Return Home
          </Button>
        </div>
      </div>
    );
  }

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
            <h2 className="text-neutral-900">Active Session</h2>
            <p className="text-xs text-neutral-500">Medium intensity sparring</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Check-in Section */}
        {!isActive && (
          <div className="p-6 space-y-6">
            <div>
              <h3 className="text-neutral-900 mb-2">Session Check-in</h3>
              <p className="text-sm text-neutral-600">Confirm you're at the location to begin</p>
            </div>

            <div className="border border-neutral-200 rounded-xl p-4">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-neutral-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-neutral-900 mb-1">Iron Temple Boxing</p>
                  <p className="text-xs text-neutral-500">123 Fight Street, New York</p>
                </div>
                <Badge className="bg-green-100 text-green-700 text-xs">
                  <div className="w-1.5 h-1.5 bg-green-600 rounded-full mr-1" />
                  At Location
                </Badge>
              </div>
            </div>

            <div className="border border-neutral-200 rounded-xl p-4">
              <p className="text-sm text-neutral-900 mb-3">Your Sparring Partner</p>
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-neutral-900 text-white">AM</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm text-neutral-900">Alex Martinez</p>
                  <p className="text-xs text-neutral-500">Boxing • Intermediate • 165 lbs</p>
                </div>
                <Badge className="bg-green-100 text-green-700 text-xs">Checked In</Badge>
              </div>
            </div>

            <div className="bg-[#9C1A1A]/5 border border-[#9C1A1A]/20 rounded-xl p-4">
              <h4 className="text-sm text-neutral-900 mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#9C1A1A]" />
                Session Rules Reminder
              </h4>
              <div className="space-y-2">
                {[
                  'Medium intensity — 50% power maximum',
                  'All protective equipment required',
                  'Stop immediately when either says "Stop"',
                  '3 rounds × 3 minutes with 1-min rest',
                ].map((rule, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-neutral-600">
                    <div className="w-1.5 h-1.5 bg-[#9C1A1A] rounded-full mt-1.5 flex-shrink-0" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-neutral-50 rounded-lg">
                <div className="text-2xl mb-1">🥊</div>
                <p className="text-xs text-neutral-600">16oz Gloves</p>
              </div>
              <div className="text-center p-3 bg-neutral-50 rounded-lg">
                <div className="text-2xl mb-1">🛡️</div>
                <p className="text-xs text-neutral-600">Headgear</p>
              </div>
              <div className="text-center p-3 bg-neutral-50 rounded-lg">
                <div className="text-2xl mb-1">😬</div>
                <p className="text-xs text-neutral-600">Mouthguard</p>
              </div>
            </div>
          </div>
        )}

        {/* Active Timer */}
        {isActive && (
          <div className="flex flex-col items-center justify-center h-full p-6">
            <div className="text-center mb-8">
              <p className="text-sm text-neutral-500 mb-2">Round {currentRound} of 3</p>
              <div className="text-6xl text-neutral-900 mb-4 tabular-nums">
                {formatTime(roundTime)}
              </div>
              <Progress value={(roundTime / 180) * 100} className="h-2 w-64 mx-auto" />
            </div>

            <div className="w-full max-w-xs space-y-4">
              <Button
                onClick={() => setIsActive(false)}
                variant="destructive"
                className="w-full h-16 bg-red-600 hover:bg-red-700 text-white rounded-xl"
              >
                <AlertCircle className="w-5 h-5 mr-2" />
                STOP SESSION
              </Button>

              <div className="text-center">
                <p className="text-xs text-neutral-500">
                  Both participants can stop at any time
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="p-4 border-t border-neutral-100 bg-white">
        {!isActive ? (
          <Button
            onClick={() => setIsActive(true)}
            className="w-full h-12 bg-[#9C1A1A] hover:bg-[#7D1515] text-white rounded-xl"
          >
            <Clock className="w-5 h-5 mr-2" />
            Start Session
          </Button>
        ) : (
          <Button
            onClick={handleComplete}
            variant="outline"
            className="w-full h-12 rounded-xl"
          >
            Complete Round
          </Button>
        )}
      </div>
    </div>
  );
}
