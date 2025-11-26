import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Camera, Upload, CheckCircle2, Shield, Clock, MapPin } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: () => void;
}

export default function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([]);
  const [skillLevel, setSkillLevel] = useState<string>('');
  const [acceptedCharter, setAcceptedCharter] = useState(false);

  const totalSteps = 6;
  const progress = (step / totalSteps) * 100;

  const disciplines = [
    { id: 'boxing', name: 'Boxing', emoji: '🥊' },
    { id: 'kickboxing', name: 'Kickboxing', emoji: '🦵' },
    { id: 'mma', name: 'MMA', emoji: '🥋' },
    { id: 'grappling', name: 'Grappling', emoji: '🤼' },
  ];

  const skillLevels = [
    { id: 'beginner', name: 'Beginner', desc: '0-6 months' },
    { id: 'intermediate', name: 'Intermediate', desc: '6mo-2yrs' },
    { id: 'advanced', name: 'Advanced', desc: '2-5 years' },
    { id: 'expert', name: 'Expert', desc: '5+ years' },
  ];

  const toggleDiscipline = (id: string) => {
    setSelectedDisciplines(prev =>
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-neutral-500">Step {step} of {totalSteps}</span>
          <span className="text-sm text-neutral-500">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-neutral-900 mb-2">Verify Your Identity</h2>
              <p className="text-neutral-600">We need to verify you're a real person for safety reasons.</p>
            </div>

            <div className="space-y-4">
              <div className="border-2 border-dashed border-neutral-200 rounded-xl p-8 text-center hover:border-[#9C1A1A] transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
                <p className="text-neutral-700 mb-1">Upload Photo ID</p>
                <p className="text-xs text-neutral-500">Driver's license or passport</p>
              </div>

              <div className="border-2 border-dashed border-neutral-200 rounded-xl p-8 text-center hover:border-[#9C1A1A] transition-colors cursor-pointer">
                <Camera className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
                <p className="text-neutral-700 mb-1">Take a Selfie</p>
                <p className="text-xs text-neutral-500">We'll match it with your ID</p>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-xs text-amber-900">🔒 Your data is encrypted and never shared publicly</p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-neutral-900 mb-2">Select Your Disciplines</h2>
              <p className="text-neutral-600">Choose all that apply</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {disciplines.map(disc => (
                <div
                  key={disc.id}
                  onClick={() => toggleDiscipline(disc.id)}
                  className={`border-2 rounded-xl p-6 text-center cursor-pointer transition-all ${
                    selectedDisciplines.includes(disc.id)
                      ? 'border-[#9C1A1A] bg-[#9C1A1A]/5'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{disc.emoji}</div>
                  <p className="text-neutral-900">{disc.name}</p>
                  {selectedDisciplines.includes(disc.id) && (
                    <CheckCircle2 className="w-5 h-5 text-[#9C1A1A] mx-auto mt-2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-neutral-900 mb-2">Skill Level Assessment</h2>
              <p className="text-neutral-600">Be honest — this helps us match you safely</p>
            </div>

            <div className="space-y-3">
              {skillLevels.map(level => (
                <div
                  key={level.id}
                  onClick={() => setSkillLevel(level.id)}
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                    skillLevel === level.id
                      ? 'border-[#9C1A1A] bg-[#9C1A1A]/5'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-neutral-900 mb-1">{level.name}</p>
                      <p className="text-xs text-neutral-500">{level.desc}</p>
                    </div>
                    {skillLevel === level.id && (
                      <CheckCircle2 className="w-5 h-5 text-[#9C1A1A]" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-neutral-200 rounded-xl p-4">
              <p className="text-sm text-neutral-700 mb-2">💡 Optional: Upload a training video</p>
              <Button variant="outline" className="w-full text-neutral-700">
                <Upload className="w-4 h-4 mr-2" />
                Upload Video
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-neutral-900 mb-2">Set Your Preferences</h2>
              <p className="text-neutral-600">We'll use these to find the right matches</p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-sm text-neutral-700 mb-2 block">Maximum Intensity</label>
                <div className="flex gap-2">
                  {['Light', 'Medium', 'Hard'].map(intensity => (
                    <Badge
                      key={intensity}
                      variant="outline"
                      className="flex-1 justify-center py-2 cursor-pointer hover:bg-neutral-100"
                    >
                      {intensity}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-neutral-700 mb-2 block">Mandatory Protections</label>
                <div className="space-y-2">
                  {['Headgear', '16oz Gloves', 'Mouthguard', 'Shin Guards'].map(item => (
                    <label key={item} className="flex items-center gap-3 p-3 border border-neutral-200 rounded-lg cursor-pointer hover:bg-neutral-50">
                      <Checkbox defaultChecked />
                      <span className="text-sm text-neutral-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-neutral-700 mb-2 block">Preferred Training Times</label>
                <div className="flex gap-2 flex-wrap">
                  {['Morning', 'Afternoon', 'Evening', 'Weekend'].map(time => (
                    <Badge
                      key={time}
                      variant="outline"
                      className="cursor-pointer hover:bg-neutral-100"
                    >
                      <Clock className="w-3 h-3 mr-1" />
                      {time}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-neutral-900 mb-2">Favorite Gyms</h2>
              <p className="text-neutral-600">Select gyms where you usually train</p>
            </div>

            <div className="space-y-3">
              {['Iron Temple Boxing', 'Elite MMA Academy', 'Strike Zone', 'Champion\'s Corner'].map(gym => (
                <div
                  key={gym}
                  className="border-2 border-neutral-200 rounded-xl p-4 hover:border-neutral-300 cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex gap-3">
                      <div className="w-12 h-12 bg-neutral-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-neutral-400" />
                      </div>
                      <div>
                        <p className="text-neutral-900 mb-1">{gym}</p>
                        <p className="text-xs text-neutral-500">2.3 km away</p>
                      </div>
                    </div>
                    <Checkbox />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#9C1A1A]/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-10 h-10 text-[#9C1A1A]" />
              </div>
              <h2 className="text-neutral-900 mb-2">Safety Charter</h2>
              <p className="text-neutral-600">Please read and accept our community guidelines</p>
            </div>

            <div className="bg-neutral-50 rounded-xl p-5 space-y-4 max-h-64 overflow-y-auto">
              <div className="space-y-2">
                <h3 className="text-sm text-neutral-900">Core Principles</h3>
                <ul className="text-xs text-neutral-600 space-y-1 list-disc list-inside">
                  <li>Sparring is for learning, not fighting</li>
                  <li>Respect your partner's limits always</li>
                  <li>Train only in verified safe zones</li>
                  <li>Stop immediately when asked</li>
                  <li>Report any unsafe behavior</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm text-neutral-900">Safety Requirements</h3>
                <ul className="text-xs text-neutral-600 space-y-1 list-disc list-inside">
                  <li>Mandatory protective equipment</li>
                  <li>Pre-session health check required</li>
                  <li>Coach supervision recommended</li>
                  <li>No sparring under influence</li>
                </ul>
              </div>
            </div>

            <label className="flex items-start gap-3 p-4 border-2 border-neutral-200 rounded-xl cursor-pointer hover:border-[#9C1A1A] transition-colors">
              <Checkbox
                checked={acceptedCharter}
                onCheckedChange={(checked) => setAcceptedCharter(checked as boolean)}
              />
              <span className="text-sm text-neutral-700 leading-relaxed">
                I have read and agree to follow the GloveTap Safety Charter and community guidelines
              </span>
            </label>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-6 pt-4 border-t border-neutral-100">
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
            disabled={step === 6 && !acceptedCharter}
            className="flex-1 h-12 bg-[#9C1A1A] hover:bg-[#7D1515] text-white rounded-xl disabled:opacity-50"
          >
            {step === totalSteps ? 'Complete Setup' : 'Continue'}
          </Button>
        </div>
      </div>
    </div>
  );
}
