import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import OnboardingFlow from './components/OnboardingFlow';
import HomeMap from './components/HomeMap';
import GymDetail from './components/GymDetail';
import SparringRequest from './components/SparringRequest';
import ActiveSession from './components/ActiveSession';
import Profile from './components/Profile';
import Messages from './components/Messages';
import ProgressChallenges from './components/ProgressChallenges';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [selectedGym, setSelectedGym] = useState(null);
  const [onboardingComplete, setOnboardingComplete] = useState(false);

  const navigateTo = (screen: string, data?: any) => {
    if (data?.gym) {
      setSelectedGym(data.gym);
    }
    setCurrentScreen(screen);
  };

  const completeOnboarding = () => {
    setOnboardingComplete(true);
    setCurrentScreen('home');
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4">
      <div className="w-full max-w-[390px] h-[844px] bg-white rounded-[40px] overflow-hidden shadow-2xl relative">
        {currentScreen === 'welcome' && <WelcomeScreen onNext={() => navigateTo('onboarding')} />}
        {currentScreen === 'onboarding' && <OnboardingFlow onComplete={completeOnboarding} />}
        {currentScreen === 'home' && <HomeMap onNavigate={navigateTo} />}
        {currentScreen === 'gym-detail' && <GymDetail gym={selectedGym} onNavigate={navigateTo} />}
        {currentScreen === 'sparring-request' && <SparringRequest onNavigate={navigateTo} />}
        {currentScreen === 'active-session' && <ActiveSession onNavigate={navigateTo} />}
        {currentScreen === 'profile' && <Profile onNavigate={navigateTo} />}
        {currentScreen === 'messages' && <Messages onNavigate={navigateTo} />}
        {currentScreen === 'progress' && <ProgressChallenges onNavigate={navigateTo} />}
      </div>
    </div>
  );
}
