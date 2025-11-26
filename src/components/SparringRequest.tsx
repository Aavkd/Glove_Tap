import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { ChevronLeft, Calendar as CalendarIcon, Shield, Clock, MapPin, CheckCircle2 } from 'lucide-react';

interface SparringRequestProps {
  onNavigate: (screen: string) => void;
}

const suggestedMatches = [
  {
    id: 1,
    name: 'Alex Martinez',
    age: 28,
    weight: '165 lbs',
    level: 'Intermediate',
    discipline: 'Boxing',
    distance: '1.2 mi',
    compatibility: 95,
    sessions: 47,
  },
  {
    id: 2,
    name: 'Jordan Lee',
    age: 25,
    weight: '168 lbs',
    level: 'Intermediate',
    discipline: 'Boxing',
    distance: '0.8 mi',
    compatibility: 92,
    sessions: 32,
  },
  {
    id: 3,
    name: 'Chris Johnson',
    age: 30,
    weight: '162 lbs',
    level: 'Advanced',
    discipline: 'Boxing',
    distance: '2.1 mi',
    compatibility: 88,
    sessions: 89,
  },
];

const intensityPresets = [
  { id: 'light', name: 'Light Tech', desc: 'Focus on form, 30% power', color: 'bg-green-100 text-green-700 border-green-300' },
  { id: 'medium', name: 'Medium', desc: 'Balanced sparring, 50% power', color: 'bg-amber-100 text-amber-700 border-amber-300' },
  { id: 'hard', name: 'Hard', desc: 'Competition prep, 70% power', color: 'bg-red-100 text-red-700 border-red-300' },
];

export default function SparringRequest({ onNavigate }: SparringRequestProps) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedIntensity, setSelectedIntensity] = useState('medium');
  const [selectedMatch, setSelectedMatch] = useState<number | null>(null);

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onNavigate('active-session');
    }
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-neutral-100">
        <div className="flex items-center gap-3 mb-4">
          <Button
            onClick={() => onNavigate('home')}
            variant="ghost"
            size="icon"
            className="rounded-full"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h2 className="text-neutral-900">Plan Sparring Session</h2>
            <p className="text-xs text-neutral-500">Step {step} of {totalSteps}</p>
          </div>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {step === 1 && (
          <>
            <div>
              <h3 className="text-neutral-900 mb-2">Select Gym & Time</h3>
              <p className="text-sm text-neutral-600">Choose when and where you'd like to spar</p>
            </div>

            <div className="border border-neutral-200 rounded-xl p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-neutral-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-neutral-900 mb-1">Iron Temple Boxing</p>
                  <p className="text-xs text-neutral-500">0.8 mi • Verified Safe Zone</p>
                </div>
                <button className="text-xs text-[#9C1A1A]">Change</button>
              </div>
            </div>

            <div>
              <label className="text-sm text-neutral-700 mb-2 block">Select Date</label>
              <div className="border border-neutral-200 rounded-xl p-4">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-neutral-700 mb-2 block">Available Time Slots</label>
              <div className="grid grid-cols-3 gap-2">
                {['6:00 AM', '8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM'].map(time => (
                  <Button
                    key={time}
                    variant="outline"
                    className="text-xs h-10 hover:border-[#9C1A1A] hover:text-[#9C1A1A]"
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <h3 className="text-neutral-900 mb-2">Session Rules & Intensity</h3>
              <p className="text-sm text-neutral-600">Set expectations for your session</p>
            </div>

            <div>
              <label className="text-sm text-neutral-700 mb-3 block">Choose Intensity Level</label>
              <div className="space-y-2">
                {intensityPresets.map(preset => (
                  <div
                    key={preset.id}
                    onClick={() => setSelectedIntensity(preset.id)}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                      selectedIntensity === preset.id
                        ? 'border-[#9C1A1A] bg-[#9C1A1A]/5'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-neutral-900 mb-1">{preset.name}</p>
                        <p className="text-xs text-neutral-500">{preset.desc}</p>
                      </div>
                      {selectedIntensity === preset.id && (
                        <CheckCircle2 className="w-5 h-5 text-[#9C1A1A]" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-neutral-700 mb-3 block">Required Equipment</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { item: 'Headgear', required: true },
                  { item: '16oz Gloves', required: true },
                  { item: 'Mouthguard', required: true },
                  { item: 'Groin Protection', required: true },
                ].map(({ item, required }) => (
                  <div
                    key={item}
                    className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg"
                  >
                    <span className="text-xs text-neutral-700">{item}</span>
                    {required && (
                      <Badge variant="secondary" className="text-xs">Required</Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm text-neutral-700 mb-3 block">Allowed Techniques</label>
              <div className="space-y-2">
                {['Jabs & Crosses only', 'Body shots allowed', 'Head shots (controlled)', 'No hooks to head'].map(technique => (
                  <div key={technique} className="flex items-center gap-3 text-sm text-neutral-600">
                    <div className="w-1.5 h-1.5 bg-[#9C1A1A] rounded-full" />
                    {technique}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <h3 className="text-neutral-900 mb-2">Suggested Matches</h3>
              <p className="text-sm text-neutral-600">Based on your level, weight, and preferences</p>
            </div>

            <div className="space-y-3">
              {suggestedMatches.map(match => (
                <div
                  key={match.id}
                  onClick={() => setSelectedMatch(match.id)}
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                    selectedMatch === match.id
                      ? 'border-[#9C1A1A] bg-[#9C1A1A]/5'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-neutral-900 text-white">
                        {match.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm text-neutral-900">{match.name}</p>
                        <Badge className="bg-green-100 text-green-700 text-xs">
                          {match.compatibility}% Match
                        </Badge>
                      </div>
                      <p className="text-xs text-neutral-500">
                        {match.age} yrs • {match.weight} • {match.level}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Badge variant="secondary" className="text-xs">{match.discipline}</Badge>
                    <Badge variant="outline" className="text-xs">{match.distance} away</Badge>
                    <Badge variant="outline" className="text-xs">{match.sessions} sessions</Badge>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-xs text-amber-900">
                💡 All matches are verified users with good standing in our community
              </p>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#9C1A1A]/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-[#9C1A1A]" />
              </div>
              <h3 className="text-neutral-900 mb-2">Confirm Session Details</h3>
              <p className="text-sm text-neutral-600">Both parties must agree to these terms</p>
            </div>

            <div className="border border-neutral-200 rounded-xl p-4 space-y-3">
              <div className="flex items-start gap-3">
                <CalendarIcon className="w-5 h-5 text-neutral-400 mt-0.5" />
                <div>
                  <p className="text-xs text-neutral-500">Date & Time</p>
                  <p className="text-sm text-neutral-900">Nov 1, 2025 • 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-neutral-400 mt-0.5" />
                <div>
                  <p className="text-xs text-neutral-500">Location</p>
                  <p className="text-sm text-neutral-900">Iron Temple Boxing</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-neutral-400 mt-0.5" />
                <div>
                  <p className="text-xs text-neutral-500">Intensity</p>
                  <p className="text-sm text-neutral-900">Medium (50% power)</p>
                </div>
              </div>
            </div>

            <div className="bg-neutral-50 rounded-xl p-4 space-y-2">
              <h4 className="text-xs text-neutral-900 mb-2">Session Agreement</h4>
              {[
                'Both parties agree to respect intensity limits',
                'Stop immediately when either party asks',
                'Required equipment must be worn at all times',
                'Report any incidents to gym staff immediately',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-neutral-600">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#9C1A1A]/5 border border-[#9C1A1A]/20 rounded-xl p-4">
              <p className="text-xs text-[#9C1A1A]">
                ⚠️ Your sparring partner will receive this request and must accept before the session is confirmed.
              </p>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-neutral-100 bg-white">
        <div className="flex gap-3">
          {step > 1 && (
            <Button
              onClick={() => setStep(step - 1)}
              variant="outline"
              className="flex-1 h-12 rounded-xl"
            >
              Back
            </Button>
          )}
          <Button
            onClick={nextStep}
            className="flex-1 h-12 bg-[#9C1A1A] hover:bg-[#7D1515] text-white rounded-xl"
          >
            {step === totalSteps ? 'Send Request' : 'Continue'}
          </Button>
        </div>
      </div>
    </div>
  );
}
