import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ChevronLeft, Search, Bell, CheckCircle2, Clock, Calendar } from 'lucide-react';

interface MessagesProps {
  onNavigate: (screen: string) => void;
}

const chats = [
  {
    id: 1,
    name: 'Alex Martinez',
    lastMessage: 'See you at 6pm tomorrow!',
    timestamp: '2m ago',
    unread: true,
    avatar: 'AM',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    lastMessage: 'Thanks for the great session',
    timestamp: '1h ago',
    unread: false,
    avatar: 'SC',
  },
  {
    id: 3,
    name: 'Jordan Lee',
    lastMessage: 'Can we reschedule to Friday?',
    timestamp: '3h ago',
    unread: true,
    avatar: 'JL',
  },
];

const notifications = [
  {
    id: 1,
    type: 'match',
    title: 'New Match Request',
    message: 'Chris Johnson wants to spar with you',
    timestamp: '5m ago',
    icon: CheckCircle2,
    color: 'text-green-600',
  },
  {
    id: 2,
    type: 'confirmed',
    title: 'Session Confirmed',
    message: 'Your session with Alex Martinez is confirmed for Nov 1',
    timestamp: '1h ago',
    icon: Calendar,
    color: 'text-[#9C1A1A]',
  },
  {
    id: 3,
    type: 'reminder',
    title: 'Session Reminder',
    message: 'Your session starts in 2 hours at Iron Temple',
    timestamp: '2h ago',
    icon: Clock,
    color: 'text-amber-600',
  },
  {
    id: 4,
    type: 'achievement',
    title: 'New Badge Earned!',
    message: 'You earned the "7-Day Streak" badge',
    timestamp: '1d ago',
    icon: CheckCircle2,
    color: 'text-amber-500',
  },
];

export default function Messages({ onNavigate }: MessagesProps) {
  const [activeTab, setActiveTab] = useState('messages');

  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-neutral-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button
              onClick={() => onNavigate('home')}
              variant="ghost"
              size="icon"
              className="rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h2 className="text-neutral-900">Messages</h2>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Search className="w-5 h-5" />
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="messages">Chats</TabsTrigger>
            <TabsTrigger value="notifications">
              Notifications
              {notifications.filter(n => n.timestamp.includes('m ago') || n.timestamp.includes('h ago')).length > 0 && (
                <Badge className="ml-2 bg-[#9C1A1A] text-white text-xs h-5 w-5 p-0 rounded-full">
                  {notifications.filter(n => n.timestamp.includes('m ago') || n.timestamp.includes('h ago')).length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'messages' && (
          <div className="divide-y divide-neutral-100">
            {chats.map(chat => (
              <div
                key={chat.id}
                className="flex items-start gap-3 p-4 hover:bg-neutral-50 cursor-pointer transition-colors"
              >
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-neutral-900 text-white">
                    {chat.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between mb-1">
                    <p className={`text-sm ${chat.unread ? 'text-neutral-900' : 'text-neutral-600'}`}>
                      {chat.name}
                    </p>
                    <span className="text-xs text-neutral-400">{chat.timestamp}</span>
                  </div>
                  <p className={`text-sm truncate ${chat.unread ? 'text-neutral-900' : 'text-neutral-500'}`}>
                    {chat.lastMessage}
                  </p>
                </div>
                {chat.unread && (
                  <div className="w-2 h-2 bg-[#9C1A1A] rounded-full mt-2" />
                )}
              </div>
            ))}

            {chats.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
                <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-neutral-400" />
                </div>
                <h3 className="text-neutral-900 mb-2">No Messages Yet</h3>
                <p className="text-sm text-neutral-500">
                  Start a sparring session to connect with partners
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="divide-y divide-neutral-100">
            {notifications.map(notification => {
              const Icon = notification.icon;
              return (
                <div
                  key={notification.id}
                  className="flex items-start gap-3 p-4 hover:bg-neutral-50 cursor-pointer transition-colors"
                >
                  <div className={`w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center ${notification.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between mb-1">
                      <p className="text-sm text-neutral-900">{notification.title}</p>
                      <span className="text-xs text-neutral-400">{notification.timestamp}</span>
                    </div>
                    <p className="text-sm text-neutral-600">{notification.message}</p>
                    
                    {notification.type === 'match' && (
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" className="bg-[#9C1A1A] hover:bg-[#7D1515] text-white h-8 text-xs rounded-lg">
                          Accept
                        </Button>
                        <Button size="sm" variant="outline" className="h-8 text-xs rounded-lg">
                          Decline
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Message Input (shown when a chat is selected) */}
      {activeTab === 'messages' && chats.length > 0 && (
        <div className="p-4 border-t border-neutral-100 bg-white">
          <div className="bg-neutral-50 rounded-xl px-4 py-2 text-center">
            <p className="text-xs text-neutral-500">
              💬 Messages are ephemeral and auto-delete after session completion
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
