import { Button } from './ui/button';
import { Shield } from 'lucide-react';

interface WelcomeScreenProps {
  onNext: () => void;
}

export default function WelcomeScreen({ onNext }: WelcomeScreenProps) {
  return (
    <div className="h-full bg-gradient-to-b from-neutral-900 to-neutral-950 flex flex-col items-center justify-between p-8 text-white">
      <div className="flex-1 flex flex-col items-center justify-center space-y-8">
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-[#9C1A1A] flex items-center justify-center">
            <Shield className="w-16 h-16 text-white" strokeWidth={2} />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center">
            <span className="text-neutral-900">🥊</span>
          </div>
        </div>

        <div className="text-center space-y-3">
          <h1 className="text-neutral-50 tracking-tight">GloveTap</h1>
          <p className="text-xl text-neutral-300">Train smart. Spar safe.</p>
        </div>

        <div className="text-center space-y-2 max-w-sm">
          <p className="text-neutral-400">Connect with verified sparring partners in certified gyms. Build skills, not bruises.</p>
        </div>
      </div>

      <div className="w-full space-y-3">
        <Button 
          onClick={onNext}
          className="w-full bg-[#9C1A1A] hover:bg-[#7D1515] text-white h-14 rounded-xl"
        >
          Get Started
        </Button>
        <p className="text-xs text-center text-neutral-500">
          By continuing, you agree to our Safety Charter
        </p>
      </div>
    </div>
  );
}
